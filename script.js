(() => {
  const body = document.body;
  const choices = [...document.querySelectorAll('[data-theme-choice]')];
  const themeNames = ['standard', 'winterfest', 'summer', 'halloween', 'spring'];

  function setTheme(theme) {
    if (!themeNames.includes(theme)) theme = 'standard';
    body.dataset.theme = theme;
    choices.forEach((choice) => {
      choice.setAttribute('aria-pressed', String(choice.dataset.themeChoice === theme));
    });
    try { localStorage.setItem('spontan-games-theme', theme); } catch (_) { /* Storage may be disabled. */ }
  }

  let savedTheme = 'standard';
  try { savedTheme = localStorage.getItem('spontan-games-theme') || 'standard'; } catch (_) { /* Use default theme. */ }
  setTheme(savedTheme);
  choices.forEach((choice) => choice.addEventListener('click', () => setTheme(choice.dataset.themeChoice)));

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Otwórz menu' : 'Zamknij menu');
    nav.classList.toggle('open', !expanded);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Otwórz menu');
  }));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
