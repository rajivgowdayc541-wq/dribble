/* ===================================================
   Dribbble Landing — script.js
   =================================================== */

// ── Navbar shadow on scroll ──────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });


// ── Hamburger menu ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }
});


// ── Infinite marquee — duplicate cards ───────────────
(function setupMarquee() {
  const inner = document.getElementById('marqueeInner');
  if (!inner) return;

  // Clone all cards and append so the animation loops seamlessly
  const cards = inner.querySelectorAll('.designer-card');
  cards.forEach(card => {
    const clone = card.cloneNode(true);
    inner.appendChild(clone);
  });
})();


// ── Scroll reveal ─────────────────────────────────────
const revealSections = document.querySelectorAll('.section-reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealSections.forEach(section => revealObserver.observe(section));
} else {
  // Fallback: just show all
  revealSections.forEach(s => s.classList.add('visible'));
}


// ── Filter buttons ────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // Future: filter design-grid cards by data-filter attribute
  });
});


// ── Smooth reveal for design cards ───────────────────
(function animateGridCards() {
  const cards = document.querySelectorAll('.design-card, .cat-card');

  if (!('IntersectionObserver' in window)) return;

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 50);
        cardObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease';
    cardObserver.observe(card);
  });
})();
