/**
 * Batter by Bella – Interactive behaviour
 * Smooth scroll, header, mobile menu, scroll animations
 */

(function () {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  const orderForm = document.getElementById('order-form');
  const productCards = document.querySelectorAll('[data-aos]');

  // ----- Header scroll state -----
  const scrollThreshold = 80;

  function updateHeader() {
    if (!header) return;
    const y = window.scrollY;
    if (y > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', function () {
    requestAnimationFrame(updateHeader);
  }, { passive: true });
  updateHeader();

  // ----- Mobile menu -----
  function openMenu() {
    if (!navToggle || !navList) return;
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    navList.classList.add('mobile-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!navToggle || !navList) return;
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Toggle menu');
    navList.classList.remove('mobile-open');
    document.body.style.overflow = '';
  }

  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      if (navList.classList.contains('mobile-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navList && navList.classList.contains('mobile-open')) {
      closeMenu();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ----- Scroll-triggered animations (AOS-style) -----
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  if (productCards.length) {
    productCards.forEach(function (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.transition = 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
      observer.observe(card);
    });
  }

  const style = document.createElement('style');
  style.textContent = '.aos-visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // ----- Order form -----
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = orderForm.querySelector('input[type="email"]');
      const details = orderForm.querySelector('input[type="text"]');
      const btn = orderForm.querySelector('button[type="submit"]');
      const originalText = btn ? btn.textContent : '';

      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending…';
      }

      setTimeout(function () {
        if (btn) {
          btn.textContent = 'Request sent';
          btn.style.background = 'var(--color-gold, #B8860B)';
        }
        if (email) email.value = '';
        if (details) details.value = '';
        setTimeout(function () {
          if (btn) {
            btn.disabled = false;
            btn.textContent = originalText;
            btn.style.background = '';
          }
        }, 3000);
      }, 800);
    });
  }

  // ----- Optional: parallax on hero (subtle) -----
  const hero = document.getElementById('hero');
  if (hero) {
    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      const heroContent = hero.querySelector('.hero-content');
      if (heroContent && y < window.innerHeight) {
        heroContent.style.transform = 'translateY(' + y * 0.2 + 'px)';
        heroContent.style.opacity = 1 - (y / window.innerHeight) * 0.3;
      }
    }, { passive: true });
  }
})();
