/**
 * JAMMU & KASHMIR - SCROLL ANIMATION & INTERACTIVE 3D TILT ENGINE
 * Features PC Mouse 3D Parallax, Mobile Touch Tilt, and Multi-page Nav Highlighting
 */

(function () {
  'use strict';

  function initScrollEffects() {
    setupIntersectionObserver();
    setup3DTiltCards();
    setupNavbarScroll();
    setupActiveNavHighlight();
    setupGSAPAnimations();
    setupStatCounters();
  }

  // 1. Smooth Reveal Observer for Elements
  function setupIntersectionObserver() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right');
    revealElements.forEach(el => observer.observe(el));
  }

  // 2. Interactive 3D Card Tilt Engine (Mouse + Touch Gestures)
  function setup3DTiltCards() {
    const cards = document.querySelectorAll('.place-card, .heritage-card, .season-tab, .planner-card');

    cards.forEach(card => {
      // Desktop Mouse 3D Tilt
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -12; // Max 12 deg
        const rotateY = ((x - centerX) / centerX) * 12;  // Max 12 deg

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)`;
      });

      // Mobile Touch Tilt Response
      card.addEventListener('touchstart', () => {
        card.style.transform = `perspective(1000px) rotateX(4deg) translateY(-6px) scale(1.02)`;
      }, { passive: true });

      card.addEventListener('touchend', () => {
        setTimeout(() => {
          card.style.transform = `perspective(1000px) rotateX(0deg) translateY(0px) scale(1)`;
        }, 200);
      }, { passive: true });
    });
  }

  // Export 3D tilt initializer so dynamically rendered elements can bind it
  window.setup3DTiltCards = setup3DTiltCards;

  // 3. Dynamic Navbar Shrink on Scroll
  function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // 4. Multi-Page URL Active Nav Highlight
  function setupActiveNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-link');
    const path = window.location.pathname;
    const currentPage = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.remove('active');

      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      } else if (currentPage === 'index.html' && (href === '#home' || href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  // 5. GSAP & ScrollTrigger Animations (If library loaded)
  function setupGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Hero animations if on Home page
    if (document.querySelector('.hero-title')) {
      gsap.from('.hero-badge', {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.hero-title', {
        opacity: 0,
        y: 40,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out'
      });

      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out'
      });

      gsap.from('.hero-cta-group', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 0.6,
        ease: 'back.out(1.7)'
      });
    }

    // Parallax background glow movement
    if (document.querySelector('.bg-glow-1')) {
      gsap.to('.bg-glow-1', {
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1
        },
        y: 350
      });
    }

    if (document.querySelector('.bg-glow-2')) {
      gsap.to('.bg-glow-2', {
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5
        },
        y: -400
      });
    }
  }

  // 6. Stat Counter Number Animation
  function setupStatCounters() {
    const stats = document.querySelectorAll('.stat-value');
    let animated = false;

    const statsWrapper = document.querySelector('.hero-stats-wrapper');
    if (!statsWrapper) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target') || '0', 10);
            const suffix = stat.getAttribute('data-suffix') || '';
            let current = 0;
            const step = Math.max(1, Math.floor(target / 40));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              stat.textContent = current + suffix;
            }, 30);
          });
        }
      });
    }, { threshold: 0.4 });

    observer.observe(statsWrapper);
  }

  // Initialize script
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollEffects);
  } else {
    initScrollEffects();
  }
})();
