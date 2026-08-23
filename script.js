// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Signature spice-trail: draw once it scrolls into view
const trail = document.getElementById('spiceTrail');
if (trail) {
  const trailObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        trail.classList.add('drawn');
        trailObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  trailObserver.observe(trail);
}

// Generic scroll-reveal for section headings and cards
const revealTargets = document.querySelectorAll(
  '.story-text, .story-visual, .menu-card, .exp-block, .voice-card, .reserve-text, .reserve-form'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

// Reservation form — front-end only placeholder.
// No backend is wired up yet; this simply confirms the request was captured.
const form = document.getElementById('reserveForm');
const formNote = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  formNote.textContent = `Thanks${name ? ', ' + name : ''} — we'll call to confirm your table shortly.`;
  form.reset();
});
