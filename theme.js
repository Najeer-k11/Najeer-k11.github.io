// Light/dark toggle. The choice is saved; without one, the site follows the system.
(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  const system = matchMedia('(prefers-color-scheme: dark)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const background = { light: '#f5f3ee', dark: '#141413' };
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];

  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');

  function sync() {
    const theme = current();
    button.dataset.mode = theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    // Browser UI colour: the chosen theme, or each meta's own media query when following the system.
    for (const meta of metas) {
      const own = (meta.media || '').includes('dark') ? 'dark' : 'light';
      meta.content = background[root.dataset.theme || own];
    }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('sp-theme', theme); } catch (e) {}
    sync();
  }

  button.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    const box = button.getBoundingClientRect();
    const origin = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    if (window.softpixelFx && document.startViewTransition && !reduceMotion.matches) {
      window.softpixelFx.start(() => apply(next), origin);
      return;
    }
    // No view transitions: a short colour fade instead (none with reduced motion).
    if (!reduceMotion.matches) {
      root.classList.add('theme-fade');
      setTimeout(() => root.classList.remove('theme-fade'), 400);
    }
    apply(next);
  });

  system.addEventListener('change', () => { if (!root.dataset.theme) sync(); });
  sync();
  button.hidden = false;
})();
