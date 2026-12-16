/* ============================================================
   Gunjan — portfolio interactions
   One rAF scheduler (`wake()` + `tasks[]`), raw WebGL GLSL hero,
   scatter-free DOM effects. Rules: AGENTS.md · colors: COLORS.md
   ============================================================ */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const passive = { passive: true };

  const hero = $('.hero');

  /* ------------------------------------------------------------
     Single rAF scheduler — sleeps when no task reports busy
     ------------------------------------------------------------ */
  const tasks = [];
  let rafId = 0;
  let lastNow = 0;

  function wake() {
    if (!rafId && !document.hidden) rafId = requestAnimationFrame(frame);
  }

  function frame(now) {
    rafId = 0;
    const dt = lastNow ? Math.min((now - lastNow) / 1000, 0.05) : 0.016;
    lastNow = now;
    let busy = false;
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i](dt, now / 1000)) busy = true;
    }
    if (busy) wake();
    else lastNow = 0;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      lastNow = 0;
    } else {
      wake();
    }
  });

  const removeTask = task => {
    const i = tasks.indexOf(task);
    if (i > -1) tasks.splice(i, 1);
  };

  /* ------------------------------------------------------------
     Hero name — split into staggered letters
     ------------------------------------------------------------ */
  (function splitName() {
    const el = hero && $('.hero-name[data-split]', hero);
    if (!el) return;
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    Array.from(text).forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'letter';
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = ch;
      el.appendChild(s);
    });
  })();

  /* ------------------------------------------------------------
     Hero roles — text-scramble decode (mono, rAF driven)
     ------------------------------------------------------------ */
  function initScramble() {
    const el = $('[data-scramble]');
    if (!el) return;
    const finalText = el.dataset.scramble;
    el.textContent = finalText;
    if (reduce) return;

    const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/#%&@<>=+*';
    const PER_CHAR = 24;   // ms between characters locking in
    const NOISE = 420;     // ms a character churns before locking
    const start = performance.now() + 600;
    let lastWrite = 0;

    const task = () => {
      const now = performance.now();
      const elapsed = now - start;
      if (elapsed < -NOISE) return true;
      if (now - lastWrite < 30) return true;
      lastWrite = now;

      let out = '';
      let done = true;
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (ch === ' ') { out += ' '; continue; }
        const lockAt = i * PER_CHAR;
        if (elapsed >= lockAt) { out += ch; continue; }
        done = false;
        out += (elapsed >= lockAt - NOISE)
          ? GLYPHS[(Math.random() * GLYPHS.length) | 0]
          : ' ';
      }
      el.textContent = out.replace(/\s+$/, '');
      if (done) {
        el.textContent = finalText;
        removeTask(task);
        return false;
      }
      return true;
    };
    tasks.push(task);
    wake();
  }

  /* ------------------------------------------------------------
     Hero oscilloscope — raw WebGL + GLSL, renders only onscreen
     ------------------------------------------------------------ */
  /* ------------------------------------------------------------
     Hero instrument: raw WebGL + GLSL
     A two link robot arm solves inverse kinematics toward the
     pointer (or a slow idle patrol) while a small policy network
     fires pulses along its edges. Renders only while onscreen.
     ------------------------------------------------------------ */
  const VERT = `
    attribute vec2 a;
    void main() { gl_Position = vec4(a, 0.0, 1.0); }
  `;

  const FRAG = `
    precision highp float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_mode;     // 0 = wide layout, 1 = portrait layout
    uniform vec2 u_target;    // reticle / IK target in uv space
    uniform vec4 u_segs[6];   // arm segments: xy start, zw end
    uniform vec2 u_joints[3]; // shoulder, elbow, wrist
    uniform vec3 u_reach;     // xy shoulder origin, z max reach radius
    uniform vec2 u_trail[8];  // end effector history, newest first
    uniform vec3 u_pulse;     // xy click position, z age (>= 2 = idle)
    uniform vec2 u_nodes[9];  // policy network: 3 + 4 + 2 nodes

    const vec3 OCHRE = vec3(0.83, 0.63, 0.37);
    const vec3 SAGE  = vec3(0.61, 0.74, 0.62);

    float segDist(vec2 p, vec2 a, vec2 b) {
      vec2 pa = p - a;
      vec2 ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
      return length(pa - ba * h);
    }

    float stroke(float d, float w, float aa) {
      return 1.0 - smoothstep(w - aa, w + aa, d);
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
      vec2 q = gl_FragCoord.xy / u_res;
      float aa = 1.5 / u_res.y;

      // keep the copy column clear: wide layout draws right of 50%, portrait
      // layout keeps the instrument in the low band under the controls
      float region;
      if (u_mode > 0.5) {
        region = mix(1.0, 0.02, smoothstep(0.225, 0.30, q.y));
      } else {
        region = smoothstep(0.38, 0.50, q.x);
      }
      if (region < 0.015) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec3 col = vec3(0.0);

      // ---- reach envelope: dashed workspace arcs around the shoulder ----
      vec2 rp = uv - u_reach.xy;
      float rr = length(rp);
      float rang = atan(rp.y, rp.x);
      float dash = step(0.35, fract(rang * 9.0));
      col += OCHRE * (
        stroke(abs(rr - u_reach.z), 0.0015, aa) * 0.26 +
        stroke(abs(rr - u_reach.z * 0.42), 0.0013, aa) * 0.12
      ) * mix(dash, 1.0, 0.35);
      float ticks = step(0.93, fract(rang * 7.0)) * step(abs(rr - u_reach.z * 1.05), 0.012);
      col += OCHRE * ticks * 0.30;

      // ---- arm, joints, trail: only near the reach circle ----
      float onArm = step(length(uv - u_reach.xy), u_reach.z + 0.12);
      if (onArm > 0.5) {
        for (int i = 0; i < 6; i++) {
          vec4 s = u_segs[i];
          float d = segDist(uv, s.xy, s.zw);
          float w = (i == 0) ? 0.0075 : (i < 3 ? 0.0058 : 0.0030);
          float core = stroke(d, w, aa);
          float glow = exp(-d * 70.0) * 0.15;
          vec3 c = (i >= 4) ? SAGE : OCHRE;
          col += c * (core * 0.95 + glow);
          if (i == 1 || i == 2) {
            // dashed conduit flowing along the links
            vec2 ba = s.zw - s.xy;
            float h = clamp(dot(uv - s.xy, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
            float flow = step(0.5, fract(h * 13.0 - u_time * 1.1));
            col += SAGE * stroke(d, 0.0012, aa) * flow * 0.55;
          }
        }
        for (int i = 0; i < 3; i++) {
          float dj = length(uv - u_joints[i]);
          float ring = stroke(abs(dj - 0.0125), 0.0020, aa);
          float dotc = smoothstep(0.0055, 0.0032, dj);
          col += OCHRE * (ring * 0.9 + dotc * 0.85 + exp(-dj * 58.0) * 0.12);
        }
        for (int i = 0; i < 7; i++) {
          float d = segDist(uv, u_trail[i], u_trail[i + 1]);
          float fade = 1.0 - float(i) / 7.0;
          col += SAGE * (stroke(d, 0.0019, aa) * 0.35 + exp(-d * 140.0) * 0.10) * fade;
        }
        for (int i = 1; i < 8; i++) {
          float dt2 = length(uv - u_trail[i]);
          col += SAGE * smoothstep(0.0045, 0.0020, dt2) * (1.0 - float(i) / 8.0) * 0.6;
        }
      }

      // ---- target reticle ----
      if (length(uv - u_target) < 0.075) {
        vec2 td = uv - u_target;
        float tdist = length(td);
        float tDash = step(0.45, fract(atan(td.y, td.x) * 3.2));
        float ret = stroke(abs(tdist - 0.026), 0.0016, aa) * tDash;
        float ticksT = stroke(abs(td.x), 0.0012, aa) * step(0.032, abs(td.y)) * step(abs(td.y), 0.045)
                     + stroke(abs(td.y), 0.0012, aa) * step(0.032, abs(td.x)) * step(abs(td.x), 0.045);
        float center = smoothstep(0.0040, 0.0020, tdist);
        col += SAGE * (ret * 0.85 + ticksT * 0.85 + center * 0.9);
        col += SAGE * exp(-tdist * 55.0) * 0.07;
      }

      // ---- policy network (wide layout only, top right) ----
      if (u_mode < 0.5 && uv.y > 0.03 && uv.y < 0.47 &&
          uv.x > u_nodes[0].x - 0.03 && uv.x < u_nodes[8].x + 0.03) {
        for (int i = 0; i < 3; i++) {
          for (int j = 0; j < 4; j++) {
            vec2 a = u_nodes[i];
            vec2 b = u_nodes[3 + j];
            float d = segDist(uv, a, b);
            float h = clamp(dot(uv - a, b - a) / max(dot(b - a, b - a), 1e-6), 0.0, 1.0);
            float ph = fract(u_time * (0.20 + 0.045 * float(j)) + float(i) * 0.29 + float(j) * 0.21);
            float pulse = exp(-pow((h - ph) * 10.0, 2.0));
            col += SAGE * (stroke(d, 0.0011, aa) * 0.20 + exp(-d * 190.0) * pulse * 0.55);
          }
        }
        for (int i = 0; i < 4; i++) {
          for (int j = 0; j < 2; j++) {
            vec2 a = u_nodes[3 + i];
            vec2 b = u_nodes[7 + j];
            float d = segDist(uv, a, b);
            float h = clamp(dot(uv - a, b - a) / max(dot(b - a, b - a), 1e-6), 0.0, 1.0);
            float ph = fract(u_time * (0.24 + 0.05 * float(j)) + float(i) * 0.31 + float(j) * 0.18);
            float pulse = exp(-pow((h - ph) * 10.0, 2.0));
            col += SAGE * (stroke(d, 0.0011, aa) * 0.20 + exp(-d * 190.0) * pulse * 0.55);
          }
        }
        for (int i = 0; i < 9; i++) {
          float d = length(uv - u_nodes[i]);
          float tw = 0.5 + 0.5 * sin(u_time * 1.3 + float(i) * 1.9);
          col += SAGE * (
            stroke(abs(d - 0.0085), 0.0016, aa) * (0.35 + 0.30 * tw) +
            smoothstep(0.0080, 0.0030, d) * 0.55
          );
        }
      }

      // ---- click pulse rings ----
      float age = u_pulse.z;
      if (age < 1.2 && length(uv - u_pulse.xy) < age * 0.4 + 0.03) {
        float pd = length(uv - u_pulse.xy);
        float fadeOut = 1.0 - age / 1.2;
        float ring1 = stroke(abs(pd - age * 0.34), 0.0030, aa) * fadeOut;
        float ring2 = stroke(abs(pd - age * 0.18), 0.0020, aa) * fadeOut * 0.5;
        col += OCHRE * (ring1 + ring2) * 0.75;
        col += OCHRE * exp(-pd * 26.0) * fadeOut * 0.22;
      }

      col *= region;
      col = clamp(col, 0.0, 1.0);
      float a = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);
      gl_FragColor = vec4(col, a);
    }
  `;

  function initScope(canvas) {
    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance'
      });
    } catch (err) { gl = null; }
    if (!gl) return null;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fsSrc = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fsSrc) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fsSrc);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes    = gl.getUniformLocation(prog, 'u_res');
    const uTime   = gl.getUniformLocation(prog, 'u_time');
    const uMode   = gl.getUniformLocation(prog, 'u_mode');
    const uTarget = gl.getUniformLocation(prog, 'u_target');
    const uSegs   = gl.getUniformLocation(prog, 'u_segs[0]');
    const uJoints = gl.getUniformLocation(prog, 'u_joints[0]');
    const uReach  = gl.getUniformLocation(prog, 'u_reach');
    const uTrail  = gl.getUniformLocation(prog, 'u_trail[0]');
    const uPulse  = gl.getUniformLocation(prog, 'u_pulse');
    const uNodes  = gl.getUniformLocation(prog, 'u_nodes[0]');
    if ([uRes, uTime, uMode, uTarget, uSegs, uJoints, uReach, uTrail, uPulse, uNodes].some(v => v === null)) return null;

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE); // additive strokes on a transparent canvas
    gl.clearColor(0, 0, 0, 0);

    const segs = new Float32Array(24);
    const joints = new Float32Array(6);
    const trail = new Float32Array(16);
    const nodes = new Float32Array(18);

    let dpr = 1;
    let pw = 1, ph = 1;
    let aspect = 1;
    let compact = false;
    let L1 = 0.21, L2 = 0.18, grip = 0.05, padH = 0.028;
    let baseX = 0, baseY = 0, reachR = 0.4;
    const shoulder = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let ptr = null; // pointer in CSS px relative to the canvas, or null
    let lastT = 0;
    let click = { x: 0, y: 0, t0: null, active: true, on: false };
    const trailPts = [];
    let trailClock = 0;

    function clampTarget(x, y) {
      if (compact) {
        x = Math.min(baseX - 0.02, Math.max(-aspect * 0.46, x));
        y = Math.min(-0.30, Math.max(-0.425, y));
      }
      return { x, y };
    }

    function defaultTarget(t) {
      if (compact) {
        return clampTarget(baseX - 0.115 + Math.sin(t * 0.55) * 0.075, -0.36 + Math.sin(t * 0.8 + 1.0) * 0.035);
      }
      return clampTarget(
        shoulder.x - L1 * 1.05 + Math.cos(t * 0.45) * 0.11,
        shoulder.y + L1 * 0.72 + Math.sin(t * 0.63) * 0.10
      );
    }

    function layout() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      aspect = w / h;
      compact = aspect < 1.0;
      if (compact) {
        L1 = 0.09; L2 = 0.075; grip = 0.026; padH = 0.014;
        baseX = aspect * 0.5 - 0.075; baseY = -0.452;
      } else {
        L1 = 0.21; L2 = 0.18; grip = 0.05; padH = 0.028;
        baseX = aspect * 0.5 - 0.16; baseY = -0.375;
      }
      shoulder.x = baseX;
      shoulder.y = baseY + padH;
      reachR = L1 + L2;

      // policy network nodes: 3 + 4 + 2, top right on wide layouts
      const x0 = aspect * 0.5 - 0.56;
      const x1 = aspect * 0.5 - 0.34;
      const x2 = aspect * 0.5 - 0.12;
      const pts = [];
      for (let i = 0; i < 3; i++) pts.push([x0, 0.265 + (i - 1) * 0.115]);
      for (let j = 0; j < 4; j++) pts.push([x1, 0.265 + (j - 1.5) * 0.082]);
      for (let k = 0; k < 2; k++) pts.push([x2, 0.265 + (k - 0.5) * 0.13]);
      for (let i = 0; i < 9; i++) { nodes[i * 2] = pts[i][0]; nodes[i * 2 + 1] = pts[i][1]; }

      if (!ptr) {
        const d = defaultTarget(0);
        target.x = d.x;
        target.y = d.y;
      }
    }

    function resize() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      pw = Math.round(w * dpr);
      ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      layout();
    }

    function draw(t) {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      const dt = lastT ? Math.min(t - lastT, 0.05) : 0.016;
      lastT = t;

      // goal: pointer position mapped to uv, or the slow idle patrol
      let goal;
      if (ptr) {
        goal = clampTarget((ptr.x - w / 2) / h, (h / 2 - ptr.y) / h);
      } else {
        goal = defaultTarget(t);
      }
      const k = 1 - Math.exp(-dt * 6.5);
      target.x += (goal.x - target.x) * k;
      target.y += (goal.y - target.y) * k;

      // two link inverse kinematics, elbow up, clamped to the reachable annulus
      const dx = target.x - shoulder.x;
      const dy = target.y - shoulder.y;
      const raw = Math.hypot(dx, dy) || 1e-4;
      const cl = Math.min(L1 + L2 - 1e-3, Math.max(Math.abs(L1 - L2) + 1e-3, raw));
      const baseAng = Math.atan2(dy, dx);
      const cosA = (L1 * L1 + cl * cl - L2 * L2) / (2 * L1 * cl);
      const bend = Math.acos(Math.max(-1, Math.min(1, cosA)));
      const e1 = { x: shoulder.x + Math.cos(baseAng - bend) * L1, y: shoulder.y + Math.sin(baseAng - bend) * L1 };
      const e2 = { x: shoulder.x + Math.cos(baseAng + bend) * L1, y: shoulder.y + Math.sin(baseAng + bend) * L1 };
      const elbow = e1.y >= e2.y ? e1 : e2;
      const wrist = { x: shoulder.x + Math.cos(baseAng) * cl, y: shoulder.y + Math.sin(baseAng) * cl };
      let fx = wrist.x - elbow.x;
      let fy = wrist.y - elbow.y;
      const fl = Math.hypot(fx, fy) || 1e-4;
      fx /= fl; fy /= fl;
      const tip = { x: wrist.x + fx * grip, y: wrist.y + fy * grip };
      const open = 0.24 + 0.30 * (0.5 + 0.5 * Math.sin(t * 1.8));
      const fa = Math.atan2(fy, fx);
      const f1 = { x: tip.x + Math.cos(fa + open) * grip * 0.95, y: tip.y + Math.sin(fa + open) * grip * 0.95 };
      const f2 = { x: tip.x + Math.cos(fa - open) * grip * 0.95, y: tip.y + Math.sin(fa - open) * grip * 0.95 };

      const pts = [
        [baseX, baseY, shoulder.x, shoulder.y],
        [shoulder.x, shoulder.y, elbow.x, elbow.y],
        [elbow.x, elbow.y, wrist.x, wrist.y],
        [wrist.x, wrist.y, tip.x, tip.y],
        [tip.x, tip.y, f1.x, f1.y],
        [tip.x, tip.y, f2.x, f2.y]
      ];
      for (let i = 0; i < 6; i++) {
        const s = pts[i];
        segs[i * 4] = s[0]; segs[i * 4 + 1] = s[1]; segs[i * 4 + 2] = s[2]; segs[i * 4 + 3] = s[3];
      }
      joints[0] = shoulder.x; joints[1] = shoulder.y;
      joints[2] = elbow.x;    joints[3] = elbow.y;
      joints[4] = wrist.x;    joints[5] = wrist.y;

      // end effector trail (newest first)
      trailClock += dt;
      const head = trailPts[0];
      if (!head || Math.hypot(tip.x - head.x, tip.y - head.y) > 0.012 || trailClock > 0.18) {
        trailPts.unshift({ x: tip.x, y: tip.y });
        if (trailPts.length > 8) trailPts.pop();
        trailClock = 0;
      }
      for (let i = 0; i < 8; i++) {
        const p = trailPts[i] || trailPts[trailPts.length - 1] || tip;
        trail[i * 2] = p.x; trail[i * 2 + 1] = p.y;
      }

      // click pulse age (idle >= 2 s, shader ignores >= 1.2)
      let age = 9;
      if (click.on) {
        if (click.t0 === null) click.t0 = t;
        age = t - click.t0;
        if (age > 1.2) { click.on = false; }
      }
      const cx = click.on ? click.x : 0;
      const cy = click.on ? click.y : 0;

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, pw, ph);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uMode, compact ? 1 : 0);
      gl.uniform2f(uTarget, target.x, target.y);
      gl.uniform4fv(uSegs, segs);
      gl.uniform2fv(uJoints, joints);
      gl.uniform3f(uReach, shoulder.x, shoulder.y, reachR);
      gl.uniform2fv(uTrail, trail);
      gl.uniform3f(uPulse, cx, cy, age);
      gl.uniform2fv(uNodes, nodes);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // joint angles for the mono HUD readout
      const a1 = Math.atan2(elbow.y - shoulder.y, elbow.x - shoulder.x);
      const a2 = Math.atan2(wrist.y - elbow.y, wrist.x - elbow.x);
      let q1 = a1 * 180 / Math.PI;
      let q2 = (a2 - a1) * 180 / Math.PI;
      if (q1 < 0) q1 += 360;
      if (q2 < 0) q2 += 360;
      return { q1: Math.round(q1) % 360, q2: Math.round(q2) % 360 };
    }

    resize();

    return {
      resize,
      draw,
      setPointer(x, y) { ptr = (x === null) ? null : { x, y }; },
      pulse(x, y) { click = { x, y, t0: null, active: true, on: true }; }
    };
  }

  function initHeroScope() {
    const canvas = $('#scope');
    if (!canvas || !hero) return;
    const scope = initScope(canvas);
    if (!scope) {
      hero.classList.add('no-gl');
      canvas.remove();
      return;
    }

    const hud = $('#heroHud');
    const pad3 = n => String(n).padStart(3, '0');
    const writeHud = a => {
      if (hud && a) hud.textContent = '2 LINK IK · q1 ' + pad3(a.q1) + '° · q2 ' + pad3(a.q2) + '°';
    };

    const heroNameEl = $('.hero-name', hero);
    const par = { x: 0, y: 0, tx: 0, ty: 0, moving: false };

    const parallax = e => {
      if (!heroNameEl || reduce) return;
      const r = hero.getBoundingClientRect();
      par.tx = -(((e.clientX - r.left) / r.width) - 0.5) * 14;
      par.ty = -(((e.clientY - r.top) / r.height) - 0.5) * 8;
      par.moving = true;
      wake();
    };

    const onMove = e => {
      const r = canvas.getBoundingClientRect();
      scope.setPointer(e.clientX - r.left, e.clientY - r.top);
      parallax(e);
    };
    const onLeave = () => {
      scope.setPointer(null);
      if (heroNameEl && !reduce) { par.tx = 0; par.ty = 0; par.moving = true; wake(); }
    };
    const onDown = e => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      scope.setPointer(x, y);
      if (!reduce) {
        const w = r.width || 1, h = r.height || 1;
        scope.pulse((x - w / 2) / h, (h / 2 - y) / h);
        parallax(e);
      }
    };
    const onUp = e => { if (e.pointerType && e.pointerType !== 'mouse') onLeave(); };

    hero.addEventListener('pointermove', onMove, passive);
    hero.addEventListener('pointerleave', onLeave, passive);
    hero.addEventListener('pointerdown', onDown, passive);
    hero.addEventListener('pointerup', onUp, passive);

    let resizeDirty = false;
    addEventListener('resize', () => { resizeDirty = true; wake(); }, passive);

    if (reduce) {
      // one static frame; redraw only when resized
      const drawStatic = () => { scope.resize(); writeHud(scope.draw(0)); };
      drawStatic();
      tasks.push(() => {
        if (!resizeDirty) return false;
        resizeDirty = false;
        drawStatic();
        return false;
      });
      return;
    }

    // hero name drifts a few pixels opposite the pointer (smoothing in rAF)
    if (heroNameEl) {
      tasks.push(dt => {
        if (!par.moving) return false;
        const k = 1 - Math.exp(-dt * 8);
        par.x += (par.tx - par.x) * k;
        par.y += (par.ty - par.y) * k;
        const settled = Math.abs(par.tx - par.x) < 0.03 && Math.abs(par.ty - par.y) < 0.03;
        if (settled) { par.x = par.tx; par.y = par.ty; par.moving = false; }
        heroNameEl.style.setProperty('--hx', par.x.toFixed(2) + 'px');
        heroNameEl.style.setProperty('--hy', par.y.toFixed(2) + 'px');
        return par.moving;
      });
    }

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        wake();
      }, { threshold: 0 }).observe(hero);
    }

    let hudAt = 0;
    tasks.push((dt, t) => {
      if (resizeDirty) { resizeDirty = false; scope.resize(); }
      if (!visible) return false;
      const ang = scope.draw(t);
      if (t - hudAt > 0.1) { hudAt = t; writeHud(ang); }
      return true;
    });
    wake();
  }

  /* ------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------ */
  function initReveal() {
    const els = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ------------------------------------------------------------
     Stat counters — count up once when seen
     ------------------------------------------------------------ */
  function initCounters() {
    const els = $$('.count');
    if (!els.length) return;
    const padNum = (v, pad) => String(v).padStart(pad, '0');
    const tweens = [];

    els.forEach(el => {
      const to = parseInt(el.dataset.to, 10) || 0;
      const pad = parseInt(el.dataset.pad, 10) || 0;
      el.textContent = padNum(reduce ? to : 0, pad);
      if (reduce) return;

      const start = () => {
        tweens.push({ el, to, pad, t0: performance.now(), dur: 1500 });
        wake();
      };
      if (!('IntersectionObserver' in window)) { start(); return; }
      const io = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { io.disconnect(); start(); }
      }, { threshold: 0.5 });
      io.observe(el);
    });

    if (reduce) return;
    tasks.push(() => {
      if (!tweens.length) return false;
      const now = performance.now();
      for (let i = tweens.length - 1; i >= 0; i--) {
        const tw = tweens[i];
        const p = clamp((now - tw.t0) / tw.dur, 0, 1);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        tw.el.textContent = padNum(Math.round(tw.to * eased), tw.pad);
        if (p >= 1) tweens.splice(i, 1);
      }
      return tweens.length > 0;
    });
  }

  /* ------------------------------------------------------------
     Nav rail + scroll-linked accent color
     ------------------------------------------------------------ */
  function initNav() {
    const links = $$('.rail a');
    const sections = ['top', 'about', 'work', 'bench', 'why', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    let current = '';

    const setActive = id => {
      if (id === current) return;
      current = id;
      links.forEach(a => a.classList.toggle('active', a.dataset.target === id));
      const sec = document.getElementById(id);
      if (sec && sec.dataset.accent) document.body.dataset.accent = sec.dataset.accent;
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(s => io.observe(s));
    }
    setActive('top');
  }

  /* ------------------------------------------------------------
     Custom cursor — dot + lerped ring (fine pointers only)
     ------------------------------------------------------------ */
  function initCursor() {
    const root = $('.cursor');
    if (!root || !finePointer || reduce) return;
    const dot = $('.cursor-dot', root);
    const ring = $('.cursor-ring', root);
    const s = {
      x: -100, y: -100, tx: -100, ty: -100,
      rx: -100, ry: -100, scale: 1, tScale: 1,
      moving: false, seen: false, over: false
    };

    addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      s.tx = e.clientX;
      s.ty = e.clientY;
      if (!s.seen) {
        s.seen = true;
        s.x = s.rx = s.tx;
        s.y = s.ry = s.ty;
        root.classList.add('is-on');
      }
      s.moving = true;
      wake();
    }, passive);

    addEventListener('pointerdown', () => { s.tScale = 1.4; s.moving = true; wake(); }, passive);
    addEventListener('pointerup', () => { s.tScale = s.over ? 1.7 : 1; s.moving = true; wake(); }, passive);

    addEventListener('pointerover', e => {
      const hit = e.target instanceof Element && e.target.closest('a, button, .project, .magnet');
      s.over = !!hit;
      s.tScale = hit ? 1.7 : 1;
      s.moving = true;
      wake();
    }, passive);

    document.documentElement.addEventListener('pointerleave', () => root.classList.remove('is-on'));
    document.documentElement.addEventListener('pointerenter', () => { if (s.seen) root.classList.add('is-on'); });

    tasks.push(dt => {
      if (!s.moving) return false;
      const kd = 1 - Math.exp(-dt * 42);
      const kr = 1 - Math.exp(-dt * 15);
      const ks = 1 - Math.exp(-dt * 15);
      s.x += (s.tx - s.x) * kd;
      s.y += (s.ty - s.y) * kd;
      s.rx += (s.tx - s.rx) * kr;
      s.ry += (s.ty - s.ry) * kr;
      s.scale += (s.tScale - s.scale) * ks;

      const settled =
        Math.abs(s.tx - s.x) < 0.08 && Math.abs(s.ty - s.y) < 0.08 &&
        Math.abs(s.tx - s.rx) < 0.08 && Math.abs(s.ty - s.ry) < 0.08 &&
        Math.abs(s.tScale - s.scale) < 0.004;

      if (settled) {
        s.x = s.rx = s.tx; s.y = s.ry = s.ty; s.scale = s.tScale;
        dot.style.transform = `translate3d(${s.tx}px, ${s.ty}px, 0)`;
        ring.style.transform = `translate3d(${s.tx}px, ${s.ty}px, 0) scale(${s.tScale})`;
        s.moving = false;
        return false;
      }
      dot.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      ring.style.transform = `translate3d(${s.rx.toFixed(2)}px, ${s.ry.toFixed(2)}px, 0) scale(${s.scale.toFixed(3)})`;
      return true;
    });
  }

  /* ------------------------------------------------------------
     Project card tilt — targets in events, smoothing in rAF
     ------------------------------------------------------------ */
  function initTilt() {
    if (!finePointer || reduce) return;
    const items = [];

    $$('[data-tilt]').forEach(el => {
      const it = { el, rx: 0, ry: 0, tx: 0, ty: 0, rect: null, moving: false };

      el.addEventListener('pointerenter', e => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        it.rect = el.getBoundingClientRect();
      }, passive);

      el.addEventListener('pointermove', e => {
        if ((e.pointerType && e.pointerType !== 'mouse') || !it.rect) return;
        const nx = (e.clientX - it.rect.left) / it.rect.width - 0.5;
        const ny = (e.clientY - it.rect.top) / it.rect.height - 0.5;
        it.tx = -ny * 6; // rotateX, degrees
        it.ty = nx * 7;  // rotateY, degrees
        it.moving = true;
        wake();
      }, passive);

      el.addEventListener('pointerleave', () => {
        it.rect = null;
        it.tx = 0;
        it.ty = 0;
        it.moving = true;
        wake();
      }, passive);

      items.push(it);
    });

    tasks.push(dt => {
      let any = false;
      for (const it of items) {
        if (!it.moving) continue;
        any = true;
        const k = 1 - Math.exp(-dt * 11);
        it.rx += (it.tx - it.rx) * k;
        it.ry += (it.ty - it.ry) * k;
        if (Math.abs(it.tx - it.rx) < 0.02 && Math.abs(it.ty - it.ry) < 0.02) {
          it.rx = it.tx;
          it.ry = it.ty;
          it.moving = false;
        }
        it.el.style.setProperty('--rx', it.rx.toFixed(2) + 'deg');
        it.el.style.setProperty('--ry', it.ry.toFixed(2) + 'deg');
      }
      return any;
    });
  }

  /* ------------------------------------------------------------
     Magnetic email button
     ------------------------------------------------------------ */
  function initMagnet() {
    const el = $('#copyEmail');
    if (!el || !finePointer || reduce) return;
    const m = { x: 0, y: 0, tx: 0, ty: 0, rect: null, moving: false };

    el.addEventListener('pointerenter', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      m.rect = el.getBoundingClientRect();
    }, passive);

    el.addEventListener('pointermove', e => {
      if ((e.pointerType && e.pointerType !== 'mouse') || !m.rect) return;
      const cx = m.rect.left + m.rect.width / 2;
      const cy = m.rect.top + m.rect.height / 2;
      m.tx = clamp((e.clientX - cx) * 0.22, -14, 14);
      m.ty = clamp((e.clientY - cy) * 0.35, -10, 10);
      m.moving = true;
      wake();
    }, passive);

    el.addEventListener('pointerleave', () => {
      m.rect = null;
      m.tx = 0;
      m.ty = 0;
      m.moving = true;
      wake();
    }, passive);

    tasks.push(dt => {
      if (!m.moving) return false;
      const k = 1 - Math.exp(-dt * 12);
      m.x += (m.tx - m.x) * k;
      m.y += (m.ty - m.y) * k;
      if (Math.abs(m.tx - m.x) < 0.03 && Math.abs(m.ty - m.y) < 0.03) {
        m.x = m.tx;
        m.y = m.ty;
        m.moving = false;
      }
      el.style.setProperty('--mag-x', m.x.toFixed(2) + 'px');
      el.style.setProperty('--mag-y', m.y.toFixed(2) + 'px');
      return m.moving;
    });
  }

  /* ------------------------------------------------------------
     Scroll-linked effects: progress hairline + ghost number drift
     ------------------------------------------------------------ */
  const progressEl = $('.progress');
  const secHeads = $$('.sec-head');
  const ticker = $('.ticker');
  let scrollDirty = true;
  let lastScrollY = window.scrollY || 0;
  let tickTarget = 0, tickCur = 0;

  function updateScrollFx() {
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    const vh = window.innerHeight || 0;

    if (progressEl) {
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      progressEl.style.transform = `scaleX(${clamp(sy / max, 0, 1).toFixed(4)})`;
    }
    for (let i = 0; i < secHeads.length; i++) {
      const el = secHeads[i];
      const r = el.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1) - 0.5;
      el.style.setProperty('--num-y', reduce ? '0px' : (p * -90).toFixed(1) + 'px');
    }
  }

  addEventListener('scroll', () => {
    scrollDirty = true;
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    const dy = sy - lastScrollY;
    lastScrollY = sy;
    if (ticker && !reduce) tickTarget = clamp(dy * 0.32, -5, 5);
    wake();
  }, passive);

  addEventListener('resize', () => {
    scrollDirty = true;
    lastScrollY = window.scrollY || 0;
    wake();
  }, passive);

  tasks.push(() => {
    if (!scrollDirty) return false;
    scrollDirty = false;
    updateScrollFx();
    return false;
  });

  // ticker leans into fast scrolling, then eases back to level
  tasks.push(dt => {
    if (!ticker || reduce) return false;
    if (Math.abs(tickCur) < 0.01 && Math.abs(tickTarget) < 0.01) return false;
    const k = 1 - Math.exp(-dt * 12);
    tickCur += (tickTarget - tickCur) * k;
    tickTarget *= Math.exp(-dt * 7);
    if (Math.abs(tickCur) < 0.02 && Math.abs(tickTarget) < 0.02) {
      tickCur = 0; tickTarget = 0;
      ticker.style.setProperty('--skew', '0deg');
      return false;
    }
    ticker.style.setProperty('--skew', tickCur.toFixed(2) + 'deg');
    return true;
  });

  /* ------------------------------------------------------------
     About typewriter line — types, holds, deletes, loops.
     Pauses automatically while the About section is offscreen.
     ------------------------------------------------------------ */
  function initTypist() {
    const el = $('#nowText');
    if (!el) return;
    const phrases = [
      'robot control loops & manipulation',
      '1-bit speech recognition',
      '3D scene change detection',
      'XR privacy proofs-of-concept',
      'forward-deployed AI systems'
    ];
    el.textContent = phrases[0];
    if (reduce) return;

    const section = $('#about') || el;
    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        wake();
      }, { threshold: 0.05 }).observe(section);
    }

    let pi = 0, ci = 0, deleting = false, nextAt = 0, lastWrite = 0;
    el.textContent = '';
    tasks.push(() => {
      if (!visible) return false;
      const now = performance.now();
      if (!nextAt) { nextAt = now + 500; return true; }
      if (now < nextAt) return true;
      if (now - lastWrite < 28) return true;
      lastWrite = now;
      const phrase = phrases[pi];
      if (!deleting) {
        ci++;
        el.textContent = phrase.slice(0, ci);
        if (ci >= phrase.length) { deleting = true; nextAt = now + 1700; }
        else nextAt = now + 42;
      } else {
        ci--;
        el.textContent = phrase.slice(0, Math.max(0, ci));
        if (ci <= 0) {
          deleting = false;
          ci = 0;
          pi = (pi + 1) % phrases.length;
          nextAt = now + 380;
        } else nextAt = now + 20;
      }
      return true;
    });
    wake();
  }

  /* ------------------------------------------------------------
     Project details toggle
     ------------------------------------------------------------ */
  function initProjects() {
    $$('.project-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.project');
        if (!card) return;
        const open = card.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ------------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------------ */
  function initCopy() {
    const btn = $('#copyEmail');
    const toast = $('.toast');
    if (!btn) return;
    const email = btn.dataset.email || '';
    const small = $('small', btn);
    let toastTimer = 0;
    let resetTimer = 0;

    const showToast = msg => {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    };

    btn.addEventListener('click', async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch (err) {
        try {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          ta.remove();
        } catch (err2) { ok = false; }
      }

      if (ok) {
        showToast('Email copied — talk soon.');
        btn.classList.add('copied');
        if (small) small.textContent = '✓ copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove('copied');
          if (small) small.textContent = '⧉ copy';
        }, 2200);
      } else {
        showToast('Copy failed — email is ' + email);
      }
    });
  }

  /* ------------------------------------------------------------
     Footer local clock
     ------------------------------------------------------------ */
  function initClock() {
    const el = $('#clock');
    if (!el) return;
    const tick = () => {
      const d = new Date();
      const p = n => String(n).padStart(2, '0');
      el.textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------
     Placeholder links (aria-disabled) shouldn't jump to top
     ------------------------------------------------------------ */
  function initPlaceholders() {
    $$('a[aria-disabled="true"]').forEach(a => {
      a.addEventListener('click', e => e.preventDefault());
    });
  }

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  initReveal();
  initCounters();
  initNav();
  initHeroScope();
  initTypist();
  initScramble();
  initCursor();
  initTilt();
  initMagnet();
  initProjects();
  initCopy();
  initClock();
  initPlaceholders();
  wake(); // pick up initial scrollDirty (progress hairline + ghost numbers)
})();
