/* ============================================
   MAISON VÉRITÉ — JavaScript
   ============================================ */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

// ---- Hero entrance animation ----
const heroImg   = document.getElementById('hero-img');
const heroContent = document.getElementById('hero-content');

function initHero() {
  // trigger the CSS scale-down transition
  heroImg.classList.add('loaded');
  // fade in content after a brief moment
  setTimeout(() => {
    heroContent.classList.add('visible');
  }, 400);
}

if (heroImg.complete) {
  initHero();
} else {
  heroImg.addEventListener('load', initHero);
  // fallback in case image fails
  heroImg.addEventListener('error', initHero);
  // also trigger after a timeout so it never stays hidden
  setTimeout(initHero, 1200);
}

// ---- Hamburger menu ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // animate hamburger spans
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(6px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ---- Scroll reveal with IntersectionObserver ----
const revealEls = document.querySelectorAll(
  '.intro, .collections__header, .card, .atelier__content, .atelier__image-side, .journal-card, .newsletter__inner, .footer__top'
);

revealEls.forEach(el => el.classList.add('reveal'));

// stagger cards
document.querySelectorAll('.card').forEach((card, i) => {
  card.classList.add(`reveal--delay-${(i % 3) + 1}`);
});
document.querySelectorAll('.journal-card').forEach((card, i) => {
  card.classList.add(`reveal--delay-${i + 1}`);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ---- Subtle parallax on hero image ----
const heroBg = document.querySelector('.hero__bg');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    // move bg slightly slower than scroll for parallax
    if (heroBg) {
      heroBg.style.transform = `translateY(${scrolled * 0.25}px)`;
    }
  }
}, { passive: true });

// ---- Newsletter form ----
function handleSubscribe(event) {
  event.preventDefault();
  const input = document.getElementById('email-input');
  const btn   = event.target.querySelector('.newsletter__btn');

  btn.textContent = 'Subscribed ✓';
  btn.style.background = '#4a7c59';
  btn.style.borderColor = '#4a7c59';
  btn.style.color = '#fff';
  input.value = '';
  input.disabled = true;
  input.style.opacity = '0.5';

  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
    btn.style.borderColor = '';
    btn.style.color = '';
    input.disabled = false;
    input.style.opacity = '';
  }, 3500);
}

// ---- Cursor glow effect (desktop only) ----
if (window.matchMedia('(hover: hover)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    background: radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}
