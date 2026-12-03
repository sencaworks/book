/* Theme preference and dismissal for the native mobile menu. */
(function () {
  const root = document.documentElement;
  const toggles = document.querySelectorAll('[data-theme-toggle]');
  function dark() {
    const theme = root.getAttribute('data-theme');
    return theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function updateToggles() {
    for (const toggle of toggles) toggle.setAttribute('aria-pressed', String(dark()));
  }
  for (const toggle of toggles) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const next = dark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch {}
      updateToggles();
    });
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateToggles);
  updateToggles();

  for (const menu of document.querySelectorAll('[data-mobile-menu]')) {
    menu.querySelector('.mobile-panel').addEventListener('click', (event) => {
      if (event.target.closest('a[href]')) menu.open = false;
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }
})();
