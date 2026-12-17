(() => {
  const button = document.querySelector('.menu-button');
  const links = document.querySelector('#nav-links');
  const close = () => {
    links.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  };
  button.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      close();
      button.focus();
    }
  });
  window.matchMedia('(min-width: 681px)').addEventListener('change', e => { if (e.matches) close(); });

  const header = document.querySelector('.header');
  const dismissOutside = event => {
    if (!header.contains(event.target)) close();
  };
  document.addEventListener('click', dismissOutside);
  document.addEventListener('focusin', dismissOutside);
  header.querySelector('.wordmark').addEventListener('click', close);

  const nav = [...links.querySelectorAll('a')];
  const sections = nav.map(link => document.querySelector(link.hash));
  let current;
  function updateSection() {
    const marker = header.offsetHeight + 40;
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);
    const active = bottom ? nav.at(-1) : nav[index];
    if (current === active) return;
    current = active;
    nav.forEach(link => {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  updateSection();
})();
