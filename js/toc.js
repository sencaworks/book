const toc = document.querySelector('[data-toc]');
if (toc) {
  const desktop = matchMedia('(min-width: 1100px)');
  function openDesktopToc() {
    if (desktop.matches) toc.open = true;
  }
  desktop.addEventListener('change', openDesktopToc);
  openDesktopToc();
  toc.querySelector('summary').addEventListener('click', (event) => {
    if (desktop.matches) event.preventDefault();
  });

  const sections = Array.from(toc.querySelectorAll('a'), (link) => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
  })).filter(({ heading }) => heading);
  let pending = false;
  function updateToc() {
    const threshold = desktop.matches ? innerHeight * 0.4 : 134;
    let active = sections[0];
    for (const section of sections) {
      if (section.heading.getBoundingClientRect().top <= threshold) active = section;
    }
    for (const section of sections) {
      if (section === active) section.link.setAttribute('aria-current', 'location');
      else section.link.removeAttribute('aria-current');
    }
    pending = false;
  }
  function scheduleUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateToc);
  }
  addEventListener('scroll', scheduleUpdate, { passive: true });
  addEventListener('resize', scheduleUpdate);
  updateToc();
}
