/* ============================================================
   RESURGO CAPITAL — Main JavaScript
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

  // ── Hero Background Parallax Micro-Interaction ───────────
  const heroEl = document.querySelector('.hero');
  const netBgEl = document.querySelector('.hero__bg-network');

  if (heroEl && netBgEl && !prefersReducedMotion && window.innerWidth > 768) {
    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      netBgEl.style.transform = `translate3d(${x * 8}px, calc(-50% + ${y * 8}px), 0)`;
    });

    heroEl.addEventListener('mouseleave', () => {
      netBgEl.style.transform = 'translate3d(0, -50%, 0)';
    });
  }

  // ── Sticky Navbar ─────────────────────────────────────────
  const navbar = document.getElementById('navbar');

  // Unified Scroll Listener will handle this logic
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
  const navObserverOptions = { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 };
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.navbar__link').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.navbar__link[href="#${entry.target.id}"]`);
        activeLink?.classList.add('active');
      }
    });
  }, navObserverOptions);
  sections.forEach(sec => navObserver.observe(sec));

  // ── Scroll Progress Indicator ─────────────────────────────
  const scrollProgress = document.getElementById('scroll-progress');

  // ── Unified Scroll Listener ────────────────────────────────
  // BUG-7 FIX: Renamed isScrolling → rafPending for clarity; assignment
  // now happens before requestAnimationFrame (standard RAF-throttle pattern).
  let rafPending = false;
  const backToTop = document.getElementById('back-to-top');

  function handleUnifiedScroll() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Navbar
        if (scrollY > 80) navbar?.classList.add('scrolled');
        else navbar?.classList.remove('scrolled');

        // Scroll Progress
        if (scrollProgress) {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? scrollY / docHeight : 0;
          scrollProgress.style.transform = `scaleX(${progress})`;
        }

        // Back to top
        if (backToTop) {
          if (scrollY > 500) backToTop.classList.add('visible');
          else backToTop.classList.remove('visible');
        }

        rafPending = false;
      });
    }
  }

  window.addEventListener('scroll', handleUnifiedScroll, { passive: true });
  handleUnifiedScroll();

  // ── Hero Parallax — subtle ambient cursor-based movement ──────
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (!prefersReducedMotion && !isTouchDevice) {
    const heroContent = document.querySelector('.hero__content');
    const hero = document.querySelector('.hero');
    const heroAmbient = document.querySelector('.hero__ambient');

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let rafId = null;

    function lerpParallax() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (heroAmbient) {
        heroAmbient.style.transform = `translate(${currentX * 1}px, ${currentY * 0.8}px)`;
      }
      if (heroContent) {
        heroContent.style.transform = `translate(${currentX * 0.8}px, ${currentY * 0.5}px)`;
      }

      if (Math.abs(targetX - currentX) > 0.005 || Math.abs(targetY - currentY) > 0.005) {
        rafId = requestAnimationFrame(lerpParallax);
      } else {
        rafId = null;
      }
    }

    hero?.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;

      if (!rafId) {
        rafId = requestAnimationFrame(lerpParallax);
      }
    });

    hero?.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = requestAnimationFrame(lerpParallax);
      }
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

  // ── Service Card 3D Tilt & Full Card Clickable ──────────────────
  document.querySelectorAll('.service-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      const link = card.querySelector('.service-card__link');
      if (link && e.target !== link && !e.target.closest('a')) {
        link.click();
      }
    });

    if (!prefersReducedMotion) {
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
    }
  });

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
    track.parentElement.style.overflow = 'hidden';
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
  // BUG-1 FIX: Was calling startAutoPlay() directly on mouseleave which stacked
  // multiple intervals. resetAutoPlay() clears the old interval first.
  const carousel = document.getElementById('testimonial-carousel');
  carousel?.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
  carousel?.addEventListener('mouseleave', resetAutoPlay);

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
  // backToTop element is already selected above for unified scroll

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
    // SEC-6 FIX: Only fire Google Analytics after explicit cookie consent.
    if (accepted && typeof gtag === 'function') {
      gtag('config', 'G-254KV8LQQP');
    }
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

  // (Rotating headline text switcher removed — static editorial headline now)



  // ── Multi-Mode Financial Calculator Logic ──────────────────
  const calcTabs = document.querySelectorAll('.calculator__tab');
  const amountLabel = document.getElementById('calc-amount-label');
  const amountRange = document.getElementById('calc-amount-range');
  const amountNumber = document.getElementById('calc-amount-number');
  const amountMin = document.getElementById('calc-amount-min');
  const amountMax = document.getElementById('calc-amount-max');

  const rateLabel = document.getElementById('calc-rate-label');
  const rateRange = document.getElementById('calc-rate-range');
  const rateNumber = document.getElementById('calc-rate-number');
  const rateMin = document.getElementById('calc-rate-min');
  const rateMax = document.getElementById('calc-rate-max');

  const groupDividend = document.getElementById('calc-group-dividend');
  const dividendRange = document.getElementById('calc-dividend-range');
  const dividendNumber = document.getElementById('calc-dividend-number');

  const yearsLabel = document.getElementById('calc-years-label');
  const yearsRange = document.getElementById('calc-years-range');
  const yearsNumber = document.getElementById('calc-years-number');
  const yearsMin = document.getElementById('calc-years-min');
  const yearsMax = document.getElementById('calc-years-max');

  const resLabelInvested = document.getElementById('res-label-invested');
  const resLabelReturns = document.getElementById('res-label-returns');
  const resLabelTotal = document.getElementById('res-label-total');

  const resInvested = document.getElementById('res-invested');
  const resReturns = document.getElementById('res-returns');
  const resTotal = document.getElementById('res-total');
  const resMultiplier = document.getElementById('res-multiplier');

  const legendLabelInvested = document.getElementById('legend-label-invested');
  const legendLabelReturns = document.getElementById('legend-label-returns');
  const chartInvestedArc = document.getElementById('chart-invested-arc');

  let currentMode = 'sip';

  function formatCurrency(val) {
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }

  function calculateReturns() {
    if (!amountRange || !rateRange || !yearsRange) return;

    const amount = parseFloat(amountRange.value) || 0;
    const rate = parseFloat(rateRange.value) || 0;
    const years = parseFloat(yearsRange.value) || 0;
    const dividendYield = dividendRange ? (parseFloat(dividendRange.value) || 0) : 0;

    let totalInvested = 0;
    let futureValue = 0;

    if (currentMode === 'sip') {
      const i = (rate / 12) / 100;
      const n = years * 12;
      totalInvested = amount * n;
      futureValue = i > 0 ? amount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : totalInvested;
    } else if (currentMode === 'lumpsum') {
      totalInvested = amount;
      futureValue = amount * Math.pow(1 + rate / 100, years);
    } else if (currentMode === 'fd') {
      totalInvested = amount;
      futureValue = amount * Math.pow(1 + rate / 100, years);
    } else if (currentMode === 'rd') {
      const totalMonths = years * 12;
      totalInvested = amount * totalMonths;
      const r = (rate / 100) / 4;
      let totalMaturity = 0;
      for (let m = 1; m <= totalMonths; m++) {
        const quarterPeriods = 4 * ((totalMonths - m + 1) / 12);
        totalMaturity += amount * Math.pow(1 + r, quarterPeriods);
      }
      futureValue = totalMaturity;
    } else if (currentMode === 'dividend') {
      totalInvested = amount;
      const capitalGrowth = amount * Math.pow(1 + rate / 100, years);
      let totalDividends = 0;
      for (let y = 1; y <= years; y++) {
        const stockValAtYear = amount * Math.pow(1 + rate / 100, y - 1);
        totalDividends += stockValAtYear * (dividendYield / 100);
      }
      futureValue = capitalGrowth + totalDividends;
    }

    const estimatedReturns = Math.max(0, futureValue - totalInvested);
    const multiplier = totalInvested > 0 ? (futureValue / totalInvested).toFixed(1) : '1.0';

    if (resInvested) resInvested.textContent = formatCurrency(totalInvested);
    if (resReturns) resReturns.textContent = formatCurrency(estimatedReturns);
    if (resTotal) resTotal.textContent = formatCurrency(futureValue);
    if (resMultiplier) resMultiplier.textContent = multiplier + 'x';

    if (chartInvestedArc && futureValue > 0) {
      const investedPct = Math.min(100, Math.max(0, (totalInvested / futureValue) * 100));
      chartInvestedArc.setAttribute('stroke-dasharray', `${investedPct.toFixed(1)}, 100`);
    }

    [amountRange, rateRange, dividendRange, yearsRange].forEach(updateSliderBackground);
  }

  function updateSliderBackground(rangeEl) {
    if (!rangeEl) return;
    const min = parseFloat(rangeEl.min) || 0;
    const max = parseFloat(rangeEl.max) || 100;
    const val = parseFloat(rangeEl.value) || 0;
    let percent = ((val - min) / (max - min)) * 100;
    percent = Math.max(0, Math.min(100, percent));
    rangeEl.style.background = `linear-gradient(to right, var(--gold) ${percent}%, var(--border) ${percent}%)`;
  }

  function syncInputs(source, target) {
    if (source && target) {
      if (source.type === 'number') {
        let val = parseFloat(source.value);
        const min = parseFloat(source.min);
        const max = parseFloat(source.max);
        if (!isNaN(min) && val < min) val = min;
        if (!isNaN(max) && val > max) val = max;
        source.value = val;
      }
      // BUG-3 FIX: Clamp target range value explicitly to prevent
      // the displayed number and slider being out of sync at boundaries.
      let syncVal = parseFloat(source.value);
      const tMin = parseFloat(target.min);
      const tMax = parseFloat(target.max);
      if (!isNaN(tMin) && syncVal < tMin) syncVal = tMin;
      if (!isNaN(tMax) && syncVal > tMax) syncVal = tMax;
      target.value = syncVal;
      calculateReturns();
    }
  }

  amountRange?.addEventListener('input', () => syncInputs(amountRange, amountNumber));
  amountNumber?.addEventListener('input', () => syncInputs(amountNumber, amountRange));

  rateRange?.addEventListener('input', () => syncInputs(rateRange, rateNumber));
  rateNumber?.addEventListener('input', () => syncInputs(rateNumber, rateRange));

  dividendRange?.addEventListener('input', () => syncInputs(dividendRange, dividendNumber));
  dividendNumber?.addEventListener('input', () => syncInputs(dividendNumber, dividendRange));

  yearsRange?.addEventListener('input', () => syncInputs(yearsRange, yearsNumber));
  yearsNumber?.addEventListener('input', () => syncInputs(yearsNumber, yearsRange));

  function setSliderBounds(rangeEl, numberEl, min, max, step, val, minText, maxText) {
    if (rangeEl) {
      rangeEl.min = min;
      rangeEl.max = max;
      rangeEl.step = step;
      rangeEl.value = val;
    }
    if (numberEl) {
      numberEl.min = min;
      numberEl.max = max;
      numberEl.step = step;
      numberEl.value = val;
    }
    if (rangeEl === amountRange) {
      if (amountMin) amountMin.textContent = minText;
      if (amountMax) amountMax.textContent = maxText;
    } else if (rangeEl === rateRange) {
      if (rateMin) rateMin.textContent = minText;
      if (rateMax) rateMax.textContent = maxText;
    } else if (rangeEl === yearsRange) {
      if (yearsMin) yearsMin.textContent = minText;
      if (yearsMax) yearsMax.textContent = maxText;
    }
  }

  function setMode(mode) {
    currentMode = mode;
    calcTabs.forEach(tab => {
      const isActive = tab.dataset.mode === mode;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    if (groupDividend) {
      groupDividend.style.display = mode === 'dividend' ? 'flex' : 'none';
    }

    if (mode === 'sip') {
      if (amountLabel) amountLabel.textContent = 'Monthly Investment';
      setSliderBounds(amountRange, amountNumber, 500, 200000, 500, 10000, '₹500', '₹2,00,000');
      if (rateLabel) rateLabel.textContent = 'Expected Return Rate';
      setSliderBounds(rateRange, rateNumber, 1, 30, 0.5, 12, '1%', '30%');
      if (yearsLabel) yearsLabel.textContent = 'Investment Period';
      setSliderBounds(yearsRange, yearsNumber, 1, 30, 1, 10, '1 Yr', '30 Yrs');

      if (resLabelInvested) resLabelInvested.textContent = 'Total Invested Amount';
      if (resLabelReturns) resLabelReturns.textContent = 'Estimated Wealth Gain';
      if (resLabelTotal) resLabelTotal.textContent = 'Total Future Value';
      if (legendLabelInvested) legendLabelInvested.textContent = 'Invested Amount';
      if (legendLabelReturns) legendLabelReturns.textContent = 'Est. Returns';
    } else if (mode === 'lumpsum') {
      if (amountLabel) amountLabel.textContent = 'Total Investment';
      setSliderBounds(amountRange, amountNumber, 5000, 5000000, 5000, 100000, '₹5,000', '₹50,00,000');
      if (rateLabel) rateLabel.textContent = 'Expected Return Rate';
      setSliderBounds(rateRange, rateNumber, 1, 30, 0.5, 12, '1%', '30%');
      if (yearsLabel) yearsLabel.textContent = 'Investment Period';
      setSliderBounds(yearsRange, yearsNumber, 1, 30, 1, 10, '1 Yr', '30 Yrs');

      if (resLabelInvested) resLabelInvested.textContent = 'Total Invested Amount';
      if (resLabelReturns) resLabelReturns.textContent = 'Estimated Wealth Gain';
      if (resLabelTotal) resLabelTotal.textContent = 'Total Future Value';
      if (legendLabelInvested) legendLabelInvested.textContent = 'Invested Amount';
      if (legendLabelReturns) legendLabelReturns.textContent = 'Est. Returns';
    } else if (mode === 'fd') {
      if (amountLabel) amountLabel.textContent = 'Total Deposit Amount';
      setSliderBounds(amountRange, amountNumber, 5000, 5000000, 5000, 100000, '₹5,000', '₹50,00,000');
      if (rateLabel) rateLabel.textContent = 'FD Interest Rate';
      setSliderBounds(rateRange, rateNumber, 3, 15, 0.25, 7.5, '3%', '15%');
      if (yearsLabel) yearsLabel.textContent = 'FD Tenure';
      setSliderBounds(yearsRange, yearsNumber, 1, 10, 1, 5, '1 Yr', '10 Yrs');

      if (resLabelInvested) resLabelInvested.textContent = 'Principal Deposited';
      if (resLabelReturns) resLabelReturns.textContent = 'Guaranteed Interest Earned';
      if (resLabelTotal) resLabelTotal.textContent = 'Maturity Value';
      if (legendLabelInvested) legendLabelInvested.textContent = 'Principal';
      if (legendLabelReturns) legendLabelReturns.textContent = 'Interest Earned';
    } else if (mode === 'rd') {
      if (amountLabel) amountLabel.textContent = 'Monthly Deposit Amount';
      setSliderBounds(amountRange, amountNumber, 500, 100000, 500, 5000, '₹500', '₹1,00,000');
      if (rateLabel) rateLabel.textContent = 'RD Interest Rate';
      setSliderBounds(rateRange, rateNumber, 3, 12, 0.25, 7.0, '3%', '12%');
      if (yearsLabel) yearsLabel.textContent = 'RD Tenure';
      setSliderBounds(yearsRange, yearsNumber, 1, 10, 1, 5, '1 Yr', '10 Yrs');

      if (resLabelInvested) resLabelInvested.textContent = 'Total Amount Deposited';
      if (resLabelReturns) resLabelReturns.textContent = 'Interest Earned';
      if (resLabelTotal) resLabelTotal.textContent = 'Maturity Value';
      if (legendLabelInvested) legendLabelInvested.textContent = 'Total Deposited';
      if (legendLabelReturns) legendLabelReturns.textContent = 'Interest Earned';
    } else if (mode === 'dividend') {
      if (amountLabel) amountLabel.textContent = 'Stock Capital Invested';
      setSliderBounds(amountRange, amountNumber, 10000, 5000000, 10000, 200000, '₹10,000', '₹50,00,000');
      if (rateLabel) rateLabel.textContent = 'Expected Share Price Growth';
      setSliderBounds(rateRange, rateNumber, 1, 30, 0.5, 12, '1%', '30%');
      if (yearsLabel) yearsLabel.textContent = 'Holding Period';
      setSliderBounds(yearsRange, yearsNumber, 1, 30, 1, 10, '1 Yr', '30 Yrs');

      if (resLabelInvested) resLabelInvested.textContent = 'Principal Stock Capital';
      if (resLabelReturns) resLabelReturns.textContent = 'Est. Gains (Capital + Dividends)';
      if (resLabelTotal) resLabelTotal.textContent = 'Total Portfolio Value';
      if (legendLabelInvested) legendLabelInvested.textContent = 'Stock Capital';
      if (legendLabelReturns) legendLabelReturns.textContent = 'Growth & Dividends';
    }

    calculateReturns();
  }

  calcTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.mode;
      if (mode) setMode(mode);
    });
  });

  // Initial calculation
  calculateReturns();

  // ── Elegant Custom Cursor with Scroll Completion Ring ─────────
  function initCustomCursor() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (prefersReducedMotion) return;

    let cursor = document.getElementById('custom-cursor');
    if (!cursor) {
      // SEC-2 FIX: Replaced innerHTML template literal with safe DOM API calls
      // to eliminate any XSS risk from future modifications to this block.
      cursor = document.createElement('div');
      cursor.id = 'custom-cursor';
      cursor.className = 'custom-cursor';
      cursor.setAttribute('aria-hidden', 'true');

      const dot = document.createElement('div');
      dot.className = 'custom-cursor__dot';

      const ring = document.createElement('div');
      ring.className = 'custom-cursor__ring';

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'custom-cursor__svg');
      svg.setAttribute('viewBox', '0 0 44 44');

      const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      track.setAttribute('class', 'custom-cursor__track');
      track.setAttribute('cx', '22');
      track.setAttribute('cy', '22');
      track.setAttribute('r', '19');

      const progress = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      progress.setAttribute('class', 'custom-cursor__progress');
      progress.setAttribute('cx', '22');
      progress.setAttribute('cy', '22');
      progress.setAttribute('r', '19');

      svg.appendChild(track);
      svg.appendChild(progress);
      ring.appendChild(svg);
      cursor.appendChild(dot);
      cursor.appendChild(ring);
      document.body.appendChild(cursor);
    }

    const progressCircle = cursor.querySelector('.custom-cursor__progress');
    const circumference = 2 * Math.PI * 19; // ~119.38

    let mouseX = -100, mouseY = -100;
    let cursorX = -100, cursorY = -100;
    let isVisible = false;

    function updateScrollProgress() {
      if (!progressCircle) return;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollHeight)) : 0;
      const offset = circumference - (progress * circumference);
      progressCircle.style.strokeDashoffset = offset.toFixed(2);
    }

    let cursorRafId = null;

    function renderCursor() {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      cursorX += dx * 0.22;
      cursorY += dy * 0.22;
      cursor.style.transform = `translate3d(${cursorX.toFixed(2)}px, ${cursorY.toFixed(2)}px, 0)`;

      // Stop scheduling frames when cursor has converged — saves CPU/GPU
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        cursorRafId = requestAnimationFrame(renderCursor);
      } else {
        cursorRafId = null;
      }
    }

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        cursor.style.opacity = '1';
        cursorX = mouseX;
        cursorY = mouseY;
      }
      // Restart RAF loop if it has gone idle
      if (!cursorRafId) {
        cursorRafId = requestAnimationFrame(renderCursor);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      isVisible = false;
      cursor.style.opacity = '0';
    });

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
    // Do NOT call renderCursor() unconditionally here — it starts on first mousemove

    const interactiveSelector = 'a, button, input, select, textarea, [role="button"], .btn, .hero__card, .service-card, .pain-points, .nav-card, .footer__link';

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursor.classList.add('custom-cursor--hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursor.classList.remove('custom-cursor--hover');
      }
    });

    document.addEventListener('mousedown', () => cursor.classList.add('custom-cursor--active'));
    document.addEventListener('mouseup', () => cursor.classList.remove('custom-cursor--active'));
  }

  // ── Expandable Cards (Mission, Vision, Philosophy) ──────
  function initExpandableCards() {
    const expandableCards = document.querySelectorAll('.about__highlight-card.expandable-card');
    let hoverTimer = null;

    function openCard(cardToOpen) {
      expandableCards.forEach(card => {
        const header = card.querySelector('.about__highlight-card-header');
        const label = card.querySelector('.about__expand-label');
        const shouldExpand = (card === cardToOpen);

        card.classList.toggle('is-expanded', shouldExpand);
        if (header) {
          header.setAttribute('aria-expanded', String(shouldExpand));
        }
        if (label) {
          label.textContent = shouldExpand ? 'Collapse' : 'Expand';
        }
      });
    }

    function toggleCard(cardToToggle, e) {
      if (e && (e.target.closest('a') || e.target.closest('.btn'))) return;

      // Cancel any pending hover timers so tap takes instant effect
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }

      const isCurrentlyExpanded = cardToToggle.classList.contains('is-expanded');
      if (isCurrentlyExpanded) {
        cardToToggle.classList.remove('is-expanded');
        const header = cardToToggle.querySelector('.about__highlight-card-header');
        const label = cardToToggle.querySelector('.about__expand-label');
        if (header) header.setAttribute('aria-expanded', 'false');
        if (label) label.textContent = 'Expand';
      } else {
        openCard(cardToToggle);
      }
    }

    expandableCards.forEach(card => {
      const header = card.querySelector('.about__highlight-card-header');

      // 1. Hover trigger with .9s (1500ms) delay
      card.addEventListener('mouseenter', () => {
        if (hoverTimer) clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => {
          openCard(card);
        }, 500);
      });

      card.addEventListener('mouseleave', () => {
        if (hoverTimer) {
          clearTimeout(hoverTimer);
          hoverTimer = null;
        }
      });

      // 2. Click / Tap trigger (for touch devices & manual clicks)
      header?.addEventListener('click', (e) => {
        // BUG-2 FIX: Stop propagation so the outer card click listener
        // doesn't also fire, which caused toggleCard to run twice (open+close).
        e.stopPropagation();
        toggleCard(card, e);
      });

      card.addEventListener('click', (e) => {
        // Only fire if the click didn't already come from the header button
        if (!e.target.closest('.about__highlight-card-header') &&
            !e.target.closest('a') && !e.target.closest('.btn')) {
          toggleCard(card, e);
        }
      });

      // 3. Keyboard accessibility
      header?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCard(card, e);
        }
      });
    });
  }

  initExpandableCards();
  initCustomCursor();

  // SEC-5 FIX: Set copyright year dynamically so it never goes stale.
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // SEC-6 FIX: If the user already accepted cookies in a previous session,
  // fire GA config immediately on load (they already consented).
  const existingConsent = localStorage.getItem('cookie-consent');
  if (existingConsent === 'accepted' && typeof gtag === 'function') {
    gtag('config', 'G-254KV8LQQP');
  }
});

// ── Deferred Hero Background Video ─────────────────────────────────────────
// Inject compressed video sources only after window load on desktop screens
// when reduced motion is not requested, so initial paint/LCP stays fast.
function initDeferredHeroVideo() {
  const video = document.getElementById('hero-video');
  if (!video || video.dataset.loaded === 'true') return;

  const isDesktop = window.innerWidth >= 768;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isDesktop || prefersReducedMotion) return;

  const sources = [
    { src: '/images/hero-bg.webm', type: 'video/webm' },
    { src: '/images/hero-bg.mp4', type: 'video/mp4' },
  ];

  sources.forEach(({ src, type }) => {
    const source = document.createElement('source');
    source.src = src;
    source.type = type;
    video.appendChild(source);
  });

  video.dataset.loaded = 'true';
  video.load();

  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Autoplay prevented; lightweight poster remains visible
    });
  }
}

if (document.readyState === 'complete') {
  initDeferredHeroVideo();
} else {
  window.addEventListener('load', initDeferredHeroVideo, { once: true });
}
