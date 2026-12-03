(() => {
  function redirectOldAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    const link = target?.closest('[data-legal-redirect]')?.querySelector('a');
    if (link) {
      const destination = new URL(link.href);
      destination.hash = target.id;
      location.replace(destination.href);
    }
  }
  redirectOldAnchor();
  window.addEventListener('hashchange', redirectOldAnchor);

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-copy]');
    if (!link || !navigator.clipboard) return;
    navigator.clipboard.writeText(link.href).then(() => {
      link.dataset.ok = '';
      window.setTimeout(() => delete link.dataset.ok, 1500);
    }).catch(() => {});
  });

  const fallback = document.querySelector('[data-legal-toc-fallback]');
  const trigger = document.querySelector('[data-legal-toc-trigger]');
  const sheet = document.querySelector('[data-legal-toc-sheet]');
  const desktop = matchMedia('(min-width: 1100px)');
  if (fallback && trigger && sheet && typeof sheet.showModal === 'function') {
    sheet.append(fallback.querySelector('[data-legal-toc-list]'));
    fallback.hidden = true;
    trigger.hidden = false;
    trigger.addEventListener('click', () => sheet.showModal());
    sheet.addEventListener('close', () => trigger.focus({ preventScroll: true }));
    sheet.addEventListener('click', (event) => {
      if (event.target === sheet || event.target.closest('a[href]')) sheet.close();
    });
    desktop.addEventListener('change', () => { if (desktop.matches && sheet.open) sheet.close(); });
  }

  const positions = document.querySelector('[data-legal-toc-position]');
  const links = [...document.querySelectorAll('[data-legal-target]')];
  const sections = [...new Set(links.map((link) => document.getElementById(link.dataset.legalTarget)).filter(Boolean))];
  sections.sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  const groups = [...document.querySelectorAll('[data-legal-group]')];
  const firstId = links.find((item) => item.dataset.legalPosition)?.dataset.legalTarget;

  let active;
  let frame;
  function updateToc() {
    frame = undefined;
    const y = desktop.matches ? 105 : 142;
    const current = sections.findLast((section) => section.getBoundingClientRect().top <= y)
      ?? document.getElementById(firstId ?? '') ?? sections[0];
    if (!current || current === active) return;
    active = current;
    for (const item of groups) {
      const inGroup = item.dataset.legalGroup === current.id;
      item.toggleAttribute('data-active', inGroup);
      item.open = inGroup;
    }
    let position = '';
    for (const link of links) {
      if (link.dataset.legalTarget === current.id) {
        link.setAttribute('aria-current', 'location');
        position ||= link.dataset.legalPosition ?? '';
        const panel = link.closest('.legal-toc-desktop .legal-toc-panel');
        if (panel && desktop.matches) {
          const offset = link.getBoundingClientRect().top - panel.getBoundingClientRect().top;
          if (offset < 0 || offset + link.offsetHeight > panel.clientHeight) panel.scrollTop += offset - panel.clientHeight / 2;
        }
      } else {
        link.removeAttribute('aria-current');
      }
    }
    if (positions) positions.textContent = position ? ` · ${position}` : '';
  }
  function scheduleUpdate() {
    if (frame === undefined) frame = requestAnimationFrame(updateToc);
  }
  if (sections.length) {
    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
  }

  const finder = document.querySelector('[data-legal-article-finder]');
  if (finder) {
    const query = finder.querySelector('[data-legal-article-query]');
    const input = query.querySelector('input');
    const results = finder.querySelector('ol');
    const empty = finder.querySelector('[data-legal-article-empty]');
    const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim();
    const entries = [...results.querySelectorAll('li')].map((item) => ({
      item,
      number: item.dataset.legalArticleNumber,
      title: normalize(item.textContent).replace(/^dieu \d+[a-z]?[.:]\s*/u, ''),
    }));
    let firstMatch;
    function filterArticles() {
      const value = normalize(input.value).replace(/\s+/gu, ' ');
      const number = /^(?:dieu )?(\d+[a-z]?)$/u.exec(value)?.[1];
      firstMatch = undefined;
      for (const entry of entries) {
        const match = !!value && (number ? entry.number === number : entry.title.includes(value));
        entry.item.hidden = !match;
        if (match) firstMatch ??= entry.item.querySelector('a');
      }
      results.hidden = !firstMatch;
      empty.hidden = !value || !!firstMatch;
    }
    filterArticles();
    query.hidden = false;
    input.addEventListener('input', filterArticles);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && firstMatch) {
        event.preventDefault();
        firstMatch.click();
      }
    });
  }

  for (const wrapper of document.querySelectorAll('[data-appendix-table]')) {
    const scroller = wrapper.querySelector('.tw');
    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      wrapper.toggleAttribute('data-wide', max > 1);
      wrapper.toggleAttribute('data-scroll-start', scroller.scrollLeft > 1);
      wrapper.toggleAttribute('data-scroll-end', scroller.scrollLeft < max - 1);
    };
    update();
    scroller.addEventListener('scroll', update, { passive: true });
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(update);
      observer.observe(scroller);
      observer.observe(scroller.firstElementChild);
    }
  }
})();
