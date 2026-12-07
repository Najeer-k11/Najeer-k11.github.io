// Page and theme transitions, in the spirit of awww (swww) wallpaper transitions.
// Each one reveals the new view (::view-transition-new(root)) with an animated clip.
// Theme toggles call softpixelFx.start(); same-site page navigations use 'pagereveal'.
// Loaded as a classic script in <head> so 'pagereveal' is registered before first render.
(() => {
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const f = (n) => Math.round(n * 10) / 10;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const steps = (n, frame) => Array.from({ length: n }, (_, i) => frame(i / (n - 1)));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const farthest = (x, y, W, H) => Math.hypot(Math.max(x, W - x), Math.max(y, H - y));

  // Rounded rectangle as path data. Always the same commands, so frames interpolate.
  function roundRect(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}` +
      `V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}` +
      `H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}` +
      `V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`;
  }

  const effects = {
    // A circle grows from the click.
    grow({ x, y, W, H }) {
      const R = farthest(x, y, W, H);
      const at = `at ${f(x)}px ${f(y)}px`;
      return {
        keyframes: { clipPath: [`circle(0px ${at})`, `circle(${f(R)}px ${at})`] },
        duration: 700,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      };
    },

    // The new view closes in from the edges toward the click.
    outer({ x, y, W, H }) {
      const ring = (r) =>
        `path(evenodd, "M0 0H${W}V${H}H0Z M${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 1 0 ${f(x + r)} ${f(y)}A${f(r)} ${f(r)} 0 1 0 ${f(x - r)} ${f(y)}Z")`;
      return {
        keyframes: { clipPath: [ring(farthest(x, y, W, H) + 2), ring(0)] },
        duration: 750,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      };
    },

    // A straight edge sweeps across at a random angle.
    wipe({ W, H }) {
      const a = Math.random() * Math.PI * 2;
      const nx = Math.cos(a), ny = Math.sin(a);
      const R = Math.hypot(W, H) / 2, L = 2 * R, cx = W / 2, cy = H / 2;
      const band = (d) => `polygon(${[[d, L], [d, -L], [d - 2 * L, -L], [d - 2 * L, L]]
        .map(([u, v]) => `${f(cx + nx * u - ny * v)}px ${f(cy + ny * u + nx * v)}px`)
        .join(', ')})`;
      return {
        keyframes: { clipPath: [band(-R), band(R)] },
        duration: 800,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
      };
    },

    // A wavy edge rolls across from a random side.
    wave({ W, H }) {
      const dir = pick(['right', 'left', 'down', 'up']);
      const horizontal = dir === 'right' || dir === 'left';
      const along = horizontal ? W : H, across = horizontal ? H : W;
      const map = (u, v) =>
        dir === 'right' ? [u, v] : dir === 'left' ? [W - u, v] : dir === 'down' ? [v, u] : [v, H - u];
      const amp = Math.min(W, H) * 0.035 + 10, wavelength = across / 2.2, N = 36;
      const frame = (t) => {
        const edge = -amp + (along + 2 * amp) * easeInOut(t), phase = t * Math.PI * 4;
        const pts = [map(-3 * amp, 0)];
        for (let i = 0; i <= N; i++) {
          const v = (across * i) / N;
          pts.push(map(edge + amp * Math.sin((2 * Math.PI * v) / wavelength + phase), v));
        }
        pts.push(map(-3 * amp, across));
        return `polygon(${pts.map(([px, py]) => `${f(px)}px ${f(py)}px`).join(', ')})`;
      };
      return { keyframes: { clipPath: steps(16, frame) }, duration: 900, easing: 'linear' };
    },

    // Plain crossfade.
    fade() {
      return { keyframes: { opacity: [0, 1] }, duration: 600, easing: 'ease' };
    },

    // A soft pixel grows from the click and sharpens into the full screen.
    bloom({ x, y, W, H }) {
      const A = Math.max(x, W - x, y, H - y) + 2;
      const frame = (t) => {
        const p = easeInOut(t), a = A * p;
        return `path("${roundRect(x - a, y - a, 2 * a, 2 * a, a * (1 - p * p))}")`;
      };
      return { keyframes: { clipPath: steps(12, frame) }, duration: 800, easing: 'linear' };
    },

    // A grid of soft pixels pops in, rippling out from the click; each one sharpens as it lands.
    pixels({ x, y, W, H }) {
      const cell = Math.max(52, Math.ceil(Math.max(W, H) / 18));
      const cells = [];
      let far = 1;
      for (let r = 0; r * cell < H; r++) {
        for (let c = 0; c * cell < W; c++) {
          const d = Math.hypot(c * cell + cell / 2 - x, r * cell + cell / 2 - y);
          far = Math.max(far, d);
          cells.push([c * cell, r * cell, d]);
        }
      }
      const frame = (t) => 'path("' + cells.map(([cx, cy, d]) => {
        const p = easeOut(clamp((t - (d / far) * 0.6) / 0.4));
        const s = (cell + 1) * p, inset = (cell - s) / 2;
        return roundRect(cx + inset, cy + inset, s, s, (s / 2) * (1 - p));
      }).join('') + '")';
      return { keyframes: { clipPath: steps(14, frame) }, duration: 1000, easing: 'linear' };
    },

    // Horizontal or vertical slats open one after another.
    blinds({ W, H }) {
      const vertical = Math.random() < 0.5, n = 8, stagger = 0.06;
      const span = (vertical ? W : H) / n, cross = vertical ? H : W;
      const frame = (t) => 'path("' + Array.from({ length: n }, (_, i) => {
        const p = easeInOut(clamp((t - i * stagger) / (1 - (n - 1) * stagger)));
        const s = (span + 1) * p, start = i * span;
        return vertical ? roundRect(start, 0, s, cross, 0) : roundRect(0, start, cross, s, 0);
      }).join('') + '")';
      return { keyframes: { clipPath: steps(12, frame) }, duration: 850, easing: 'linear' };
    },
  };

  const names = Object.keys(effects);

  // Random, but never the same one twice in a row.
  function choose() {
    let last = null;
    try { last = sessionStorage.getItem('sp-fx-last'); } catch (e) {}
    const name = pick(names.filter((n) => n !== last));
    try { sessionStorage.setItem('sp-fx-last', name); } catch (e) {}
    return name;
  }

  function animate(name, origin) {
    const W = innerWidth, H = innerHeight;
    const { x, y } = origin || { x: W / 2, y: H / 2 };
    const fx = (effects[name] || effects.grow)({ x, y, W, H });
    root.animate(fx.keyframes, {
      duration: fx.duration,
      easing: fx.easing,
      pseudoElement: '::view-transition-new(root)',
    });
  }

  // Run a same-page change (like a theme switch) through a random transition.
  function start(update, origin, name) {
    if (!document.startViewTransition || reduceMotion.matches) {
      update();
      return null;
    }
    const chosen = name || choose();
    const transition = document.startViewTransition(update);
    transition.ready.then(() => animate(chosen, origin)).catch(() => {});
    return transition;
  }

  // Page navigations: remember where the link was clicked...
  addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    let x = e.clientX, y = e.clientY;
    if (!e.detail) {
      const box = link.getBoundingClientRect();
      x = box.left + box.width / 2;
      y = box.top + box.height / 2;
    }
    try { sessionStorage.setItem('sp-origin', JSON.stringify({ x: x / innerWidth, y: y / innerHeight })); } catch (e2) {}
  }, true);

  // ...and reveal the next page from there.
  addEventListener('pagereveal', (e) => {
    if (!e.viewTransition) return;
    root.classList.remove('intro'); // no logo intro on top of a page transition
    let origin = null;
    try {
      const saved = JSON.parse(sessionStorage.getItem('sp-origin') || 'null');
      sessionStorage.removeItem('sp-origin');
      if (saved) origin = { x: saved.x * innerWidth, y: saved.y * innerHeight };
    } catch (e2) {}
    e.viewTransition.ready.then(() => animate(choose(), origin)).catch(() => {});
  });

  window.softpixelFx = { names, start, animate };
})();
