/* ============================================================
   SHARAD INVESTMENT ADVISORY — Main JavaScript
   All interactivity: dark mode, mobile menu, scroll animations,
   animated counters, testimonial carousel, form validation,
   back-to-top, cookie consent, smooth navigation, and
   premium micro-animations.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Dark Mode Toggle ──────────────────────────────────────
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const iconSun = themeToggle?.querySelector('.icon-sun');
  const iconMoon = themeToggle?.querySelector('.icon-moon');

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === 'dark' ? 'none' : 'block';
      iconMoon.style.display = theme === 'dark' ? 'block' : 'none';
    }
  }

  // Initialize theme from localStorage or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  }

  themeToggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ── Sticky Navbar ─────────────────────────────────────────
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 80) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ── Mobile Menu ───────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  function toggleMobileMenu(open) {
    hamburger?.classList.toggle('active', open);
    mobileNav?.classList.toggle('active', open);
    mobileOverlay?.classList.toggle('active', open);
    hamburger?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger?.addEventListener('click', () => {
    const isOpen = mobileNav?.classList.contains('active');
    toggleMobileMenu(!isOpen);
  });

  mobileOverlay?.addEventListener('click', () => toggleMobileMenu(false));

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // ── Smooth Scroll for Nav Links ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });

        // Update active nav link
        document.querySelectorAll('.navbar__link').forEach(l => l.classList.remove('active'));
        const navLink = document.querySelector(`.navbar__link[href="${targetId}"]`);
        navLink?.classList.add('active');
      }
    });
  });

  // ── Active Nav Link on Scroll ─────────────────────────────
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.navbar__link').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.navbar__link[href="#${id}"]`);
        activeLink?.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ── Scroll Progress Indicator ─────────────────────────────
  const scrollProgress = document.getElementById('scroll-progress');

  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
    scrollProgress.style.width = '100%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  // ── Hero Particles ────────────────────────────────────────
  if (!prefersReducedMotion) {
    const particlesContainer = document.getElementById('hero-particles');

    if (particlesContainer) {
      const particleCount = 18;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero__particle');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.bottom = `${Math.random() * 30}%`;
        particle.style.animationDuration = `${6 + Math.random() * 10}s`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        particle.style.opacity = `${0.15 + Math.random() * 0.25}`;
        particlesContainer.appendChild(particle);
      }
    }
  }

  // ── Hero Parallax Mouse Follow ────────────────────────────
  if (!prefersReducedMotion) {
    const heroContent = document.querySelector('.hero__content');
    const hero = document.querySelector('.hero');

    hero?.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (heroContent) {
        heroContent.style.transform = `translate(${x * 8}px, ${y * 6}px)`;
        heroContent.style.transition = 'transform 0.3s ease-out';
      }

      // Move floaters in opposite direction for depth
      document.querySelectorAll('.hero__floater').forEach((floater, i) => {
        const speed = 1.5 + i * 0.6;
        floater.style.transform = `translate(${-x * speed * 8}px, ${-y * speed * 6}px)`;
        floater.style.transition = 'transform 0.4s ease-out';
      });
    });

    hero?.addEventListener('mouseleave', () => {
      if (heroContent) {
        heroContent.style.transform = 'translate(0, 0)';
      }
      document.querySelectorAll('.hero__floater').forEach(floater => {
        floater.style.transform = 'translate(0, 0)';
      });
    });
  }

  // ── Magnetic Button Hover ─────────────────────────────────
  if (!prefersReducedMotion) {
    document.querySelectorAll('.btn--primary, .btn--outline').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        btn.style.transition = 'transform 0.2s ease-out';
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
    });
  }

  // ── Scroll Animations (IntersectionObserver) ──────────────
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    animatedElements.forEach(el => observer.observe(el));
  }

  // ── Service Card 3D Tilt ──────────────────────────────────
  if (!prefersReducedMotion) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-8px) perspective(600px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
        card.style.transition = 'transform 0.15s ease-out';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, border-color 0.25s ease';
      });
    });
  }

  // ── Animated Counters ─────────────────────────────────────
  const statNumbers = document.querySelectorAll('.stat-card__number[data-target]');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    statNumbers.forEach(counter => {
      const target = parseInt(counter.dataset.target, 10);
      const prefix = counter.dataset.prefix || '';
      const suffix = counter.dataset.suffix || '';
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        counter.textContent = prefix + current + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    const statsSection = document.getElementById('stats');
    if (statsSection) {
      statsObserver.observe(statsSection);
    }
  }

  // ── Testimonial Carousel ──────────────────────────────────
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotsContainer = document.getElementById('testimonial-dots');
  const dots = dotsContainer?.querySelectorAll('.testimonials__dot');
  let currentSlide = 0;
  let totalSlides = 0;
  let autoPlayInterval;

  if (track) {
    totalSlides = track.children.length;
  }

  function goToSlide(index) {
    if (!track || totalSlides === 0) return;
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots?.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  nextBtn?.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  dots?.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index, 10));
      resetAutoPlay();
    });
  });

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  if (totalSlides > 0) {
    startAutoPlay();
  }

  // Pause on hover
  const carousel = document.getElementById('testimonial-carousel');
  carousel?.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
  carousel?.addEventListener('mouseleave', startAutoPlay);

  // ── Contact Form Validation ───────────────────────────────
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // Hide form, show success
    contactForm.style.display = 'none';
    formSuccess?.classList.add('visible');

    // Reset after 5 seconds
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.display = '';
      formSuccess?.classList.remove('visible');
    }, 5000);
  });

  // ── Newsletter Form ───────────────────────────────────────
  const newsletterForm = document.getElementById('newsletter-form');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const input = newsletterForm.querySelector('input');
    const button = newsletterForm.querySelector('button');

    if (input && button) {
      const originalText = button.textContent;
      button.textContent = '✓ Subscribed!';
      button.disabled = true;
      input.value = '';

      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 3000);
    }
  });

  // ── Back to Top Button ────────────────────────────────────
  const backToTop = document.getElementById('back-to-top');

  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop?.classList.add('visible');
    } else {
      backToTop?.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Cookie Consent ────────────────────────────────────────
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieDecline = document.getElementById('cookie-decline');

  if (!localStorage.getItem('cookie-consent')) {
    setTimeout(() => {
      cookieBanner?.classList.add('visible');
    }, 2000);
  }

  function handleCookieConsent(accepted) {
    localStorage.setItem('cookie-consent', accepted ? 'accepted' : 'declined');
    cookieBanner?.classList.remove('visible');
  }

  cookieAccept?.addEventListener('click', () => handleCookieConsent(true));
  cookieDecline?.addEventListener('click', () => handleCookieConsent(false));

  // ── Keyboard Accessibility for FAQ ────────────────────────
  document.querySelectorAll('.faq__question').forEach(q => {
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        q.click();
      }
    });
  });

  // ── Escape Key Closes Mobile Menu ─────────────────────────
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav?.classList.contains('active')) {
      toggleMobileMenu(false);
    }
  });

  // ── Rotating Headline Text Switcher ───────────────────────
  const rotatingTexts = document.querySelectorAll('.hero__animated-text');
  if (rotatingTexts.length > 1 && !prefersReducedMotion) {
    let currentIndex = 0;
    setInterval(() => {
      const currentEl = rotatingTexts[currentIndex];
      currentEl.classList.remove('active');
      currentEl.classList.add('exit');

      currentIndex = (currentIndex + 1) % rotatingTexts.length;
      const nextEl = rotatingTexts[currentIndex];

      setTimeout(() => {
        currentEl.classList.remove('exit');
      }, 600);

      nextEl.classList.add('active');
    }, 3000);
  }
});
