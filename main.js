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
     Hero: C-01, an interactive raymarched robot (raw WebGL + GLSL)
     A single fragment shader marches a signed distance field:
     rounded head, glossy visor with blinking emissive eyes that
     track the pointer, antenna, chest core, studio lighting, soft
     shadows and ambient occlusion. Clicking makes it nod and sends
     an expanding ring. Renders only while the hero is onscreen.
     ------------------------------------------------------------ */
  /* ------------------------------------------------------------
     Hero: C-01, an interactive raymarched robot (raw WebGL + GLSL)
     A single fragment shader marches a signed distance field of a
     white and black robot: big panelled head, one large camera lens
     eye with a glowing iris that tracks the pointer, a round speaker
     port, antenna, small armoured torso, jointed arms (the right one
     waves on click) and chunky legs with boots. Studio lighting,
     soft shadows, ambient occlusion. Renders only while onscreen.
     ------------------------------------------------------------ */
  /* ------------------------------------------------------------
     Hero: C-01, an interactive raymarched robot (raw WebGL + GLSL)
     A single fragment shader marches a signed distance field of a
     white and black robot: big panelled sphere head, two matching
     camera lens eyes with sage irises that track the pointer, a
     small smile, antenna, armoured torso, jointed arms (right arm
     waves on tap) and chunky legs with boots. Drag to orbit the
     robot a full 360 degrees and see its back. Adaptive internal
     resolution keeps the frame rate smooth; the canvas is
     transparent so the sunset studio backdrop shows through.
     ------------------------------------------------------------ */
  const VERT = `
    attribute vec2 a;
    void main() { gl_Position = vec4(a, 0.0, 1.0); }
  `;

  const FRAG = `
    precision highp float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_look;   // smoothed optics direction, -1..1
    uniform float u_click; // seconds since last tap (>= 2 = idle)
    uniform float u_wave;  // right arm wave angle in radians
    uniform vec2 u_orbit;  // x = yaw (radians), y = pitch (radians)
    uniform vec3 u_view;   // xy = uv shift, z = zoom scale

    const vec3 OCH  = vec3(0.66, 0.36, 0.12); // unused, kept out of shading
    const vec3 SAGE = vec3(0.33, 0.52, 0.36);

    mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }
    float sdSphere(vec3 p, float r) { return length(p) - r; }
    float sdRoundBox(vec3 p, vec3 b, float r) {
      vec3 q = abs(p) - b;
      return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
    }
    float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a, ba = b - a;
      float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      return length(pa - ba * h) - r;
    }
    float sdCylY(vec3 p, float r, float h) {
      vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h);
      return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
    }
    float sdCylX(vec3 p, float r, float h) {
      vec2 d = abs(vec2(length(p.yz), p.x)) - vec2(r, h);
      return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
    }
    float sdCylZ(vec3 p, float r, float h) {
      vec2 d = abs(vec2(length(p.xy), p.z)) - vec2(r, h);
      return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
    }
    float sdTorusY(vec3 p, vec2 t) { return length(vec2(length(p.xz) - t.x, p.y)) - t.y; }
    float sdTorusZ(vec3 p, vec2 t) { return length(vec2(length(p.xy) - t.x, p.z)) - t.y; }
    float sdTorusX(vec3 p, vec2 t) { return length(vec2(length(p.yz) - t.x, p.x)) - t.y; }

    // one arm (p in body space, x is the arm's own side), rotates about the shoulder
    void armSD(vec3 p, float ang, out float sh, out float dk, out float he) {
      vec3 S = vec3(0.295, 0.01, 0.0);
      vec3 a = p - S;
      a.xy = rot(-ang) * a.xy;
      vec3 w = a + S;

      float shell = sdCapsule(w, vec3(0.30, -0.01, 0.0), vec3(0.345, -0.185, 0.015), 0.055);
      shell = min(shell, sdCapsule(w, vec3(0.35, -0.225, 0.02), vec3(0.335, -0.375, 0.05), 0.058));
      vec3 H = vec3(0.333, -0.425, 0.06);
      shell = min(shell, sdCapsule(w, H + vec3(0.048, -0.028, 0.01), H + vec3(0.038, -0.115, 0.05), 0.027));
      shell = min(shell, sdCapsule(w, H + vec3(-0.018, -0.042, 0.02), H + vec3(-0.02, -0.128, 0.055), 0.027));
      shell = min(shell, sdCapsule(w, H + vec3(-0.055, -0.002, 0.03), H + vec3(-0.078, -0.078, 0.07), 0.024));

      float dark = sdSphere(w - vec3(0.35, -0.205, 0.018), 0.060);
      dark = min(dark, sdSphere(w - vec3(0.336, -0.392, 0.052), 0.060));
      dark = min(dark, sdSphere(w - H, 0.058));
      // heather arm bands: upper arm and forearm
      float hea = sdTorusY(w - vec3(0.323, -0.10, 0.008), vec2(0.057, 0.009));
      hea = min(hea, sdTorusY(w - vec3(0.3385, -0.34, 0.043), vec2(0.058, 0.009)));
      sh = shell;
      dk = dark;
      he = hea;
    }

    // ids: 1 shell (white), 2 dark, 3 glass, 4 sage glow, 5 ochre glow, 6 soft sage (mouth)
    vec2 map(vec3 p) {
      float t = u_time;
      vec3 q = p;
      q.y -= 0.012 * sin(t * 1.1);

      // user orbit: full yaw, clamped pitch (around the robot centre)
      vec3 oq = q - vec3(0.0, 0.05, 0.0);
      oq.xz = rot(u_orbit.x) * oq.xz;
      oq.yz = rot(u_orbit.y) * oq.yz;
      q = oq + vec3(0.0, 0.05, 0.0);

      float shellD = 1e5, darkD = 1e5, glassD = 1e5, sageD = 1e5, ochD = 1e5, mouthD = 1e5, heatherD = 1e5, clayD = 1e5;

      // ---------------- body group (slight turn toward the pointer) ----------------
      vec3 bq = q - vec3(0.0, -0.25, 0.0);
      bq.xz = rot(-u_look.x * 0.24 + 0.018 * sin(t * 0.9)) * bq.xz;
      bq += vec3(0.0, -0.25, 0.0);

      float tShell = sdRoundBox(bq - vec3(0.0, -0.055, 0.0), vec3(0.145, 0.092, 0.085), 0.10);
      tShell = smin(tShell, sdSphere(bq - vec3(0.275, 0.02, 0.0), 0.095), 0.05);
      tShell = smin(tShell, sdSphere(bq - vec3(-0.275, 0.02, 0.0), 0.095), 0.05);
      shellD = min(shellD, tShell);

      float tDark = sdRoundBox(bq - vec3(0.0, -0.06, 0.128), vec3(0.075, 0.05, 0.02), 0.04);
      tDark = min(tDark, sdRoundBox(bq - vec3(0.0, -0.05, -0.148), vec3(0.08, 0.06, 0.02), 0.04)); // back plate
      tDark = min(tDark, sdCapsule(bq, vec3(0.0, 0.06, 0.0), vec3(0.0, 0.17, 0.0), 0.082));
      darkD = min(darkD, tDark);
      ochD = min(ochD, sdTorusZ(bq - vec3(0.0, -0.055, 0.188), vec2(0.052, 0.011))); // chest core ring
      heatherD = min(heatherD, sdTorusY(bq - vec3(0.0, 0.115, 0.0), vec2(0.082, 0.022))); // collar ring
      clayD = min(clayD, sdRoundBox(bq - vec3(0.0, -0.25, 0.0), vec3(0.125, 0.03, 0.075), 0.055)); // waist
      sageD = min(sageD, sdSphere(bq - vec3(0.0, -0.055, 0.182), 0.03));
      // chest vent slots (heather) on the chest panel
      heatherD = min(heatherD, sdCapsule(bq, vec3(-0.042, -0.128, 0.19), vec3(0.042, -0.128, 0.19), 0.0075));
      heatherD = min(heatherD, sdCapsule(bq, vec3(-0.042, -0.144, 0.19), vec3(0.042, -0.144, 0.19), 0.0075));
      // back vent slots (heather) below the back module
      heatherD = min(heatherD, sdCapsule(bq, vec3(-0.04, -0.105, -0.206), vec3(0.04, -0.105, -0.206), 0.0075));
      heatherD = min(heatherD, sdCapsule(bq, vec3(-0.04, -0.125, -0.206), vec3(0.04, -0.125, -0.206), 0.0075));
      // back module (pearl) with three status LEDs (ochre, sage, clay)
      darkD = min(darkD, sdRoundBox(bq - vec3(0.0, -0.04, -0.222), vec3(0.055, 0.04, 0.012), 0.02));
      ochD = min(ochD, sdSphere(bq - vec3(-0.028, -0.04, -0.25), 0.010));
      sageD = min(sageD, sdSphere(bq - vec3(0.0, -0.04, -0.25), 0.010));
      clayD = min(clayD, sdSphere(bq - vec3(0.028, -0.04, -0.25), 0.010));
      // collar trim (heather) across the upper chest, small ochre studs on the waist band
      heatherD = min(heatherD, sdCapsule(bq, vec3(-0.105, 0.068, 0.176), vec3(0.105, 0.068, 0.176), 0.012));
      ochD = min(ochD, sdSphere(vec3(abs(bq.x), bq.y, bq.z) - vec3(0.075, -0.25, 0.124), 0.015));
      // shoulder badge: heather ring with an ochre bolt at its centre (both sides)
      vec3 bqm = vec3(abs(bq.x), bq.y, bq.z);
      heatherD = min(heatherD, sdTorusZ(bqm - vec3(0.280, 0.028, 0.090), vec2(0.044, 0.009)));
      ochD = min(ochD, sdSphere(bqm - vec3(0.280, 0.028, 0.092), 0.017));

      // arms: gentle idle sway (both breathe), screen right arm waves on tap
      float idleArm = 0.030 * sin(t * 1.25);
      float aS, aD, aH;
      armSD(bq, idleArm, aS, aD, aH);
      shellD = min(shellD, aS); darkD = min(darkD, aD); heatherD = min(heatherD, aH);
      vec3 lq = bq; lq.x = -lq.x;
      armSD(lq, u_wave + idleArm, aS, aD, aH);
      shellD = min(shellD, aS); darkD = min(darkD, aD); heatherD = min(heatherD, aH);

      // ---------------- legs (mirrored, stand still in robot space) ----------------
      vec3 lg = q; lg.x = abs(lg.x);
      float legS = sdCapsule(lg, vec3(0.145, -0.28, 0.0), vec3(0.155, -0.46, 0.0), 0.068);
      legS = smin(legS, sdCapsule(lg, vec3(0.155, -0.52, 0.0), vec3(0.165, -0.66, 0.005), 0.064), 0.03);
      legS = smin(legS, sdRoundBox(lg - vec3(0.17, -0.79, 0.03), vec3(0.085, 0.035, 0.115), 0.06), 0.04);
      shellD = min(shellD, legS);

      float legD = sdSphere(lg - vec3(0.155, -0.285, 0.0), 0.085);
      legD = min(legD, sdSphere(lg - vec3(0.155, -0.49, 0.005), 0.078));
      legD = min(legD, sdSphere(lg - vec3(0.165, -0.675, 0.005), 0.058));
      darkD = min(darkD, legD);
      clayD = min(clayD, sdRoundBox(lg - vec3(0.17, -0.852, 0.03), vec3(0.085, 0.012, 0.115), 0.048)); // soles
      // knee pads (clay) with ochre bolts, ankle rings (heather), toe caps (clay)
      clayD = min(clayD, sdRoundBox(lg - vec3(0.155, -0.49, 0.082), vec3(0.032, 0.028, 0.012), 0.022));
      ochD = min(ochD, sdSphere(lg - vec3(0.155, -0.49, 0.114), 0.018));
      heatherD = min(heatherD, sdTorusY(lg - vec3(0.165, -0.692, 0.005), vec2(0.052, 0.010)));
      clayD = min(clayD, sdRoundBox(lg - vec3(0.17, -0.80, 0.168), vec3(0.058, 0.022, 0.018), 0.028));
      // thigh band (heather), hip ring (heather), heel guard (clay), boot side bolt (ochre)
      heatherD = min(heatherD, sdTorusY(lg - vec3(0.150, -0.36, 0.0), vec2(0.071, 0.010)));
      heatherD = min(heatherD, sdTorusY(lg - vec3(0.155, -0.318, 0.0), vec2(0.079, 0.009)));
      clayD = min(clayD, sdRoundBox(lg - vec3(0.17, -0.81, -0.132), vec3(0.058, 0.032, 0.012), 0.024));
      ochD = min(ochD, sdSphere(lg - vec3(0.303, -0.795, 0.075), 0.019));

      // ---------------- head group ----------------
      vec3 hq = q - vec3(0.0, 0.16, 0.0);
      float yaw = -u_look.x * 0.78;
      float pitch = u_look.y * 0.38;
      pitch += -0.12 * sin(min(u_click, 1.2) * 9.0) * exp(-u_click * 3.5);
      hq.xz = rot(yaw) * hq.xz;
      hq.yz = rot(pitch) * hq.yz;
      hq.xy = rot(u_look.x * 0.10) * hq.xy; // curious head tilt toward the pointer
      vec3 h = hq + vec3(0.0, 0.16, 0.0) - vec3(0.0, 0.54, 0.0);

      float head = length(h) - 0.40;
      float gr = sdTorusY(h, vec2(0.40, 0.0065));
      gr = min(gr, sdTorusZ(h, vec2(0.40, 0.0065)));
      gr = min(gr, sdTorusX(h, vec2(0.40, 0.0065)));
      head = max(head, -gr);

      vec3 hm = h; hm.x = abs(hm.x);
      float ear = sdCylX(hm - vec3(0.392, -0.02, -0.02), 0.105, 0.045);
      head = smin(head, ear, 0.025);
      shellD = min(shellD, head);
      clayD = min(clayD, sdTorusX(hm - vec3(0.438, -0.02, -0.02), vec2(0.105, 0.018))); // ear rings
      ochD = min(ochD, sdSphere(hm - vec3(0.432, -0.02, -0.02), 0.032)); // ear bolts

      // antenna, centred on top
      float sway = sin(t * 1.6) * 0.03 + u_look.x * 0.03;
      vec3 tipA = vec3(0.03 + sway, 0.56, -0.01);
      darkD = min(darkD, sdCapsule(h, vec3(0.0, 0.385, 0.0), tipA, 0.014));
      ochD = min(ochD, sdSphere(h - tipA, 0.045));

      // forehead sensor ring (heather) with a sage dot, antenna base collar (heather)
      heatherD = min(heatherD, sdTorusZ(h - vec3(0.0, 0.332, 0.224), vec2(0.030, 0.0075)));
      sageD = min(sageD, sdSphere(h - vec3(0.0, 0.332, 0.227), 0.013));
      heatherD = min(heatherD, sdTorusY(h - vec3(0.0, 0.396, 0.0), vec2(0.026, 0.009)));
      // brow ridges (pearl) over the lenses, cheek vent slots (heather)
      darkD = min(darkD, sdCapsule(hm, vec3(0.085, 0.168, 0.350), vec3(0.232, 0.172, 0.276), 0.012));
      heatherD = min(heatherD, sdCapsule(hm, vec3(0.212, -0.045, 0.331), vec3(0.268, -0.055, 0.291), 0.0075));
      heatherD = min(heatherD, sdCapsule(hm, vec3(0.205, -0.078, 0.331), vec3(0.255, -0.090, 0.291), 0.0075));
      // back hatch: pearl cap, heather rim, clay dot
      darkD = min(darkD, sdCylZ(h - vec3(0.0, 0.03, -0.385), 0.11, 0.022));
      heatherD = min(heatherD, sdTorusZ(h - vec3(0.0, 0.03, -0.402), vec2(0.11, 0.009)));
      clayD = min(clayD, sdSphere(h - vec3(0.0, 0.03, -0.405), 0.017));

      // ---- two matching camera lens eyes (mirrored, forward facing) ----
      vec3 e = hm - vec3(0.160, 0.038, 0.358);
      e.xz = rot(-0.22) * e.xz;
      darkD = min(darkD, sdCylZ(e - vec3(0.0, 0.0, 0.014), 0.134, 0.045));
      heatherD = min(heatherD, sdTorusZ(e - vec3(0.0, 0.0, 0.058), vec2(0.132, 0.018))); // bezel rings
      glassD = min(glassD, sdSphere(e - vec3(0.0, 0.0, 0.02), 0.106));
      float sgnx = h.x < 0.0 ? 1.0 : -1.0;
      vec2 lk = vec2(u_look.x * sgnx, u_look.y);
      float ll = length(lk);
      if (ll > 1.0) lk /= ll;
      sageD = min(sageD, sdTorusZ(e - vec3(lk.x * 0.018, lk.y * 0.018, 0.112), vec2(0.060, 0.0105)));
      sageD = min(sageD, sdSphere(e - vec3(lk.x * 0.058, lk.y * 0.052, 0.116), 0.026));

      // ---- small centred smile ----
      float smile = sdCapsule(h, vec3(-0.06, -0.106, 0.372), vec3(0.0, -0.128, 0.386), 0.0105);
      smile = min(smile, sdCapsule(h, vec3(0.0, -0.128, 0.386), vec3(0.06, -0.106, 0.372), 0.0105));
      mouthD = smile;

      vec2 res = vec2(shellD, 1.0);
      if (darkD < res.x) res = vec2(darkD, 2.0);
      if (glassD < res.x) res = vec2(glassD, 3.0);
      if (sageD < res.x) res = vec2(sageD, 4.0);
      if (ochD < res.x) res = vec2(ochD, 5.0);
      if (mouthD < res.x) res = vec2(mouthD, 6.0);
      if (heatherD < res.x) res = vec2(heatherD, 7.0);
      if (clayD < res.x) res = vec2(clayD, 8.0);
      return res;
    }

    // returns vec2(distance, coverage)
    vec2 raymarch(vec3 ro, vec3 rd) {
      vec3 oc = ro - vec3(0.0, 0.06, 0.0);
      float b = dot(oc, rd);
      float c = dot(oc, oc) - 1.75 * 1.75;
      float h = b * b - c;
      if (h < 0.0) return vec2(-1.0, 0.0);
      h = sqrt(h);
      float t = max(0.0, -b - h);
      float tmax = -b + h;
      for (int i = 0; i < 64; i++) {
        vec2 m = map(ro + rd * t);
        if (m.x < 0.0012) return vec2(t, 1.0);
        t += m.x * 0.88;
        if (t > tmax) break;
      }
      return vec2(-1.0, 0.0);
    }

    vec3 calcNormal(vec3 p) {
      const float e = 0.0022;
      vec2 k = vec2(1.0, -1.0);
      return normalize(
        k.xyy * map(p + k.xyy * e).x +
        k.yyx * map(p + k.yyx * e).x +
        k.yxy * map(p + k.yxy * e).x +
        k.xxx * map(p + k.xxx * e).x
      );
    }

    float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
      float res = 1.0;
      float t = tmin;
      for (int i = 0; i < 8; i++) {
        float h = map(ro + rd * t).x;
        res = min(res, k * h / t);
        t += clamp(h, 0.03, 0.28);
        if (res < 0.006 || t > tmax) break;
      }
      return clamp(res, 0.0, 1.0);
    }

    float calcAO(vec3 p, vec3 n) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 3; i++) {
        float h = 0.016 + 0.16 * float(i);
        float d = map(p + n * h).x;
        occ += (h - d) * sca;
        sca *= 0.72;
      }
      return clamp(1.0 - 2.2 * occ, 0.0, 1.0);
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
      vec2 suv = uv * u_view.z + u_view.xy;

      vec3 ro = vec3(u_look.x * 0.09, 0.14 + u_look.y * 0.04, 3.2);
      vec3 ta = vec3(0.0, 0.06, 0.0);
      vec3 ww = normalize(ta - ro);
      vec3 uu = normalize(cross(vec3(0.0, 1.0, 0.0), ww));
      vec3 vv = cross(ww, uu);
      vec3 rd = normalize(suv.x * uu + suv.y * vv + 1.52 * ww);

      vec2 hit = raymarch(ro, rd);
      if (hit.x < 0.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        return;
      }
      float cov = hit.y;

      vec3 p = ro + rd * hit.x;
      float id = map(p).y;
      vec3 n = calcNormal(p);
      vec3 v = -rd;

      vec3 col;

      if (id > 3.5 && id < 4.5) {
        col = SAGE * (2.08 + 0.12 * sin(u_time * 1.6));
      } else if (id > 4.5 && id < 5.5) {
        col = OCH * (1.40 + 0.20 * sin(u_time * 2.0));
      } else if (id > 5.5 && id < 6.5) {
        col = SAGE * 0.80;
      } else {
        vec3 L1 = normalize(vec3(0.52, 0.80, 0.58));
        vec3 L2 = normalize(vec3(-0.78, 0.22, 0.42));
        vec3 L3 = normalize(vec3(-0.38, 0.52, -0.76));
        vec3 keyCol  = vec3(1.0, 0.90, 0.78) * 1.48;
        vec3 fillCol = vec3(0.50, 0.60, 0.56) * 0.58;
        vec3 rimCol  = vec3(0.82, 0.56, 0.32) * 1.10;

        vec3 albedo;
        if (id < 1.5) albedo = vec3(0.86, 0.855, 0.835);          // white shell
        else if (id < 2.5) albedo = vec3(0.66, 0.685, 0.72);      // pearl joints
        else if (id < 3.5) albedo = vec3(0.004, 0.005, 0.005);    // glass
        else if (id < 7.5) albedo = vec3(0.44, 0.37, 0.56);       // heather
        else albedo = vec3(0.60, 0.26, 0.18);                     // clay
        float specPow = id < 1.5 ? 36.0 : (id < 2.5 ? 52.0 : (id < 3.5 ? 120.0 : (id < 7.5 ? 46.0 : 44.0)));
        float specAmt = id < 1.5 ? 0.22 : (id < 2.5 ? 0.50 : (id < 3.5 ? 1.5 : (id < 7.5 ? 0.45 : 0.40)));
        float envAmt  = id < 1.5 ? 0.22 : (id < 2.5 ? 0.42 : (id < 3.5 ? 1.6 : (id < 7.5 ? 0.48 : 0.42)));

        float occ = calcAO(p, n);
        float sh = softShadow(p + n * 0.004, L1, 0.03, 2.6, 7.0);

        float dif1 = max(dot(n, L1), 0.0) * sh;
        float dif2 = max(dot(n, L2), 0.0);
        float dif3 = max(dot(n, L3), 0.0);
        float amb = 0.5 + 0.5 * n.y;

        vec3 lin = keyCol * dif1 + fillCol * dif2 + rimCol * dif3 * 0.6;
        lin += vec3(0.035, 0.04, 0.037) * amb * occ;
        lin += vec3(0.03, 0.022, 0.013) * max(-n.y, 0.0) * occ;

        vec3 hv = normalize(L1 + v);
        float spe = pow(max(dot(n, hv), 0.0), specPow) * specAmt * sh * 2.0;

        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 r = reflect(rd, n);
        vec3 env = mix(vec3(0.012, 0.014, 0.013), vec3(0.12, 0.135, 0.125), smoothstep(-0.35, 0.6, r.y));
        env += keyCol * pow(max(dot(r, L1), 0.0), 16.0) * 0.9;
        env += rimCol * pow(max(dot(r, L3), 0.0), 22.0) * 0.7;
        env += SAGE * pow(max(dot(r, normalize(vec3(0.0, 0.1, 1.0))), 0.0), 8.0) * 0.22;

        col = albedo * lin + keyCol * spe + env * (0.035 + 0.9 * fres) * envAmt * occ;
      }

      col = col / (1.0 + col * 0.50);
      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col * cov, cov);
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

    const uRes   = gl.getUniformLocation(prog, 'u_res');
    const uTime  = gl.getUniformLocation(prog, 'u_time');
    const uLook  = gl.getUniformLocation(prog, 'u_look');
    const uClick = gl.getUniformLocation(prog, 'u_click');
    const uWave  = gl.getUniformLocation(prog, 'u_wave');
    const uOrbit = gl.getUniformLocation(prog, 'u_orbit');
    const uView  = gl.getUniformLocation(prog, 'u_view');
    if ([uRes, uTime, uLook, uClick, uWave, uOrbit, uView].some(v => v === null)) return null;

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);

    let pw = 1, ph = 1, compact = false;
    let qMul = 1; // adaptive multiplier around the native sharp baseline (0.82..1.12)
    let throttle = false; // last resort: render at ~32 fps instead of blurring further
    let lastDrawT = 0;
    let lastAngles = { yaw: 0, pitch: 0 };
    let ptr = null; // client coordinates of the pointer, or null
    let lastT = 0;
    let click = { t0: null, on: false };
    let look = { x: 0, y: 0 };
    let orbit = { yaw: 0, pitch: 0 };
    let dragging = false;
    let ema = 0.016;
    let frames = 0;

    // native sharp baseline: CSS pixels x DPR (capped 1.5), limited by a pixel budget
    function baseline(w, h) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let q = Math.min(dpr, 1.5);
      const maxPix = (w / h < 1.0) ? 950000 : 1500000;
      q = Math.min(q, Math.sqrt(maxPix / Math.max(1, w * h)));
      return Math.max(0.6, q);
    }

    function resize() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      compact = (w / h) < 1.0;
      qMul = Math.max(0.82, Math.min(1.12, qMul));
      const q = baseline(w, h) * qMul;
      pw = Math.max(1, Math.round(w * q));
      ph = Math.max(1, Math.round(h * q));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
    }

    function view() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      const A = w / h;
      if (A < 1.0) {
        const s = 3.45, cy = -0.34;
        return [0, -cy * s, s];
      }
      if (A < 1.28) {
        const s = 1.46, cx = 0.26, cy = 0.0;
        return [-cx * s, -cy * s, s];
      }
      const s = 1.30, cx = 0.375, cy = 0.02;
      return [-cx * s, -cy * s, s];
    }

    function draw(t) {
      if (throttle && lastDrawT && (t - lastDrawT) < 0.030) return lastAngles;
      lastDrawT = t;
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      const rawDt = lastT ? Math.max(0.001, t - lastT) : 0.016;
      const dt = Math.min(rawDt, 0.05);
      lastT = t;

      // stay sharp: adapt resolution only between 0.82x and 1.12x of the native baseline,
      // then fall back to ~32 fps instead of blurring the robot
      ema = ema * 0.92 + Math.min(rawDt, 0.25) * 0.08;
      frames++;
      if (frames >= 40) {
        frames = 0;
        if (ema > 0.028) {
          if (qMul > 0.83) {
            qMul = Math.max(0.82, qMul * 0.9);
            resize();
          } else {
            throttle = true;
          }
        } else if (ema < 0.0175) {
          if (throttle) {
            throttle = false;
          } else if (qMul < 1.11) {
            qMul = Math.min(1.12, qMul * 1.05);
            resize();
          }
        }
      }

      // optics target: pointer position relative to the canvas (follows anywhere on the page)
      let gx, gy;
      if (dragging) {
        gx = 0; gy = 0;
      } else if (ptr) {
        const r = canvas.getBoundingClientRect();
        const px = ptr.x - r.left;
        const py = ptr.y - r.top;
        gx = Math.max(-1, Math.min(1, ((px / w) - 0.5) * 2.0));
        gy = Math.max(-1, Math.min(1, -(((py / h) - 0.5) * 2.0)));
      } else {
        gx = Math.sin(t * 0.42) * 0.55;
        gy = Math.sin(t * 0.29 + 1.2) * 0.30;
      }
      const k = 1 - Math.exp(-dt * 7);
      look.x += (gx - look.x) * k;
      look.y += (gy - look.y) * k;

      // tap: nod for 1.2 s, right arm wave for 1.5 s
      let age = 9;
      let wave = 0;
      if (click.on) {
        if (click.t0 === null) click.t0 = t;
        age = t - click.t0;
        if (age < 1.5) {
          const env = Math.sin(Math.PI * Math.min(1, age / 1.5));
          wave = env * (2.05 + 0.36 * Math.sin(age * 15.0));
        }
        if (age > 1.5) click.on = false;
      }

      const v = view();
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, pw, ph);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uLook, look.x, look.y);
      gl.uniform1f(uClick, click.on ? age : 9);
      gl.uniform1f(uWave, wave);
      gl.uniform2f(uOrbit, orbit.yaw, orbit.pitch);
      gl.uniform3f(uView, v[0], v[1], v[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      lastAngles = {
        yaw: Math.round(look.x * 0.78 * 180 / Math.PI),
        pitch: Math.round(look.y * 0.38 * 180 / Math.PI)
      };
      return lastAngles;
    }

    resize();

    return {
      resize,
      draw,
      setPointer(x, y) { ptr = (x === null) ? null : { x, y }; },
      setOrbit(yaw, pitch) { orbit.yaw = yaw; orbit.pitch = pitch; },
      setDragging(d) { dragging = !!d; },
      pulse() { click = { t0: null, on: true }; }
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
    const sgn = (n, pad) => {
      const a = Math.abs(n);
      return (n < 0 ? '−' : '+') + (a < 10 ? '0' : '') + a + '°';
    };
    const writeHud = a => {
      if (hud && a) hud.textContent = 'OPTICS · YAW ' + sgn(a.yaw) + ' · PITCH ' + sgn(a.pitch);
    };

    const heroNameEl = $('.hero-name', hero);
    const par = { x: 0, y: 0, tx: 0, ty: 0, moving: false };
    const orbit = { yaw: 0, pitch: 0, vyaw: 0, dragging: false, pressing: false, pid: -1, moved: 0, lastX: 0, lastY: 0 };

    const parallax = e => {
      if (!heroNameEl || reduce) return;
      const r = hero.getBoundingClientRect();
      par.tx = -(((e.clientX - r.left) / r.width) - 0.5) * 14;
      par.ty = -(((e.clientY - r.top) / r.height) - 0.5) * 8;
      par.moving = true;
      wake();
    };

    // Press, move past a small threshold, then drag to orbit. No pointer capture before the
    // threshold, so clicks on links and buttons inside the hero stay native.
    const onDown = e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      scope.setPointer(e.clientX, e.clientY);
      orbit.pressing = true;
      orbit.pid = e.pointerId;
      orbit.dragging = false;
      orbit.moved = 0;
      orbit.vyaw = 0;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      parallax(e);
    };
    const onMove = e => {
      scope.setPointer(e.clientX, e.clientY);
      if (orbit.pressing && e.pointerId === orbit.pid) {
        const dx = e.clientX - orbit.lastX;
        const dy = e.clientY - orbit.lastY;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        orbit.moved += Math.abs(dx) + Math.abs(dy);
        if (!orbit.dragging && orbit.moved > 6) {
          orbit.dragging = true;
          scope.setDragging(true);
          try { hero.setPointerCapture(e.pointerId); } catch (err) { /* no capture available */ }
        }
        if (orbit.dragging) {
          orbit.yaw += dx * 0.0095;
          orbit.pitch = Math.max(-0.5, Math.min(0.5, orbit.pitch + dy * 0.006));
          orbit.vyaw = dx * 0.55;
          scope.setOrbit(orbit.yaw, orbit.pitch);
        }
      }
      parallax(e);
    };
    const endPress = (e, cancelled) => {
      if (!orbit.pressing) return;
      const wasDragging = orbit.dragging;
      const pid = orbit.pid;
      orbit.pressing = false;
      orbit.dragging = false;
      orbit.pid = -1;
      if (wasDragging) {
        scope.setDragging(false);
        try {
          if (hero.hasPointerCapture && hero.hasPointerCapture(pid)) hero.releasePointerCapture(pid);
        } catch (err) { /* ignore */ }
      } else if (!cancelled) {
        if (!reduce) scope.pulse();
      }
      if (e && e.pointerType && e.pointerType !== 'mouse') onLeave();
    };
    const onUp = e => {
      if (orbit.pressing && e.pointerId === orbit.pid) endPress(e, false);
    };
    const onCancel = e => {
      if (orbit.pressing && e.pointerId === orbit.pid) endPress(e, true);
    };
    const onLeave = () => {
      if (orbit.dragging) return;
      if (orbit.pressing) { orbit.pressing = false; orbit.pid = -1; }
      scope.setPointer(null);
      if (heroNameEl && !reduce) { par.tx = 0; par.ty = 0; par.moving = true; wake(); }
    };

    hero.addEventListener('pointerdown', onDown, passive);
    addEventListener('pointermove', onMove, passive);
    document.documentElement.addEventListener('pointerleave', onLeave, passive);
    addEventListener('pointerup', onUp, passive);
    addEventListener('pointercancel', onCancel, passive);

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
      // orbit inertia after a drag
      if (!orbit.dragging && Math.abs(orbit.vyaw) > 0.002) {
        orbit.yaw += orbit.vyaw * dt;
        orbit.vyaw *= Math.exp(-dt * 3.2);
        scope.setOrbit(orbit.yaw, orbit.pitch);
      }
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
      'one bit speech recognition',
      '3D scene change detection',
      'XR privacy proofs of concept',
      'n8n workflow automation'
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
        const card = btn.closest('.project, .side-item');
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
     Cache limiter — registers sw.js: same-origin shell and assets are
     cached and served cache-first for up to 48 hours, then refreshed
     from the network (the policy + versioned precache live in sw.js)
     ------------------------------------------------------------ */
  function initCache() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    const inProjects = /\/projects\//.test(location.pathname);
    const swUrl = inProjects ? '../sw.js' : 'sw.js';
    const register = () => {
      navigator.serviceWorker.register(swUrl, { updateViaCache: 'none' })
        .then(reg => { if (reg && reg.update) reg.update().catch(() => {}); })
        .catch(() => { /* offline or blocked: normal HTTP caching still applies */ });
    };
    if (document.readyState === 'complete') register();
    else addEventListener('load', register, { once: true, passive: true });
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
  initCache();
  wake(); // pick up initial scrollDirty (progress hairline + ghost numbers)
})();
