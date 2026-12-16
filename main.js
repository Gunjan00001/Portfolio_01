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
  const VERT = `
    attribute vec2 a;
    void main() { gl_Position = vec4(a, 0.0, 1.0); }
  `;

  const FRAG = `
    precision highp float;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    uniform float u_time;

    float trace(float x, float t, float phase, float amp, float freq) {
      float y = 0.0;
      y += sin(x * freq + t * 1.10 + phase) * amp;
      y += sin(x * freq * 2.17 - t * 0.72 + phase * 1.7) * amp * 0.32;
      y += sin(x * freq * 0.47 + t * 0.36 + phase * 0.4) * amp * 0.68;
      return y;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
      vec2 m  = (u_mouse - 0.5 * u_res) / u_res.y;
      float dx = uv.x - m.x;
      float bend = exp(-dx * dx * 2.2);

      vec3 col = vec3(0.0);

      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float amp = 0.040 + fi * 0.020;
        float freq = 2.7 + fi * 1.5;
        float baseY = -0.13 + fi * 0.095;
        float x = uv.x * 1.4 + fi * 3.0;

        float y = baseY + trace(x, u_time, fi * 2.1, amp, freq);
        // the cursor pulls traces toward its height and adds local amplitude
        y = mix(y, m.y, bend * 0.55);
        y += trace(x * 1.9, u_time * 1.5, fi + 4.0, amp * 0.55, freq * 1.6) * bend * 0.85;

        float d = abs(uv.y - y);
        float core = smoothstep(0.010, 0.0, d);
        float glow = exp(-d * 34.0) * 0.34 + exp(-d * 8.0) * 0.10;

        vec3 c;
        float k;
        if (i == 0)      { c = vec3(1.00, 0.66, 0.30); k = 1.00; }
        else if (i == 1) { c = vec3(1.00, 0.45, 0.22); k = 0.34; }
        else             { c = vec3(0.50, 0.82, 0.66); k = 0.22; }

        col += c * (core * 0.95 + glow) * k;
      }

      // cursor hotspot bloom
      float md = length(uv - m);
      col += vec3(1.0, 0.68, 0.32) * exp(-md * 16.0) * 0.16;

      // slow scan sweep
      float scanY = mix(0.56, -0.56, fract(u_time * 0.045));
      float scan = exp(-abs(uv.y - scanY) * 160.0);
      col += vec3(1.0, 0.72, 0.36) * scan * 0.05;

      // fade toward the bottom edge so it meets the ticker cleanly
      col *= mix(0.35, 1.0, smoothstep(-0.5, -0.15, uv.y));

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
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uTime = gl.getUniformLocation(prog, 'u_time');

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE); // additive glow on transparent canvas
    gl.clearColor(0, 0, 0, 0);

    let dpr = 1;
    const m = { x: 0, y: 0 };   // smoothed pointer, CSS px, top-left origin
    let target = null;          // pointer position or null
    let lastT = 0;

    function resize() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      if (!target) { m.x = w * 0.68; m.y = h * 0.42; }
    }

    function draw(t) {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      const dt = lastT ? Math.min(t - lastT, 0.05) : 0.016;
      lastT = t;

      // pointer target, or a slow drifting anchor when the pointer is away
      const txp = target ? target.x : w * (0.66 + Math.sin(t * 0.27) * 0.07);
      const typ = target ? target.y : h * (0.44 + Math.sin(t * 0.21 + 1.3) * 0.06);
      const k = 1 - Math.exp(-dt * 4.5);
      m.x += (txp - m.x) * k;
      m.y += (typ - m.y) * k;

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, m.x * dpr, canvas.height - m.y * dpr); // GL y origin = bottom
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    resize();

    return {
      resize,
      draw,
      setPointer(x, y) { target = (x === null) ? null : { x, y }; }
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

    const onMove = e => {
      const r = canvas.getBoundingClientRect();
      scope.setPointer(e.clientX - r.left, e.clientY - r.top);
    };
    const onLeave = () => scope.setPointer(null);
    hero.addEventListener('pointermove', onMove, passive);
    hero.addEventListener('pointerleave', onLeave, passive);
    hero.addEventListener('pointerdown', onMove, passive);
    hero.addEventListener('pointerup', onLeave, passive);

    let resizeDirty = false;
    addEventListener('resize', () => { resizeDirty = true; wake(); }, passive);

    if (reduce) {
      // one static frame; redraw only when resized
      const drawStatic = () => { scope.resize(); scope.draw(0); };
      drawStatic();
      tasks.push(() => {
        if (!resizeDirty) return false;
        resizeDirty = false;
        drawStatic();
        return false;
      });
      return;
    }

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        wake();
      }, { threshold: 0 }).observe(hero);
    }

    tasks.push((dt, t) => {
      if (resizeDirty) { resizeDirty = false; scope.resize(); }
      if (!visible) return false;
      scope.draw(t);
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
    const sections = ['top', 'about', 'work', 'bench', 'trace', 'contact']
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
     Scroll-linked effects — grid parallax + timeline trace draw
     ------------------------------------------------------------ */
  const grid = $('.grid-bg');
  const timeline = $('.timeline');
  const traceProgress = $('#traceProgress');
  let scrollDirty = true;

  function updateScrollFx() {
    if (grid) {
      const sy = window.scrollY || document.documentElement.scrollTop || 0;
      const y = reduce ? 0 : -sy * 0.04;
      grid.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    }
    if (timeline && traceProgress) {
      const r = timeline.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      const p = reduce ? 1 : clamp((vh * 0.78 - r.top) / (r.height * 0.92), 0, 1);
      traceProgress.style.strokeDashoffset = String(1 - p);
    }
  }

  addEventListener('scroll', () => { scrollDirty = true; wake(); }, passive);

  tasks.push(() => {
    if (!scrollDirty) return false;
    scrollDirty = false;
    updateScrollFx();
    return false;
  });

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
  initScramble();
  initCursor();
  initTilt();
  initMagnet();
  initProjects();
  initCopy();
  initClock();
  initPlaceholders();
  wake(); // pick up initial scrollDirty (grid parallax + trace)
})();
