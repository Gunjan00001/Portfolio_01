/* ============================================================
   Gunjan — portfolio interactions
   One rAF scheduler (`wake()` + `tasks[]`), CSS transform hero bot,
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
     Hero robot — floating bot over the cupola backdrop.
     Pointer tilt and hero name parallax are smoothed in the shared
     rAF loop; a tap triggers a CSS hop. No per-frame layout reads.
     ------------------------------------------------------------ */
  function initHeroBot() {
    const bot = $('#heroBot');
    if (!hero || !bot) return;
    const hud = $('#heroHud');
    const heroNameEl = $('.hero-name', hero);
    const s = { nx: 0, ny: 0, rx: 0, ry: 0, tx: 0, ty: 0, hx: 0, hy: 0, moving: false };
    let visible = true;
    let lastHud = '';
    let happyTimer = 0;

    const sgnDeg = n => {
      const v = Math.round(n);
      return (v < 0 ? '−' : '+') + (Math.abs(v) < 10 ? '0' : '') + Math.abs(v) + '°';
    };
    const writeHud = () => {
      if (!hud) return;
      const text = 'OPTICS · TILT X ' + sgnDeg(s.rx) + ' · Y ' + sgnDeg(s.ry);
      if (text !== lastHud) { lastHud = text; hud.textContent = text; }
    };
    if (reduce) { writeHud(); return; }

    const setTarget = e => {
      if (!visible) return;
      const r = hero.getBoundingClientRect();
      s.nx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
      s.ny = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
      s.moving = true;
      wake();
    };
    const clearTarget = () => {
      if (!visible) return;
      s.nx = 0; s.ny = 0; s.moving = true; wake();
    };

    addEventListener('pointermove', setTarget, passive);
    document.documentElement.addEventListener('pointerleave', clearTarget, passive);

    // Tap (short press without movement, outside links and buttons) makes the robot hop.
    const press = { id: -1, x: 0, y: 0, moved: 0, on: false };
    const onDown = e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('a, button')) return;
      press.on = true; press.id = e.pointerId; press.x = e.clientX; press.y = e.clientY; press.moved = 0;
      setTarget(e);
    };
    const onPressMove = e => {
      if (!press.on || e.pointerId !== press.id) return;
      press.moved += Math.abs(e.clientX - press.x) + Math.abs(e.clientY - press.y);
      press.x = e.clientX; press.y = e.clientY;
    };
    const onUp = e => {
      if (!press.on || e.pointerId !== press.id) return;
      press.on = false;
      if (press.moved < 6) {
        hero.classList.remove('is-happy');
        void bot.offsetWidth;
        hero.classList.add('is-happy');
        clearTimeout(happyTimer);
        happyTimer = setTimeout(() => hero.classList.remove('is-happy'), 900);
      }
      if (e.pointerType && e.pointerType !== 'mouse') clearTarget();
    };
    const onCancel = e => {
      if (!press.on || e.pointerId !== press.id) return;
      press.on = false;
      if (e.pointerType && e.pointerType !== 'mouse') clearTarget();
    };
    hero.addEventListener('pointerdown', onDown, passive);
    addEventListener('pointermove', onPressMove, passive);
    addEventListener('pointerup', onUp, passive);
    addEventListener('pointercancel', onCancel, passive);

    // Pause the idle float when the hero scrolls out of view.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        bot.classList.toggle('is-paused', !visible);
      }, { threshold: 0 }).observe(hero);
    }

    tasks.push(dt => {
      if (!s.moving) return false;
      const ease = 1 - Math.exp(-dt * 8);
      const trx = s.ny * 6;
      const tryy = -s.nx * 11;
      const ttx = s.nx * 12;
      const tty = s.ny * 9;
      const thx = -s.nx * 14;
      const thy = -s.ny * 8;
      s.rx += (trx - s.rx) * ease;
      s.ry += (tryy - s.ry) * ease;
      s.tx += (ttx - s.tx) * ease;
      s.ty += (tty - s.ty) * ease;
      s.hx += (thx - s.hx) * ease;
      s.hy += (thy - s.hy) * ease;
      const settled = Math.abs(trx - s.rx) < 0.05 && Math.abs(tryy - s.ry) < 0.05 &&
        Math.abs(ttx - s.tx) < 0.08 && Math.abs(tty - s.ty) < 0.08 &&
        Math.abs(thx - s.hx) < 0.08 && Math.abs(thy - s.hy) < 0.08;
      if (settled) {
        s.rx = trx; s.ry = tryy; s.tx = ttx; s.ty = tty; s.hx = thx; s.hy = thy; s.moving = false;
      }
      bot.style.setProperty('--rx', s.rx.toFixed(2) + 'deg');
      bot.style.setProperty('--ry', s.ry.toFixed(2) + 'deg');
      bot.style.setProperty('--tx', s.tx.toFixed(2) + 'px');
      bot.style.setProperty('--ty', s.ty.toFixed(2) + 'px');
      if (heroNameEl) {
        heroNameEl.style.setProperty('--hx', s.hx.toFixed(2) + 'px');
        heroNameEl.style.setProperty('--hy', s.hy.toFixed(2) + 'px');
      }
      writeHud();
      return s.moving;
    });
    writeHud();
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
  initHeroBot();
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
