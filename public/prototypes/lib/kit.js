/* Shared behaviour for the photographic prototypes: smooth scroll, pointer,
   offer dialog, forms and deep links. Every visual idea lives in its own site. */
(() => {
  const Q = new URLSearchParams(location.search);
  const root = document.documentElement;
  const K = (window.Kit = {
    embed: Q.has('embed'),
    at: Q.get('at'),
    reduced: matchMedia('(prefers-reduced-motion:reduce)').matches,
    fine: matchMedia('(hover:hover) and (pointer:fine)').matches,
    clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    lerp: (a, b, t) => a + (b - a) * t,
    $: (s, el = document) => el.querySelector(s),
    $$: (s, el = document) => [...el.querySelectorAll(s)],
  });
  root.classList.add('js');
  if (K.embed) root.classList.add('embed');
  if (K.reduced) root.classList.add('still');
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Smooth scroll */
  if (!K.reduced && !K.embed && K.fine) {
    const lenis = (K.lenis = new Lenis({ lerp: 0.1 }));
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  K.lock = (on) => {
    root.style.overflow = on ? 'hidden' : '';
    if (K.lenis) { if (on) K.lenis.stop(); else K.lenis.start(); }
  };
  K.go = (el, offset = 0) => {
    if (!el) return;
    /* inside an open dialog the page is locked: go once it has closed */
    const dlg = document.querySelector('dialog[open]');
    if (dlg) { dlg.addEventListener('close', () => setTimeout(() => K.go(el, offset)), { once: true }); return; }
    if (K.lenis) K.lenis.scrollTo(el, { offset, duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: K.reduced ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = a.hash === '#top' ? document.body : document.getElementById(a.hash.slice(1));
    if (!t) return;
    e.preventDefault();
    K.go(t);
    if (a.classList.contains('skip')) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
  });

  /* Pointer: smoothed pixels, normalised (-1…1) and speed */
  const P = (K.ptr = { x: innerWidth / 2, y: innerHeight / 2, sx: innerWidth / 2, sy: innerHeight / 2, nx: 0, ny: 0, v: 0, seen: false });
  addEventListener('pointermove', (e) => { P.x = e.clientX; P.y = e.clientY; P.seen = true; }, { passive: true });
  gsap.ticker.add(() => {
    const px = P.sx, py = P.sy;
    P.sx = K.lerp(P.sx, P.x, 0.14); P.sy = K.lerp(P.sy, P.y, 0.14);
    P.v = K.lerp(P.v, Math.hypot(P.sx - px, P.sy - py), 0.2);
    P.nx = (P.sx / innerWidth) * 2 - 1; P.ny = (P.sy / innerHeight) * 2 - 1;
  });

  /* A cursor that follows and announces what an element does: data-cur="text" */
  K.cursor = (el, onChange) => {
    if (!el) return;
    if (!K.fine || K.embed || K.reduced) { el.hidden = true; return; }
    const label = el.querySelector('[data-label]');
    gsap.ticker.add(() => { el.style.transform = `translate3d(${P.sx}px,${P.sy}px,0)`; });
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cur]');
      const kind = t ? 'talk' : e.target.closest('a,button,input,select,textarea,label') ? 'near' : '';
      el.dataset.on = kind;
      if (t && label) label.textContent = t.dataset.cur;
      if (onChange) onChange(kind, t);
    });
    document.addEventListener('pointerleave', () => { el.dataset.on = 'gone'; });
  };
  K.magnet = (sel = '[data-magnet]') => {
    if (!K.fine || K.reduced || K.embed) return;
    K.$$(sel).forEach((b) => {
      const x = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3' });
      const y = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.28);
        y((e.clientY - r.top - r.height / 2) * 0.34);
      });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  };

  /* Words wrapped for reveals; the sentence stays whole for screen readers */
  K.words = (el) => {
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    el.innerHTML = `<span class="sr">${text}</span>` + text.split(' ').map((w) => `<span class="w" aria-hidden="true"><i>${w}</i></span>`).join(' ');
    return K.$$('.w>i', el);
  };

  /* Offer dialog: opens once, after real interest, then folds into a small tab */
  K.offer = ({ id, dialog, tab, open, after = 0.3, ready }) => {
    const seen = () => { try { return sessionStorage.getItem(id); } catch { return null; } };
    const mark = () => { try { sessionStorage.setItem(id, '1'); } catch { /* private mode */ } };
    let shown = false;
    const show = () => {
      if (dialog.open) return;
      shown = true; mark(); dialog.classList.remove('bye'); dialog.showModal(); K.lock(true); tab.hidden = true;
      if (open) open();
    };
    const hide = () => {
      if (!dialog.open) return;
      dialog.classList.add('bye');
      setTimeout(() => dialog.close(), K.reduced ? 0 : 380);
    };
    dialog.addEventListener('close', () => { K.lock(false); tab.hidden = false; });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); hide(); });
    dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('[data-close]')) hide(); });
    tab.addEventListener('click', show);
    if (K.embed) { tab.hidden = true; return { show, hide }; }
    if (seen()) { shown = true; tab.hidden = false; }
    addEventListener('scroll', () => {
      if (shown || (ready && !ready()) || document.activeElement?.matches('input,select,textarea')) return;
      if (scrollY / (root.scrollHeight - innerHeight) > after) show();
    }, { passive: true });
    return { show, hide };
  };

  /* WebGL: compile, link, and put attribute "p" at 0. Returns null when it fails */
  K.program = (gl, vs, fs) => {
    const pr = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([kind, src]) => {
      const s = gl.createShader(kind);
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    });
    gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return null; }
    gl.useProgram(pr);
    return pr;
  };

  /* Forms: inline errors and an honest message (concept project, nothing is sent) */
  K.form = (form, done) => {
    form.noValidate = true;
    const err = (f, m) => {
      let n = f.parentElement.querySelector('.err');
      if (!n) {
        n = document.createElement('small'); n.className = 'err'; n.id = `${f.id}-e`;
        f.parentElement.append(n); f.setAttribute('aria-describedby', n.id);
      }
      n.textContent = m; f.setAttribute('aria-invalid', m ? 'true' : 'false');
    };
    const check = (f) => {
      const v = f.value.trim();
      let m = '';
      if (f.required && !v) m = f.dataset.need || 'השדה הזה חסר לנו';
      else if (f.type === 'tel' && v && !/^0\d{8,9}$/.test(v.replace(/[\s-]/g, ''))) m = 'נראה שחסרה ספרה במספר';
      err(f, m);
      return !m;
    };
    const fields = K.$$('input,select,textarea', form);
    fields.forEach((f) => f.addEventListener('blur', () => { if (f.value || f.getAttribute('aria-invalid') === 'true') check(f); }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { bad[0].focus(); return; }
      done(Object.fromEntries(new FormData(form)));
    });
  };

  /* Deep link used by the live thumbnails: ?at=<id>&p=<0–1> */
  addEventListener('load', () => {
    ScrollTrigger.refresh();
    const t = K.at && document.getElementById(K.at);
    if (!t) return;
    const go = () => {
      const extra = Math.max(0, t.offsetHeight - innerHeight) * parseFloat(Q.get('p') || 0);
      window.scrollTo(0, t.getBoundingClientRect().top + scrollY + extra);
      ScrollTrigger.update();
    };
    go(); setTimeout(go, 400);
  });
})();
