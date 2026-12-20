/**
 * The Royal Indian Wedding Experience - Main Interactive Orchestrator
 * Coordinates Ribbon Envelope Intro, Lenis Smooth Scroll, GSAP Animations,
 * Pre-Wedding Showcase, Family Trees, Daily Functions Reveal Modal,
 * Sliding Wedding Album, Stylish Gallery, Countdown, RSVP & Wishes.
 */
(function (window, document) {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WEDDING_DATE_ISO = '2027-02-25T19:00:00+05:30';
  const STORAGE_KEYS = {
    RSVP: 'royal_wedding_rsvp_v1',
    WISHES: 'royal_wedding_wishes_v1',
    EDITION: 'royal_wedding_edition_v1'
  };

  let currentEdition = 'hindu';
  let refreshFunctionsFn = null;
  let refreshWishesFn = null;
  let refreshAlbumFn = null;

  // Optional integration endpoint for future Google Apps Script / Backend webhook
  const GOOGLE_SHEETS_WEBHOOK_URL = '';

  let lenisInstance = null;

  /* =========================================================
     1. 3D CARD TILT
     ========================================================= */
  function initCardTilts() {
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* =========================================================
     2. LENIS SMOOTH SCROLL + NAVIGATION
     ========================================================= */
  function initSmoothScroll() {
    if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion) {
      lenisInstance = new window.Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5
      });

      lenisInstance.stop();

      if (typeof window.ScrollTrigger !== 'undefined') {
        lenisInstance.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        e.preventDefault();
        closeMobileNav();

        if (lenisInstance) {
          lenisInstance.scrollTo(targetEl, { offset: -64 });
        } else {
          targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });
  }

  function unlockExperienceScrolling() {
    document.body.classList.remove('intro-locked');
    if (lenisInstance) lenisInstance.start();
    if (typeof window.ScrollTrigger !== 'undefined') window.ScrollTrigger.refresh();
  }

  function initHeaderAndMobileNav() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const backdrop = document.getElementById('navBackdrop');
    const closeBtn = document.getElementById('navCloseBtn');

    window.addEventListener('scroll', () => {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    const openMenu = () => {
      if (!navLinks) return;
      navLinks.classList.add('open');
      if (backdrop) backdrop.classList.add('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
    };

    if (toggle && navLinks) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains('open')) {
          closeMobileNav();
        } else {
          openMenu();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMobileNav);
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeMobileNav);
      backdrop.addEventListener('touchstart', closeMobileNav, { passive: true });
    }

    // Close when touching or clicking anywhere outside the drawer & toggle
    const handleOutside = (e) => {
      if (!navLinks || !navLinks.classList.contains('open')) return;
      if (navLinks.contains(e.target)) return;
      if (toggle && toggle.contains(e.target)) return;
      closeMobileNav();
    };

    document.addEventListener('click', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileNav();
    });
  }

  function closeMobileNav() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const backdrop = document.getElementById('navBackdrop');
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      if (backdrop) backdrop.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  }

  /* =========================================================
     3. PULLABLE WAVY SILK RIBBON & ZOOM-INTO-SCREEN ENVELOPE
     ========================================================= */
  function initEnvelopeIntro() {
    const overlay = document.getElementById('introOverlay');
    const openBtn = document.getElementById('openInvitationBtn');
    const skipBtn = document.getElementById('skipIntroBtn');
    const pullArea = document.getElementById('ribbonPullArea');
    const pullHint = document.getElementById('ribbonPullHint');
    const ribbonBow = document.getElementById('ribbonBow');
    const waxSeal = document.getElementById('waxSealBtn');
    const ribbonVertGroup = document.getElementById('ribbonVertGroup');
    const ribbonHorizGroup = document.getElementById('ribbonHorizGroup');
    const ribbonTailsGroup = document.getElementById('ribbonTailsGroup');
    const horizPath = document.getElementById('ribbonHorizPath');
    const trimTop = document.getElementById('ribbonHorizTrimTop');
    const trimBot = document.getElementById('ribbonHorizTrimBot');
    const tailLeft = document.getElementById('ribbonTailLeftPath');
    const tailRight = document.getElementById('ribbonTailRightPath');
    const flap = document.getElementById('envelopeFlap');
    const card = document.getElementById('envelopeCard');
    const wrapper = document.getElementById('envelopeWrapper');

    if (!overlay) {
      unlockExperienceScrolling();
      return;
    }

    let hasOpened = false;

    const updateRibbonWave = (pullPx = 0, swayPx = 0) => {
      if (!horizPath || !trimTop || !trimBot) return;
      const midY = 126 - pullPx * 0.95;
      const midX = 190 + swayPx * 0.45;
      const waveOffset = Math.sin(pullPx * 0.08) * 8;
      const sideY = 118 - pullPx * 0.16;

      const topCtrl1Y = sideY + waveOffset;
      const topCtrl2Y = sideY - waveOffset;

      horizPath.setAttribute(
        'd',
        `M0,${sideY} Q${95},${topCtrl1Y} ${midX},${midY} Q${285},${topCtrl2Y} 380,${sideY} L380,${sideY + 26} Q${285},${topCtrl2Y + 26} ${midX},${midY + 26} Q${95},${topCtrl1Y + 26} 0,${sideY + 26} Z`
      );
      trimTop.setAttribute('d', `M0,${sideY + 2} Q95,${topCtrl1Y + 2} ${midX},${midY + 2} Q285,${topCtrl2Y + 2} 380,${sideY + 2}`);
      trimBot.setAttribute('d', `M0,${sideY + 24} Q95,${topCtrl1Y + 24} ${midX},${midY + 24} Q285,${topCtrl2Y + 24} 380,${sideY + 24}`);

      if (tailLeft && tailRight) {
        const tailLift = pullPx * 0.7;
        const flutter = Math.sin(pullPx * 0.12) * 14;
        tailLeft.setAttribute(
          'd',
          `M${midX - 6},${midY + 10} Q${154 + flutter},${174 - tailLift * 0.6} ${132 - flutter * 0.7},${202 - tailLift} Q${142 - flutter * 0.7},${208 - tailLift} ${152 - flutter * 0.5},${204 - tailLift} Q${170 + flutter * 0.4},${178 - tailLift * 0.5} ${midX + 2},${midY + 18} Z`
        );
        tailRight.setAttribute(
          'd',
          `M${midX + 6},${midY + 10} Q${226 - flutter},${174 - tailLift * 0.6} ${248 + flutter * 0.7},${202 - tailLift} Q${238 + flutter * 0.7},${208 - tailLift} ${228 + flutter * 0.5},${204 - tailLift} Q${210 - flutter * 0.4},${178 - tailLift * 0.5} ${midX - 2},${midY + 18} Z`
        );
      }
    };

    const completeIntroTransition = () => {
      overlay.style.display = 'none';
      unlockExperienceScrolling();
      playHeroEntrance();
      if (window.RoyalPetals) {
        window.RoyalPetals.startAmbient(2400);
      }
    };

    const handleOpen = () => {
      if (hasOpened) return;
      hasOpened = true;

      if (window.RoyalMusic) window.RoyalMusic.start();
      if (window.RoyalParticles) window.RoyalParticles.triggerBurst();
      if (window.RoyalPetals) window.RoyalPetals.openingCascade();

      if (prefersReducedMotion || typeof window.gsap === 'undefined') {
        completeIntroTransition();
        return;
      }

      wrapper.style.animation = 'none';
      const waveState = { pull: 24, sway: 0 };

      const tl = window.gsap.timeline({
        onComplete: completeIntroTransition
      });

      // Step 1: Wavy upward ribbon pull & unravel
      tl.to([openBtn, skipBtn, pullHint], { opacity: 0, duration: 0.3, pointerEvents: 'none' }, 0)
        .to(waveState, {
          pull: 145,
          sway: 26,
          duration: 0.75,
          ease: 'power2.inOut',
          onUpdate: () => updateRibbonWave(waveState.pull, waveState.sway)
        }, 0)
        .to(pullArea, { y: -110, scale: 1.08, opacity: 0, duration: 0.65, ease: 'power2.in' }, 0.15)
        .to([ribbonHorizGroup, ribbonTailsGroup], { y: -60, opacity: 0, duration: 0.65, ease: 'power2.in' }, 0.25)
        .to(ribbonVertGroup, { scaleY: 0, transformOrigin: 'center top', opacity: 0, duration: 0.55, ease: 'power2.in' }, 0.3)
        // Step 2: Wavy flap opens & invitation card rises slightly
        .to(flap, { rotateX: 180, duration: 0.75, ease: 'power3.inOut' }, 0.45)
        .set(flap, { zIndex: 1 }, 0.85)
        .set(card, { zIndex: 8 }, 0.85)
        .to(card, { y: -75, duration: 0.55, ease: 'power2.out' }, 0.75)
        // Step 3: Entire envelope zooms smoothly INTO the screen and disappears
        .to(wrapper, {
          scale: 3.4,
          y: -25,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.in'
        }, 1.25)
        .to(overlay, { opacity: 0, duration: 0.75, ease: 'power2.inOut' }, 1.55);
    };

    // Interactive Mouse & Touch Pull-Up on Silk Ribbon
    if (pullArea) {
      let dragging = false;
      let startY = 0;
      let startX = 0;
      let maxPull = 0;

      pullArea.addEventListener('pointerdown', (e) => {
        if (hasOpened) return;
        dragging = true;
        startY = e.clientY;
        startX = e.clientX;
        maxPull = 0;
        pullArea.classList.add('is-dragging');
        if (pullArea.setPointerCapture) pullArea.setPointerCapture(e.pointerId);
      });

      pullArea.addEventListener('pointermove', (e) => {
        if (!dragging || hasOpened) return;
        const deltaY = Math.max(0, startY - e.clientY);
        const pull = Math.min(125, deltaY);
        const sway = Math.max(-40, Math.min(40, e.clientX - startX));
        maxPull = Math.max(maxPull, pull);

        updateRibbonWave(pull, sway);
        if (typeof window.gsap !== 'undefined') {
          window.gsap.set(pullArea, { y: -pull * 0.72, x: sway * 0.25 });
        }

        if (pull >= 62) {
          dragging = false;
          pullArea.classList.remove('is-dragging');
          handleOpen();
        }
      });

      const releasePull = () => {
        if (!dragging) return;
        dragging = false;
        pullArea.classList.remove('is-dragging');

        if (!hasOpened) {
          // If tapped cleanly without dragging far, still allow opening, or snap back if small tug
          if (maxPull < 8) {
            handleOpen();
            return;
          }
          const springState = { pull: maxPull };
          if (typeof window.gsap !== 'undefined') {
            window.gsap.to(pullArea, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)' });
            window.gsap.to(springState, {
              pull: 0,
              duration: 0.65,
              ease: 'elastic.out(1, 0.45)',
              onUpdate: () => updateRibbonWave(springState.pull, 0)
            });
          } else {
            updateRibbonWave(0, 0);
          }
        }
      };

      pullArea.addEventListener('pointerup', releasePull);
      pullArea.addEventListener('pointercancel', releasePull);
      pullArea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      });
    }

    const handleSkip = () => {
      if (hasOpened) return;
      hasOpened = true;

      if (prefersReducedMotion || typeof window.gsap === 'undefined') {
        completeIntroTransition();
        return;
      }

      window.gsap.to(overlay, {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        onComplete: completeIntroTransition
      });
    };

    if (openBtn) openBtn.addEventListener('click', handleOpen);
    if (skipBtn) skipBtn.addEventListener('click', handleSkip);
  }

  /* =========================================================
     4. GSAP ENTRANCE & SCROLL-TRIGGERED ANIMATIONS
     ========================================================= */
  function playHeroEntrance() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;

    gsap.from('.hero-arch-frame', {
      y: 42,
      scale: 0.97,
      opacity: 0,
      duration: 1.15,
      ease: 'power3.out'
    });
    gsap.from('.couple-names, .hero-tagline, .hero-date-badge, .countdown-grid, .hero-actions', {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      delay: 0.2,
      ease: 'power3.out'
    });
  }

  function initScrollAnimations() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    const heroBg = document.querySelector('[data-parallax]');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });

    const lineFill = document.getElementById('timelineLineFill');
    if (lineFill) {
      gsap.to(lineFill, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '#loveTimeline',
          start: 'top 70%',
          end: 'bottom 80%',
          scrub: 0.4
        }
      });
    }

    gsap.utils.toArray('.timeline-item').forEach((item, idx) => {
      const fromX = idx % 2 === 0 ? -42 : 42;
      gsap.from(item.querySelector('.timeline-card'), {
        x: window.innerWidth > 1024 ? fromX : 0,
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 84%', once: true }
      });
    });

    gsap.from('.pw-card', {
      y: 44,
      opacity: 0,
      duration: 0.85,
      stagger: 0.16,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.prewedding-showcase', start: 'top 84%', once: true }
    });

    gsap.from('.family-crest-card', {
      y: 40,
      opacity: 0,
      duration: 0.85,
      stagger: 0.18,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#familyGrid', start: 'top 84%', once: true }
    });

    gsap.from('.event-card', {
      y: 44,
      opacity: 0,
      duration: 0.8,
      stagger: 0.14,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.events-grid', start: 'top 84%', once: true }
    });

    gsap.from('.album-stage', {
      y: 36,
      scale: 0.98,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#weddingAlbum', start: 'top 84%', once: true }
    });

    gsap.from('.gallery-item', {
      scale: 0.94,
      y: 26,
      opacity: 0,
      duration: 0.7,
      stagger: 0.07,
      ease: 'power2.out',
      scrollTrigger: { trigger: '#masonryGallery', start: 'top 84%', once: true }
    });

    gsap.from('.venue-card', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.venue-card', start: 'top 85%', once: true }
    });
  }

  /* =========================================================
     5. LIVE COUNTDOWN TIMER & ADMIN-CONFIGURABLE WEDDING DATE
     ========================================================= */
  function initCountdown() {
    const daysEl = document.getElementById('cdDays');
    const hoursEl = document.getElementById('cdHours');
    const minsEl = document.getElementById('cdMinutes');
    const secsEl = document.getElementById('cdSeconds');
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const getSettings = () => {
      if (window.RoyalAlbumStore && typeof window.RoyalAlbumStore.getWeddingDateSettings === 'function') {
        return window.RoyalAlbumStore.getWeddingDateSettings();
      }
      return { iso: WEDDING_DATE_ISO, displayDate: '25 February 2027', timeLabel: '07:00 PM Onwards' };
    };

    const syncDateLabels = () => {
      const cfg = getSettings();
      const heroDate = document.getElementById('heroWeddingDate');
      const cardDate = document.getElementById('envelopeCardDate');
      const venueDate = document.getElementById('venueWeddingDate');
      const venueTime = document.getElementById('venueWeddingTime');
      const footerDate = document.getElementById('footerWeddingDate');

      if (heroDate) heroDate.textContent = cfg.displayDate;
      if (cardDate) cardDate.textContent = `${cfg.displayDate} • Udaipur`;
      if (venueDate) venueDate.textContent = cfg.displayDate;
      if (venueTime) venueTime.textContent = cfg.timeLabel;
      if (footerDate) footerDate.textContent = `${cfg.displayDate} • Udaipur`;
    };

    const update = () => {
      const cfg = getSettings();
      const targetMs = new Date(cfg.iso).getTime();
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = String(days).padStart(3, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    };

    syncDateLabels();
    update();
    window.setInterval(update, 1000);
    window.addEventListener('storage', () => {
      syncDateLabels();
      update();
    });
  }

  /* =========================================================
     6. FAMILY TABS (BRIDE / GROOM / BOTH)
     ========================================================= */
  function initFamilyTabs() {
    const tabs = document.querySelectorAll('.family-tab');
    const grid = document.getElementById('familyGrid');
    const cards = document.querySelectorAll('.family-crest-card');
    if (!tabs.length || !grid) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const view = tab.dataset.familyView;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });

        grid.classList.toggle('single-view', view !== 'both');

        cards.forEach((card) => {
          const show = view === 'both' || card.dataset.side === view;
          card.classList.toggle('is-hidden', !show);
          if (show && !prefersReducedMotion && typeof window.gsap !== 'undefined') {
            window.gsap.fromTo(card, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
          }
        });
      });
    });
  }

  /* =========================================================
     7. DAY-BY-DAY FUNCTIONS REVEAL & TAP SPOTLIGHT MODAL
     ========================================================= */
  const DAILY_FUNCTIONS = {
    day1: [
      {
        dayLabel: 'Day 01 • 23 February 2027',
        time: '08:30 AM',
        title: 'Ganesh Puja & Royal Tilak',
        venue: 'Darbar Mandir Courtyard, Rajwada Palace',
        image: 'assets/images/hero-palace.jpg',
        desc: 'Invoking Lord Ganesha’s blessings as both families formally unite in sacred Vedic prayer, tilak, and auspicious sweets.',
        dress: 'Traditional Ivory & Saffron Ethnic Wear',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+wedding+ganesh+puja+udaipur',
        mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan'
      },
      {
        dayLabel: 'Day 01 • 23 February 2027',
        time: '10:00 AM',
        title: 'Haldi & Marigold Carnival',
        venue: 'Surya Courtyard, Rajwada Palace',
        image: 'assets/images/gallery-haldi.jpg',
        desc: 'Playful showers of golden marigold petals, fragrant turmeric blessings, dhol beats, and chilled saffron thandai.',
        dress: 'Sunlit Yellow, Mustard & Floral Silhouettes',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+haldi+ceremony+wedding+film',
        mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan'
      },
      {
        dayLabel: 'Day 01 • 23 February 2027',
        time: '05:00 PM',
        title: 'Lakeside Welcome High Tea',
        venue: 'Pichola Veranda, Rajwada Palace',
        image: 'assets/images/story-conversation.jpg',
        desc: 'Artisanal Rajasthani savories, live Rajasthani folk manganiyar melodies, and warm family reunions at sunset.',
        dress: 'Pastel Heritage Indo-Western',
        videoUrl: 'https://www.youtube.com/results?search_query=udaipur+palace+wedding+welcome+high+tea',
        mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan'
      }
    ],
    day2: [
      {
        dayLabel: 'Day 02 • 24 February 2027',
        time: '04:00 PM',
        title: 'Mehendi & Chooda Soiree',
        venue: 'Bagh-e-Bahar Gardens, Rajwada Palace',
        image: 'assets/images/gallery-mehendi.jpg',
        desc: 'Master henna artists, emerald floral canopies, bangle favors, and lively dholak folk songs celebrating the bride and groom.',
        dress: 'Emerald Green, Mint & Botanical Prints',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+wedding+mehendi+ceremony+film',
        mapUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur'
      },
      {
        dayLabel: 'Day 02 • 24 February 2027',
        time: '07:00 PM',
        title: 'Royal Sangeet & Sufi Night',
        venue: 'Sheesh Mahal Ballroom, Rajwada Palace',
        image: 'assets/images/gallery-sangeet.jpg',
        desc: 'A glittering evening of family dance performances, mirror-work palace lights, live Sufi symphony, and celebration under the stars.',
        dress: 'Royal Velvet, Sequins & Champagne Gold',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+sangeet+night+wedding+video',
        mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan'
      }
    ],
    day3: [
      {
        dayLabel: 'Day 03 • 25 February 2027',
        time: '05:30 PM',
        title: 'Sehra Bandi & Royal Baraat',
        venue: 'Hathi Pol Palace Gate, Rajwada Palace',
        image: 'assets/images/function-baraat.jpg',
        desc: 'The groom’s grand royal procession accompanied by brass band, vintage carriage, illuminated diyas, and jubilant dancing.',
        dress: 'Royal Safas, Bandhgalas & Heritage Sarees',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+baraat+procession+wedding+film',
        mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur'
      },
      {
        dayLabel: 'Day 03 • 25 February 2027',
        time: '07:00 PM',
        title: 'Varmala & Sacred Saat Pheras',
        venue: 'Fateh Mandap Pavilion, Rajwada Palace',
        image: 'assets/images/story-wedding.jpg',
        desc: 'Exchange of fragrant rose garlands followed by the sacred seven vows around the holy fire amidst Vedic chants.',
        dress: 'Regal Maroon, Ivory & Antique Gold Traditional',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+wedding+pheras+varmala+udaipur+film',
        mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur'
      },
      {
        dayLabel: 'Day 03 • 25 February 2027',
        time: '09:30 PM',
        title: 'Grand Royal Reception Feast',
        venue: 'Lakefront Darbar Lawns, Rajwada Palace',
        image: 'assets/images/venue-palace.jpg',
        desc: 'A multi-course Mewari royal banquet beneath illuminated palace reflections, celebrating the newlyweds with music and blessings.',
        dress: 'Evening Royal Couture',
        videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+wedding+reception+highlight+film',
        mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan'
      }
    ]
  };

  function initFunctionsReveal() {
    const stage = document.getElementById('functionsStage');
    const pills = document.querySelectorAll('.day-pill');
    const modal = document.getElementById('functionModal');
    const modalBackdrop = document.getElementById('fnModalBackdrop');
    const modalClose = document.getElementById('fnModalClose');
    if (!stage || !pills.length || !modal) return;

    const openFunctionModal = (fn) => {
      document.getElementById('fnModalImg').src = fn.image;
      document.getElementById('fnModalImg').alt = fn.title;
      document.getElementById('fnModalBadge').textContent = fn.dayLabel;
      document.getElementById('fnModalTime').textContent = fn.time;
      document.getElementById('fnModalTitle').textContent = fn.title;
      document.getElementById('fnModalVenue').textContent = fn.venue;
      document.getElementById('fnModalDesc').textContent = fn.desc;
      document.getElementById('fnModalDress').textContent = fn.dress;
      document.getElementById('fnModalVideoLink').href = fn.videoUrl;
      document.getElementById('fnModalMapLink').href = fn.mapUrl;

      modal.hidden = false;
      if (lenisInstance) lenisInstance.stop();
      if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
        window.gsap.fromTo('.fn-modal-dialog', { y: 24, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out' });
      }
      modalClose.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      if (lenisInstance && !document.body.classList.contains('intro-locked')) lenisInstance.start();
    };

    const renderDay = (dayKey) => {
      const edFns = window.RoyalEditions && window.RoyalEditions[currentEdition] && window.RoyalEditions[currentEdition].functions;
      const source = edFns || DAILY_FUNCTIONS;
      const list = source[dayKey] || [];
      stage.innerHTML = '';

      list.forEach((fn) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'fn-card';
        card.setAttribute('aria-label', `Open ${fn.title} image and video details`);

        card.innerHTML = `
          <div class="fn-media">
            <img src="${fn.image}" alt="${fn.title}" loading="lazy">
            <span class="fn-time-tag">${fn.time}</span>
            <span class="fn-play-badge" aria-hidden="true">&#9654;</span>
          </div>
          <div class="fn-body">
            <h3>${fn.title}</h3>
            <span class="fn-venue-line">${fn.venue}</span>
            <p>${fn.desc}</p>
            <span class="fn-tap-cue">Tap for Image &amp; Video Link &rarr;</span>
          </div>
        `;

        card.addEventListener('click', () => openFunctionModal(fn));
        stage.appendChild(card);
      });

      if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
        window.gsap.fromTo(
          stage.querySelectorAll('.fn-card'),
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power3.out' }
        );
      }
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderDay(pill.dataset.day);
      });
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (!modal.hidden && e.key === 'Escape') closeModal();
    });

    refreshFunctionsFn = () => {
      const activePill = document.querySelector('.day-pill.active');
      renderDay(activePill ? activePill.dataset.day : 'day1');
    };

    renderDay('day1');
  }

  /* =========================================================
     8. ROYAL WEDDING ALBUM (SLIDE ANIMATION + AUTO PLAY)
     ========================================================= */
  const ALBUM_SPREADS = [
    {
      tag: 'Page I • Sacred Mandap',
      title: 'Sacred Vows Beneath the Mandap',
      desc: 'Draped in heirloom maroon velvet and antique zardozi gold, Shaurya and Meera take seven sacred vows surrounded by fragrant marigolds and family blessings.',
      image: 'assets/images/story-wedding.jpg'
    },
    {
      tag: 'Page II • Pre-Wedding Dawn',
      title: 'Golden Sunbeams at City Palace',
      desc: 'Walking beneath centuries-old sandstone colonnades as early morning light illuminated their quiet laughter and shared dreams.',
      image: 'assets/images/prewedding-sunrise.jpg'
    },
    {
      tag: 'Page III • Lake Pichola',
      title: 'Amber Waters at Sunset',
      desc: 'A serene wooden boat glide across Lake Pichola while Udaipur’s marble palaces turned molten gold on the horizon.',
      image: 'assets/images/prewedding-boat.jpg'
    },
    {
      tag: 'Page IV • Sangeet Night',
      title: 'Dancing Under Crystal Stars',
      desc: 'Sheesh Mahal came alive with timeless Sufi notes, family choreography, and shimmering mirror-work drapes.',
      image: 'assets/images/gallery-sangeet.jpg'
    },
    {
      tag: 'Page V • Royal Baraat',
      title: 'Arrival at the Illuminated Gates',
      desc: 'Joyful dhol rhythms, brass lanterns, and rose petals welcomed the groom’s royal procession to Rajwada Palace.',
      image: 'assets/images/function-baraat.jpg'
    },
    {
      tag: 'Page VI • Candlelit Twilight',
      title: 'Forever Begins in Udaipur',
      desc: 'Two families, countless memories, and an eternal promise sealed under the glowing palace skyline.',
      image: 'assets/images/prewedding-twilight.jpg'
    }
  ];

  function initWeddingAlbum() {
    const spread = document.getElementById('albumSpread');
    const imgEl = document.getElementById('albumSlideImg');
    const badgeEl = document.getElementById('albumPageBadge');
    const tagEl = document.getElementById('albumSlideTag');
    const titleEl = document.getElementById('albumSlideTitle');
    const descEl = document.getElementById('albumSlideDesc');
    const fillEl = document.getElementById('albumProgressFill');
    const prevBtn = document.getElementById('albumPrevBtn');
    const nextBtn = document.getElementById('albumNextBtn');
    const autoBtn = document.getElementById('albumAutoBtn');
    const thumbsWrap = document.getElementById('albumThumbs');

    if (!spread || !imgEl || !thumbsWrap) return;

    let currentIdx = 0;
    let autoPlay = !prefersReducedMotion;
    let timer = null;

    const getSpreads = () => {
      const edSpreads = window.RoyalEditions && window.RoyalEditions[currentEdition] && window.RoyalEditions[currentEdition].albumSpreads;
      return edSpreads || ALBUM_SPREADS;
    };

    const buildThumbs = () => {
      const spreads = getSpreads();
      thumbsWrap.innerHTML = '';
      spreads.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `album-thumb-btn${idx === 0 ? ' active' : ''}`;
        btn.setAttribute('aria-label', `Go to album page ${idx + 1}: ${item.title}`);
        btn.innerHTML = `<img src="${item.image}" alt="${item.title}" loading="lazy">`;
        btn.addEventListener('click', () => goTo(idx, idx >= currentIdx ? 1 : -1));
        thumbsWrap.appendChild(btn);
      });
    };

    const updateThumbs = () => {
      thumbsWrap.querySelectorAll('.album-thumb-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === currentIdx);
      });
    };

    const goTo = (nextIdx, direction = 1, force = false) => {
      const spreads = getSpreads();
      const newIndex = (nextIdx + spreads.length) % spreads.length;
      if (!force && newIndex === currentIdx && imgEl.dataset.initialized === 'true') return;
      currentIdx = newIndex;
      const item = spreads[currentIdx];

      const applyContent = () => {
        imgEl.src = item.image;
        imgEl.alt = item.title;
        imgEl.dataset.initialized = 'true';
        badgeEl.textContent = `Page 0${currentIdx + 1} / 0${spreads.length}`;
        tagEl.textContent = item.tag;
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
        fillEl.style.width = `${((currentIdx + 1) / spreads.length) * 100}%`;
        updateThumbs();
      };

      if (force || prefersReducedMotion || typeof window.gsap === 'undefined') {
        applyContent();
        return;
      }

      window.gsap.to(spread, {
        x: -direction * 36,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.in',
        onComplete: () => {
          applyContent();
          window.gsap.fromTo(
            spread,
            { x: direction * 36, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
          );
        }
      });
    };

    buildThumbs();
    refreshAlbumFn = () => {
      buildThumbs();
      goTo(0, 1, true);
    };

    const resetAutoTimer = () => {
      if (timer) clearInterval(timer);
      if (autoPlay) {
        timer = setInterval(() => goTo(currentIdx + 1, 1), 5200);
      }
    };

    prevBtn.addEventListener('click', () => {
      goTo(currentIdx - 1, -1);
      resetAutoTimer();
    });

    nextBtn.addEventListener('click', () => {
      goTo(currentIdx + 1, 1);
      resetAutoTimer();
    });

    autoBtn.addEventListener('click', () => {
      autoPlay = !autoPlay;
      autoBtn.setAttribute('aria-pressed', String(autoPlay));
      autoBtn.textContent = `Auto Slide: ${autoPlay ? 'On' : 'Off'}`;
      resetAutoTimer();
    });

    // Touch swipe for album
    let touchX = 0;
    spread.addEventListener('touchstart', (e) => {
      touchX = e.changedTouches[0].screenX;
    }, { passive: true });
    spread.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchX;
      if (Math.abs(diff) > 45) {
        goTo(currentIdx + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
        resetAutoTimer();
      }
    }, { passive: true });

    goTo(0, 1);
    resetAutoTimer();
  }

  /* =========================================================
     9. STYLISH GALLERY FILTERS, PRE-WEDDING & LIGHTBOX
     ========================================================= */
  function initGalleryAndLightbox() {
    const items = Array.from(document.querySelectorAll('.gallery-item'));
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const preweddingCards = document.querySelectorAll('.pw-card');
    const familyFrames = document.querySelectorAll('.family-photo-frame');
    const lightbox = document.getElementById('galleryLightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbCaption = document.getElementById('lightboxCaption');
    const btnClose = document.getElementById('lightboxClose');
    const btnPrev = document.getElementById('lightboxPrev');
    const btnNext = document.getElementById('lightboxNext');

    if (!lightbox || !lbImg) return;

    let visibleItems = items;
    let currentIndex = 0;

    // Gallery category filters
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

        items.forEach((item) => {
          const match = filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !match);
        });

        visibleItems = items.filter((item) => !item.classList.contains('is-hidden'));

        if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
          window.gsap.fromTo(
            visibleItems,
            { scale: 0.95, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power2.out' }
          );
        }
      });
    });

    const showSlide = (idx) => {
      if (!visibleItems.length) return;
      currentIndex = (idx + visibleItems.length) % visibleItems.length;
      const item = visibleItems[currentIndex];
      const img = item.querySelector('img');
      const title = item.querySelector('figcaption span')?.textContent || '';
      const sub = item.querySelector('figcaption small')?.textContent || '';

      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = sub ? `${title} — ${sub}` : title;
    };

    const openLightboxWithCustom = (src, alt, caption) => {
      lbImg.src = src;
      lbImg.alt = alt;
      lbCaption.textContent = caption;
      lightbox.hidden = false;
      if (lenisInstance) lenisInstance.stop();
      btnClose.focus();
    };

    const openLightbox = (idx) => {
      showSlide(idx);
      lightbox.hidden = false;
      if (lenisInstance) lenisInstance.stop();
      btnClose.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      if (lenisInstance && !document.body.classList.contains('intro-locked')) lenisInstance.start();
    };

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const idx = visibleItems.indexOf(item);
        openLightbox(idx >= 0 ? idx : 0);
      });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = visibleItems.indexOf(item);
          openLightbox(idx >= 0 ? idx : 0);
        }
      });
    });

    preweddingCards.forEach((pwCard) => {
      pwCard.addEventListener('click', () => {
        const img = pwCard.querySelector('img');
        const title = pwCard.querySelector('h3')?.textContent || '';
        const chapter = pwCard.querySelector('.pw-chapter')?.textContent || '';
        openLightboxWithCustom(img.src, img.alt, `${chapter} — ${title}`);
      });
    });

    familyFrames.forEach((frame) => {
      frame.addEventListener('click', () => {
        const img = frame.querySelector('img');
        const caption = frame.querySelector('.family-photo-caption')?.textContent || img.alt;
        openLightboxWithCustom(img.src, img.alt, caption);
      });
    });

    btnClose.addEventListener('click', closeLightbox);
    btnPrev.addEventListener('click', () => showSlide(currentIndex - 1));
    btnNext.addEventListener('click', () => showSlide(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
    });

    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) showSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
    }, { passive: true });
  }

  /* =========================================================
     10. RSVP FORM & BACKEND-READY STORAGE ADAPTER
     ========================================================= */
  const RSVPService = {
    async submit(payload) {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.RSVP) || '[]');
      existing.push(payload);
      localStorage.setItem(STORAGE_KEYS.RSVP, JSON.stringify(existing));

      if (GOOGLE_SHEETS_WEBHOOK_URL) {
        await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }
      return payload;
    }
  };

  function initRSVPForm() {
    const form = document.getElementById('rsvpForm');
    const confirmBox = document.getElementById('rsvpConfirmation');
    const summaryText = document.getElementById('rsvpSummaryText');
    const resetBtn = document.getElementById('rsvpResetBtn');
    if (!form || !confirmBox) return;

    const showConfirmation = (data) => {
      form.hidden = true;
      confirmBox.hidden = false;
      summaryText.textContent = `Thank you, ${data.guestName}! We are overjoyed to welcome you in Udaipur and receive your heartfelt blessings.`;

      if (window.RoyalPetals) {
        const rect = confirmBox.getBoundingClientRect();
        window.RoyalPetals.showerAt(rect.left + rect.width / 2, rect.top + 80, 14);
      }
    };

    const clearErrors = () => {
      form.querySelectorAll('.field-error').forEach((el) => { el.textContent = ''; });
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();

      const guestName = document.getElementById('rsvpName').value.trim();
      const phone = document.getElementById('rsvpPhone').value.trim();
      const message = document.getElementById('rsvpMessage').value.trim();

      let valid = true;

      if (guestName.length < 2) {
        document.getElementById('errRsvpName').textContent = 'Please enter your name.';
        valid = false;
      }
      if (phone.replace(/[^\d]/g, '').length < 7) {
        document.getElementById('errRsvpPhone').textContent = 'Please provide a valid phone number.';
        valid = false;
      }

      if (!valid) return;

      const payload = {
        guestName,
        phone,
        message,
        submittedAt: new Date().toISOString()
      };

      await RSVPService.submit(payload);
      showConfirmation(payload);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        clearErrors();
        confirmBox.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* =========================================================
     11. WEDDING WISHES WALL
     ========================================================= */
  const SAMPLE_WISHES = [
    {
      name: 'Maharani Gayatri & Family',
      message: 'May your union be blessed with eternal harmony, warmth, and the timeless grace of Udaipur. Wishing Shaurya and Meera a lifetime of love.',
      date: '14 Nov 2026'
    },
    {
      name: 'Rohan & Ananya Sharma',
      message: 'Counting down the days until the Sangeet dance floor! Cannot wait to celebrate two of our favorite souls.',
      date: '22 Nov 2026'
    },
    {
      name: 'Dr. Kavita & Arjun Mehta',
      message: 'From college chai breaks to the royal mandap—your love story inspires everyone around you. Shubh Vivah!',
      date: '01 Dec 2026'
    }
  ];

  function createWishCardElement(wish) {
    const card = document.createElement('article');
    card.className = 'wish-card';

    const quote = document.createElement('div');
    quote.className = 'wish-quote-mark';
    quote.setAttribute('aria-hidden', 'true');
    quote.textContent = '“';

    const text = document.createElement('p');
    text.className = 'wish-text';
    text.textContent = wish.message;

    const meta = document.createElement('div');
    meta.className = 'wish-meta';

    const author = document.createElement('span');
    author.className = 'wish-author';
    author.textContent = wish.name;

    const date = document.createElement('span');
    date.className = 'wish-date';
    date.textContent = wish.date;

    meta.append(author, date);
    card.append(quote, text, meta);
    return card;
  }

  function initWishesSection() {
    const grid = document.getElementById('wishesGrid');
    const form = document.getElementById('wishForm');
    if (!grid || !form) return;

    const renderAllWishes = () => {
      const edWishes = window.RoyalEditions && window.RoyalEditions[currentEdition] && window.RoyalEditions[currentEdition].sampleWishes;
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHES) || '[]');
      const allWishes = [...saved, ...(edWishes || SAMPLE_WISHES)];
      grid.innerHTML = '';
      allWishes.forEach((wish) => grid.appendChild(createWishCardElement(wish)));
    };

    refreshWishesFn = renderAllWishes;
    renderAllWishes();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('wishName');
      const msgInput = document.getElementById('wishMessage');
      const errName = document.getElementById('errWishName');
      const errMsg = document.getElementById('errWishMessage');

      errName.textContent = '';
      errMsg.textContent = '';

      const name = nameInput.value.trim();
      const message = msgInput.value.trim();
      let valid = true;

      if (name.length < 2) {
        errName.textContent = 'Please enter your name.';
        valid = false;
      }
      if (message.length < 4) {
        errMsg.textContent = 'Please write a short wedding wish.';
        valid = false;
      }
      if (!valid) return;

      const formattedDate = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });

      const newWish = { name, message, date: formattedDate };
      const currentSaved = JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHES) || '[]');
      currentSaved.unshift(newWish);
      localStorage.setItem(STORAGE_KEYS.WISHES, JSON.stringify(currentSaved));

      const cardEl = createWishCardElement(newWish);
      grid.prepend(cardEl);

      if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
        window.gsap.from(cardEl, { y: 24, opacity: 0, scale: 0.96, duration: 0.55, ease: 'power3.out' });
      }

      if (window.RoyalPetals) {
        const rect = form.getBoundingClientRect();
        window.RoyalPetals.showerAt(rect.left + rect.width / 2, rect.top + 40, 12);
      }

      form.reset();
    });
  }

  /* =========================================================
     11B. NAVBAR FLIPABLE ALBUM LOCK ICON SYNC
     ========================================================= */
  function initAfterWeddingVault() {
    const store = window.RoyalAlbumStore;
    const navLockIcon = document.getElementById('navAlbumLockIcon');
    if (!store || !navLockIcon) return;

    const syncLockIcon = () => {
      navLockIcon.textContent = store.isGuestUnlocked() ? '📖' : '🔒';
    };

    window.addEventListener('storage', syncLockIcon);
    syncLockIcon();
  }

  /* =========================================================
     11C. EDITION SWITCHER (HINDU MAROON/GOLD vs MUSLIM EMERALD/SILVER)
     ========================================================= */
  function updateRibbonSvgColors(editionId) {
    const isMuslim = editionId === 'muslim';
    const isChristian = editionId === 'christian';
    let stopsH;
    let trimStops;

    if (isMuslim) {
      stopsH = ['#032219', '#09523d', '#147a5e', '#084735', '#021912'];
      trimStops = ['#94a3b8', '#f8fafc', '#94a3b8'];
    } else if (isChristian) {
      stopsH = ['#e6dcc8', '#ffffff', '#fffdf9', '#f5ede0', '#dfd2b8'];
      trimStops = ['#b88a44', '#f3dfa2', '#b88a44'];
    } else {
      stopsH = ['#4e0914', '#9e1e33', '#c9364e', '#8b172a', '#440711'];
      trimStops = ['#b88a44', '#f5e6c4', '#b88a44'];
    }

    ['silkMaroonH', 'silkMaroonV'].forEach((gradId) => {
      const grad = document.getElementById(gradId);
      if (!grad) return;
      grad.querySelectorAll('stop').forEach((stop, i) => {
        if (stopsH[i]) stop.setAttribute('stop-color', stopsH[i]);
      });
    });

    const trimGrad = document.getElementById('goldTrim');
    if (trimGrad) {
      trimGrad.querySelectorAll('stop').forEach((stop, i) => {
        if (trimStops[i]) stop.setAttribute('stop-color', trimStops[i]);
      });
    }

    const tailStroke = isMuslim ? '#cbd5e1' : '#d4af37';
    const tl = document.getElementById('ribbonTailLeftPath');
    const tr = document.getElementById('ribbonTailRightPath');
    if (tl) tl.setAttribute('stroke', tailStroke);
    if (tr) tr.setAttribute('stroke', tailStroke);
  }

  function applyWeddingEdition(editionId) {
    if (!window.RoyalEditions) return;
    const id = editionId === 'muslim' || editionId === 'christian' ? editionId : 'hindu';
    const data = window.RoyalEditions[id];
    if (!data) return;

    currentEdition = id;
    localStorage.setItem(STORAGE_KEYS.EDITION, id);
    document.body.classList.toggle('edition-muslim', id === 'muslim');
    document.body.classList.toggle('edition-christian', id === 'christian');
    document.title = data.title;

    // Update switcher button states
    document.querySelectorAll('.edition-btn, .nav-ed-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.edition === id);
    });

    // Update SVG ribbon, particles, and petals
    updateRibbonSvgColors(id);
    if (window.RoyalParticles && typeof window.RoyalParticles.setPalette === 'function') {
      window.RoyalParticles.setPalette(id);
    }
    if (window.RoyalPetals && typeof window.RoyalPetals.setEdition === 'function') {
      window.RoyalPetals.setEdition(id);
    }

    // Update text nodes
    const setText = (elId, txt) => {
      const el = document.getElementById(elId);
      if (el) el.textContent = txt;
    };

    setText('introKicker', data.introKicker);
    setText('introSubPrefix', data.introSubPrefix);
    setText('introCoupleDisplay', data.coupleDisplay);
    setText('ecBlessing', data.cardBlessing);
    setText('ecNames', data.coupleDisplay);
    setText('sealMonogram', data.monogram);
    setText('navMonogram', data.monogram);
    setText('heroInvocation', data.heroInvocation);
    setText('heroGroomName', data.groom);
    setText('heroBrideName', data.bride);
    setText('heroTagline', data.heroTagline);
    setText('storySubtitle', data.storySubtitle);
    setText('footerKicker', data.footerKicker);
    setText('footerNames', data.coupleDisplay);

    const heroBgImg = document.getElementById('heroBgImg');
    if (heroBgImg) heroBgImg.src = data.heroBg;

    // Update Love Story timeline photos & text
    const storyItems = document.querySelectorAll('#loveTimeline .timeline-item');
    data.stories.forEach((story, idx) => {
      const item = storyItems[idx];
      if (!item) return;
      const img = item.querySelector('.timeline-media img');
      const year = item.querySelector('.timeline-year');
      const h3 = item.querySelector('.timeline-body h3');
      const p = item.querySelector('.timeline-body p');
      if (img && story.image) {
        img.src = story.image;
        img.alt = story.title;
      }
      if (year && story.year) year.textContent = story.year;
      if (h3) h3.textContent = story.title;
      if (p) p.textContent = story.desc;
    });

    // Update Pre-Wedding Showcase photos & captions
    if (data.prewedding) {
      const pwCards = document.querySelectorAll('.prewedding-showcase .pw-card');
      data.prewedding.forEach((pw, idx) => {
        const card = pwCards[idx];
        if (!card) return;
        const img = card.querySelector('.pw-media img');
        const chap = card.querySelector('.pw-chapter');
        const h3 = card.querySelector('.pw-caption h3');
        const p = card.querySelector('.pw-caption p');
        if (img && pw.image) {
          img.src = pw.image;
          img.alt = pw.title;
        }
        if (chap) chap.textContent = pw.chapter;
        if (h3) h3.textContent = pw.title;
        if (p) p.textContent = pw.desc;
      });
    }

    // Update Family crests & all 8 family photos
    const brideCard = document.querySelector('.family-crest-card[data-side="bride"]');
    const groomCard = document.querySelector('.family-crest-card[data-side="groom"]');
    const updateFamilySide = (cardEl, badge, clan, origin, members, photos) => {
      if (!cardEl) return;
      const badgeEl = cardEl.querySelector('.family-badge');
      const h3El = cardEl.querySelector('.family-crest-header h3');
      const origEl = cardEl.querySelector('.family-origin');
      if (badgeEl) badgeEl.textContent = badge;
      if (h3El) h3El.textContent = clan;
      if (origEl) origEl.textContent = origin;

      if (photos) {
        const frames = cardEl.querySelectorAll('.family-photo-frame');
        photos.forEach((ph, idx) => {
          const frame = frames[idx];
          if (!frame) return;
          const img = frame.querySelector('img');
          const cap = frame.querySelector('.family-photo-caption');
          if (img) {
            img.src = ph.src;
            img.alt = ph.caption;
          }
          if (cap) cap.textContent = ph.caption;
        });
      }

      const pills = cardEl.querySelectorAll('.member-pill');
      members.forEach(([name, role], idx) => {
        if (!pills[idx]) return;
        const s = pills[idx].querySelector('strong');
        const sp = pills[idx].querySelector('span');
        if (s) s.textContent = name;
        if (sp) sp.textContent = role;
      });
    };

    updateFamilySide(brideCard, data.families.brideBadge, data.families.brideClan, data.families.brideOrigin, data.families.brideMembers, data.families.bridePhotos);
    updateFamilySide(groomCard, data.families.groomBadge, data.families.groomClan, data.families.groomOrigin, data.families.groomMembers, data.families.groomPhotos);

    // Update Stylish Gallery items
    if (data.galleryItems) {
      const galItems = document.querySelectorAll('#masonryGallery .gallery-item');
      data.galleryItems.forEach((g, idx) => {
        const el = galItems[idx];
        if (!el) return;
        const img = el.querySelector('img');
        const span = el.querySelector('figcaption span');
        const small = el.querySelector('figcaption small');
        if (img && g.image) {
          img.src = g.image;
          img.alt = g.title;
        }
        if (span) span.textContent = g.title;
        if (small) small.textContent = g.sub;
      });
    }

    // Update Signature Event Cards
    const eventCards = document.querySelectorAll('.events-grid .event-card');
    data.events.forEach((ev, idx) => {
      const card = eventCards[idx];
      if (!card) return;
      const pill = card.querySelector('.event-theme-pill');
      const h3 = card.querySelector('.event-content h3');
      const desc = card.querySelector('.event-desc');
      if (pill) pill.textContent = ev.theme;
      if (h3) h3.textContent = ev.title;
      if (desc) desc.textContent = ev.desc;
    });

    if (typeof refreshAlbumFn === 'function') refreshAlbumFn();
    if (typeof refreshFunctionsFn === 'function') refreshFunctionsFn();
    if (typeof refreshWishesFn === 'function') refreshWishesFn();
  }

  function initEditionSwitcher() {
    const params = new URLSearchParams(window.location.search);
    const urlEd = params.get('edition');
    const savedEd = localStorage.getItem(STORAGE_KEYS.EDITION);
    const valid = (v) => v === 'muslim' || v === 'hindu' || v === 'christian';
    const initialEd = valid(urlEd) ? urlEd : (valid(savedEd) ? savedEd : 'hindu');

    document.querySelectorAll('.edition-btn, .nav-ed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyWeddingEdition(btn.dataset.edition);
      });
    });

    applyWeddingEdition(initialEd);
  }

  /* =========================================================
     12. BOOTSTRAP
     ========================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.initRoyalLotties === 'function') window.initRoyalLotties();
    initCardTilts();
    initSmoothScroll();
    initHeaderAndMobileNav();
    initEnvelopeIntro();
    initScrollAnimations();
    initCountdown();
    initFamilyTabs();
    initFunctionsReveal();
    initWeddingAlbum();
    initAfterWeddingVault();
    initGalleryAndLightbox();
    initRSVPForm();
    initWishesSection();
    initEditionSwitcher();
  });
})(window, document);
