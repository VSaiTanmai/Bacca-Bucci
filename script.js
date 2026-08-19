const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const filmStage = document.querySelector('[data-film-stage]');
const filmTrigger = document.querySelector('[data-film-trigger]');
const menuButton = document.querySelector('[data-menu-button]');
const header = document.querySelector('.site-header');
const miniFilmTrigger = document.querySelector('[data-mini-film]');
const miniPlayer = document.querySelector('[data-mini-player]');
const playerLabel = document.querySelector('[data-player-label]');

if (filmStage && filmTrigger) {
  filmTrigger.addEventListener('click', () => {
    const active = filmStage.classList.toggle('is-playing');
    filmTrigger.setAttribute('aria-pressed', String(active));
    filmTrigger.innerHTML = active
      ? '<span class="button__dot"></span> Brand film running'
      : '<span class="button__dot"></span> Brand film paused';
  });
}

if (menuButton && header) {
  menuButton.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  header.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('menu-open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

if (miniFilmTrigger && miniPlayer && playerLabel) {
  miniFilmTrigger.addEventListener('click', () => {
    const playing = miniPlayer.classList.toggle('is-playing');
    playerLabel.textContent = playing ? 'COMMERCIAL PLAYING / LINK SLOT' : 'YOUR YOUTUBE VIDEO GOES HERE';
    miniFilmTrigger.innerHTML = playing
      ? '<span class="button__play">Ⅱ</span> Pause mini commercial'
      : '<span class="button__play">▶</span> Play mini commercial';
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});

const revealItems = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      instance.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
}

document.querySelector('[data-year]')?.replaceChildren(String(new Date().getFullYear()));
