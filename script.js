/**
 * Rohith M A — Visual Designer Portfolio Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when clicking any nav link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll for hero scroll buttons and anchor links (accounting for header height)
  const scrollTriggers = document.querySelectorAll('.hero-scroll-chevrons, .scroll-link, a[href^="#"]');
  scrollTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const href = trigger.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('.site-header')?.offsetHeight || 72;
          const getTargetTop = () => target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          const initialTop = getTargetTop();
          window.scrollTo({
            top: initialTop,
            behavior: 'smooth'
          });
          // Re-align cleanly once smooth scroll finishes in case lazy media adjusted layout
          let settleTimer;
          const onScrollEnd = () => {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
              const drift = Math.abs(target.getBoundingClientRect().top - headerHeight);
              if (drift > 24) {
                window.scrollTo({ top: getTargetTop(), behavior: 'instant' });
              }
              window.removeEventListener('scrollend', onScrollEnd);
            }, 60);
          };
          window.addEventListener('scrollend', onScrollEnd, { once: true });
        }
      }
    });
  });

  // Play branding slide videos only while visible in viewport to prevent scroll/decoder stalls
  const brandingVideos = document.querySelectorAll('.branding-slide-video');
  if (brandingVideos.length) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const vid = entry.target;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      });
    }, { threshold: 0.15 });
    brandingVideos.forEach(v => videoObserver.observe(v));
  }

  // ==========================================================================
  // Slow Top Reveal Animation Observer
  // ==========================================================================
  const revealElements = document.querySelectorAll('.slow-top-reveal');
  if (revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ==========================================================================
  // Liquid Text Effect: Dynamic Cursor-Follow Specular Glare & 3D Depth
  // ==========================================================================
  const heroSection = document.getElementById('hero');
  const liquidTexts = document.querySelectorAll('.liquid-text-white, .liquid-text-red');
  const folioHeadline = document.querySelector('.hero-folio-headline');

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const xRatio = (e.clientX - rect.left) / rect.width;
      const yRatio = (e.clientY - rect.top) / rect.height;

      const posX = (xRatio * 100).toFixed(1);
      const posY = (yRatio * 100).toFixed(1);

      // Slide specular liquid reflection across the letterforms
      liquidTexts.forEach(el => {
        el.style.backgroundPosition = `${posX}% ${posY}%`;
      });

      // Subtle 3D floating perspective on the central headline
      if (folioHeadline) {
        const tiltX = ((yRatio - 0.5) * -7).toFixed(2);
        const tiltY = ((xRatio - 0.5) * 7).toFixed(2);
        folioHeadline.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.01)`;
      }
    });

    heroSection.addEventListener('mouseleave', () => {
      liquidTexts.forEach(el => {
        el.style.backgroundPosition = '';
      });
      if (folioHeadline) {
        folioHeadline.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
      }
    });
  }

  // ==========================================================================
  // Apple iOS Liquid Glass: Dynamic Specular Reflection & 3D Tilt Physics
  // ==========================================================================
  const glassElements = document.querySelectorAll('.liquid-glass, .liquid-glass-btn, .site-header');

  glassElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update cursor coordinate variables for dynamic specular reflection
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);

      // Apply subtle Apple 3D glass tilt for cards, directory rows and capsules
      if (el.classList.contains('contact-card') || el.classList.contains('directory-item') || el.classList.contains('content-card')) {
        const tiltX = ((y / rect.height) - 0.5) * -4;
        const tiltY = ((x / rect.width) - 0.5) * 4;
        el.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
      }
    });

    el.addEventListener('mouseleave', () => {
      if (el.classList.contains('contact-card') || el.classList.contains('directory-item') || el.classList.contains('content-card')) {
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      }
    });
  });

  // ==========================================================================
  // Content Cards — Cursor-Following Red Glow
  // ==========================================================================
  const contentCards = document.querySelectorAll('.content-card');

  contentCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
      const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
      card.style.setProperty('--card-mouse-x', `${x}%`);
      card.style.setProperty('--card-mouse-y', `${y}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--card-mouse-x', '50%');
      card.style.setProperty('--card-mouse-y', '50%');
    });
  });

  // ==========================================================================
  // Logo Boxes — Cursor-Following Red Glow
  // ==========================================================================
  const logoBoxes = document.querySelectorAll('.logo-box');

  logoBoxes.forEach(box => {
    box.addEventListener('mousemove', (e) => {
      const rect = box.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
      const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
      box.style.setProperty('--logo-mx', `${x}%`);
      box.style.setProperty('--logo-my', `${y}%`);
    });

    box.addEventListener('mouseleave', () => {
      box.style.setProperty('--logo-mx', '50%');
      box.style.setProperty('--logo-my', '50%');
    });
  });

  // ==========================================================================
  // Content Category Filter Tabs (Branding, Social, Printables, AI Video)
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-tab-btn');

  if (filterButtons.length && contentCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedCategory = btn.getAttribute('data-category');

        contentCards.forEach(card => {
          const discipline = card.getAttribute('data-discipline');
          if (selectedCategory === 'all' || discipline === selectedCategory) {
            card.classList.remove('is-hidden');
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            setTimeout(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 30);
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  // Active Navigation Observer on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // ==========================================================================
  // Creatives Lightbox Preview
  // ==========================================================================
  const lightbox = document.getElementById('creativeLightbox');
  const lightboxImg = document.getElementById('creativeLightboxImg');
  const lightboxClose = document.getElementById('creativeLightboxClose');

  if (lightbox && lightboxImg) {
    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
    };

    document.addEventListener('click', (e) => {
      const tile = e.target.closest('.creative-tile, .tshirt-item');
      if (tile) {
        const img = tile.querySelector('img');
        if (img && img.src) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || 'Creative Design';
          lightbox.classList.add('is-open');
          lightbox.setAttribute('aria-hidden', 'false');
        }
        return;
      }
      if (e.target === lightbox || e.target === lightboxClose) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  // ==========================================================================
  // Certificates Spotlight Carousel (Move & Grow Reaching Left-Center Spot)
  // ==========================================================================
  const certStages = document.querySelectorAll('[data-cert-stage]');
  if (certStages.length) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const CERT_ASPECT = 7087 / 5086;

    const getCardWidth = (u, smallW, bigW) => {
      if (Math.abs(u) >= 1) return smallW;
      const bell = 0.5 * (1 + Math.cos(Math.PI * u));
      return smallW + (bigW - smallW) * bell;
    };

    certStages.forEach(stage => {
      const cards = Array.from(stage.querySelectorAll('.certificate-card'));
      const count = cards.length;
      if (!count) return;

      let stageW = 0;
      let stageH = 0;
      let spotX = 0;
      let smallW = 0;
      let bigW = 0;
      let gap = 0;

      let phase = 0;
      let glideTarget = null;
      let isVisible = true;
      let isHoveringCard = false;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartPhase = 0;
      let dragMoved = false;
      let lastTime = 0;
      let rafId = 0;

      const cardOffsets = new Float32Array(count);

      const measure = () => {
        stageW = stage.clientWidth;
        stageH = stage.clientHeight;
        if (!stageW || !stageH) return;

        let spotRatio = 0.315;
        let smallRatio = 0.20;
        let bigRatio = 0.45;
        let gapRatio = 0.025;

        if (stageW < 640) {
          spotRatio = 0.50;
          smallRatio = 0.32;
          bigRatio = 0.72;
          gapRatio = 0.04;
        } else if (stageW < 900) {
          spotRatio = 0.36;
          smallRatio = 0.23;
          bigRatio = 0.52;
          gapRatio = 0.03;
        }

        spotX = stageW * spotRatio;
        gap = stageW * gapRatio;
        bigW = stageW * bigRatio;
        smallW = stageW * smallRatio;

        // Preserve vertical breathing room on tall/wide viewports
        const maxBigW = stageH * 0.72 * CERT_ASPECT;
        if (bigW > maxBigW) {
          const shrink = maxBigW / bigW;
          bigW *= shrink;
          smallW *= shrink;
        }

        stage.style.setProperty('--cert-big-w', `${bigW.toFixed(2)}px`);
      };

      const render = () => {
        if (!stageW || !bigW) return;

        const normPhase = ((phase % count) + count) % count;
        const k = Math.floor(normPhase);
        const f = normPhase - k;
        const halfNeg = -Math.floor((count - 1) / 2);
        const halfPos = Math.ceil((count - 1) / 2);

        const slotCount = halfPos - halfNeg + 1;
        const widths = new Float32Array(slotCount);
        const centers = new Float32Array(slotCount);
        const indices = new Int32Array(slotCount);
        const uValues = new Float32Array(slotCount);

        for (let s = 0; s < slotCount; s++) {
          const m = halfNeg + s;
          const idx = ((k + m) % count + count) % count;
          const u = m - f;
          indices[s] = idx;
          uValues[s] = u;
          widths[s] = getCardWidth(u, smallW, bigW);
        }

        const zeroSlot = -halfNeg; // m = 0
        const oneSlot = zeroSlot + 1; // m = 1
        const anchorDist = 0.5 * (widths[zeroSlot] + widths[oneSlot]) + gap;
        centers[zeroSlot] = spotX - f * anchorDist;
        centers[oneSlot] = centers[zeroSlot] + anchorDist;

        for (let s = oneSlot + 1; s < slotCount; s++) {
          centers[s] = centers[s - 1] + 0.5 * (widths[s - 1] + widths[s]) + gap;
        }
        for (let s = zeroSlot - 1; s >= 0; s--) {
          centers[s] = centers[s + 1] - 0.5 * (widths[s] + widths[s + 1]) - gap;
        }

        for (let s = 0; s < slotCount; s++) {
          const idx = indices[s];
          const u = uValues[s];
          const w = widths[s];
          const cx = centers[s];
          const card = cards[idx];
          cardOffsets[idx] = u;

          const offscreen = (cx + w * 0.5 < -120) || (cx - w * 0.5 > stageW + 120);
          if (offscreen) {
            card.style.visibility = 'hidden';
            card.style.pointerEvents = 'none';
            card.classList.remove('is-spotlight');
            continue;
          }

          const scale = w / bigW;
          const tx = cx - bigW * 0.5;
          const isSpot = Math.abs(u) < 0.25;
          const z = Math.round(10 + 20 * Math.max(0, 1 - Math.abs(u)));

          card.style.visibility = 'visible';
          card.style.pointerEvents = 'auto';
          card.style.zIndex = String(z);
          card.style.transform = `translate3d(${tx.toFixed(2)}px, -50%, 0) scale(${scale.toFixed(4)})`;
          card.classList.toggle('is-spotlight', isSpot);
        }
      };

      const tick = (now) => {
        rafId = 0;
        if (!lastTime) lastTime = now;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const lightboxOpen = lightbox && lightbox.classList.contains('is-open');

        if (glideTarget !== null && !isDragging) {
          const diff = glideTarget - phase;
          if (Math.abs(diff) < 0.002) {
            phase = glideTarget;
            glideTarget = null;
          } else {
            phase += diff * Math.min(1, dt * 6.5);
          }
        } else if (!isDragging && !isHoveringCard && !lightboxOpen && !prefersReducedMotion.matches) {
          phase += dt * 0.24;
        }

        render();

        if (isVisible) {
          rafId = requestAnimationFrame(tick);
        } else {
          lastTime = 0;
        }
      };

      const startLoop = () => {
        if (!rafId && isVisible) {
          lastTime = 0;
          rafId = requestAnimationFrame(tick);
        }
      };

      // Observe visibility to avoid offscreen animation work
      if ('IntersectionObserver' in window) {
        const stageObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              measure();
              render();
              startLoop();
            } else if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
          });
        }, { threshold: 0.02 });
        stageObserver.observe(stage);
      }

      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => {
          measure();
          render();
        });
        ro.observe(stage);
      } else {
        window.addEventListener('resize', () => {
          measure();
          render();
        });
      }

      // Pause gently only when actively pointing over a card
      stage.addEventListener('pointermove', (e) => {
        if (isDragging) return;
        isHoveringCard = Boolean(e.target.closest('.certificate-card'));
      });
      stage.addEventListener('pointerleave', () => {
        isHoveringCard = false;
      });

      // Pointer drag scrubbing
      stage.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        isDragging = true;
        dragMoved = false;
        glideTarget = null;
        dragStartX = e.clientX;
        dragStartPhase = phase;
        stage.classList.add('is-dragging');
        if (stage.setPointerCapture) {
          try { stage.setPointerCapture(e.pointerId); } catch (_) {}
        }
      });

      stage.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStartX;
        if (Math.abs(dx) > 6) dragMoved = true;
        const stepPx = Math.max(120, smallW + gap);
        phase = dragStartPhase - dx / stepPx;
        render();
      });

      const endDrag = (e) => {
        if (!isDragging) return;
        isDragging = false;
        stage.classList.remove('is-dragging');
        if (stage.releasePointerCapture && e.pointerId !== undefined) {
          try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
        }
      };

      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);

      // Click side certificate to glide it to spotlight; click spotlight to zoom
      cards.forEach((card, idx) => {
        card.addEventListener('click', () => {
          if (dragMoved) {
            dragMoved = false;
            return;
          }
          const u = cardOffsets[idx];
          if (Math.abs(u) < 0.25) {
            const img = card.querySelector('img');
            if (lightbox && lightboxImg && img && img.src) {
              lightboxImg.src = img.src;
              lightboxImg.alt = img.alt || 'Certificate Design';
              lightbox.classList.add('is-open');
              lightbox.setAttribute('aria-hidden', 'false');
            }
          } else {
            glideTarget = phase + u;
          }
        });
      });

      // Keyboard navigation when stage is focused
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          glideTarget = Math.round((glideTarget ?? phase) + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          glideTarget = Math.round((glideTarget ?? phase) - 1);
        }
      });

      measure();
      render();
      startLoop();
    });
  }

  // ==========================================================================
  // Instagram Feed Grid Presentation Deck
  // ==========================================================================
  const feedDecks = document.querySelectorAll('[data-feed-deck]');
  if (feedDecks.length) {
    feedDecks.forEach(deck => {
      const viewport = deck.querySelector('.feed-deck-viewport');
      const track = deck.querySelector('.feed-deck-track');
      const slides = Array.from(deck.querySelectorAll('.feed-slide'));
      const prevBtn = deck.querySelector('[data-feed-prev]');
      const nextBtn = deck.querySelector('[data-feed-next]');
      const tabsWrap = deck.querySelector('.feed-deck-tabs');
      const tabs = Array.from(deck.querySelectorAll('[data-feed-goto]'));
      const counter = deck.querySelector('[data-feed-counter]');

      if (!track || !slides.length) return;

      let currentIndex = 0;
      const total = slides.length;
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swiping = false;
      let swipeMoved = false;

      const goTo = (nextIdx, scrollTab = true) => {
        currentIndex = ((nextIdx % total) + total) % total;
        track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

        tabs.forEach((tab, idx) => {
          const active = idx === currentIndex;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
          if (active && scrollTab && tabsWrap) {
            const targetLeft = tab.offsetLeft - (tabsWrap.clientWidth - tab.clientWidth) * 0.5;
            tabsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
          }
        });

        if (counter) {
          const pad = (n) => String(n).padStart(2, '0');
          counter.textContent = `${pad(currentIndex + 1)} / ${pad(total)}`;
        }
      };

      if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const idx = Number(tab.getAttribute('data-feed-goto'));
          if (!Number.isNaN(idx)) goTo(idx);
        });
      });

      deck.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goTo(currentIndex + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goTo(currentIndex - 1);
        }
      });

      if (viewport) {
        viewport.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 || e.target.closest('.feed-nav-btn')) return;
          swiping = true;
          swipeMoved = false;
          swipeStartX = e.clientX;
          swipeStartY = e.clientY;
        });

        viewport.addEventListener('pointermove', (e) => {
          if (!swiping) return;
          const dx = e.clientX - swipeStartX;
          const dy = e.clientY - swipeStartY;
          if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
            swipeMoved = true;
          }
        });

        const endSwipe = (e) => {
          if (!swiping) return;
          swiping = false;
          const dx = e.clientX - swipeStartX;
          const dy = e.clientY - swipeStartY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
          }
        };

        viewport.addEventListener('pointerup', endSwipe);
        viewport.addEventListener('pointercancel', () => { swiping = false; });
      }

      // Open clicked Instagram post image in lightbox
      deck.addEventListener('click', (e) => {
        const mediaBtn = e.target.closest('.ig-post-media');
        if (!mediaBtn) return;
        if (swipeMoved) {
          swipeMoved = false;
          return;
        }
        const img = mediaBtn.querySelector('img');
        if (lightbox && lightboxImg && img && img.src) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || 'Instagram Grid Post';
          lightbox.classList.add('is-open');
          lightbox.setAttribute('aria-hidden', 'false');
        }
      });

      goTo(0, false);
    });
  }

  // ==========================================================================
  // 3D Floating Instagram Carousels Showcase (Orbiting Cards + Tilted Phone)
  // ==========================================================================
  const c3dShowcases = document.querySelectorAll('[data-c3d-showcase]');
  if (c3dShowcases.length) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const BASE = 'assets/images/portfolio workssssss/carousals';

    const C3D_PROJECTS = [
      {
        handle: 'serenicheacademy',
        loc: 'Kochi, Kerala',
        avatar: 'SA',
        likes: '342 likes',
        caption: 'First Step — School Mental Health Programme.',
        aspect: '4 / 5',
        theme: {
          top: '#140626',
          mid: '#4a1887',
          base: '#8a5220',
          glow: 'rgba(168, 85, 247, 0.42)',
          floor: 'rgba(234, 165, 50, 0.45)'
        },
        slides: [1, 2, 3, 4, 5, 6, 7, 8].map(n => `${BASE}/program carousal 1/${n}.png`)
      },
      {
        handle: 'serenicheacademy',
        loc: 'Pop Culture Carousel',
        avatar: 'SA',
        likes: '289 likes',
        caption: 'Storytelling psychology series — swipe through.',
        aspect: '4 / 5',
        theme: {
          top: '#160829',
          mid: '#5a1ea6',
          base: '#7a4526',
          glow: 'rgba(147, 51, 234, 0.44)',
          floor: 'rgba(245, 158, 11, 0.4)'
        },
        slides: [1, 2, 3, 4, 5].map(n => `${BASE}/carousal skitzo/${n}.jpg`)
      },
      {
        handle: 'serenicheacademy',
        loc: 'World Mental Health Day',
        avatar: 'SA',
        likes: '264 likes',
        caption: 'Mental Health for All — public awareness recap.',
        aspect: '3 / 4',
        theme: {
          top: '#1a0826',
          mid: '#4d1f6e',
          base: '#8c4b23',
          glow: 'rgba(192, 132, 252, 0.36)',
          floor: 'rgba(234, 148, 60, 0.45)'
        },
        slides: [1, 2, 3, 4].map(n => `${BASE}/new carousal academy/Artboard ${n}.png`)
      },
      {
        handle: 'meducareservices',
        loc: 'Independence Day',
        avatar: 'MS',
        likes: '198 likes',
        caption: 'What is FREEDOM? — 8-slide editorial series.',
        aspect: '1 / 1',
        theme: {
          top: '#071a10',
          mid: '#145230',
          base: '#8f4719',
          glow: 'rgba(34, 197, 94, 0.32)',
          floor: 'rgba(249, 115, 22, 0.42)'
        },
        slides: [1, 2, 3, 4, 5, 6, 7].map(n => `${BASE}/New folder/Artboard ${n}.png`).concat([`${BASE}/New folder/Artboard 8.jpg`])
      },
      {
        handle: 'serenicheacademy',
        loc: 'Academy Convocation',
        avatar: 'SA',
        likes: '315 likes',
        caption: 'A Milestone of Growth — celebrating our learners.',
        aspect: '4 / 5',
        theme: {
          top: '#170728',
          mid: '#541b94',
          base: '#9a6829',
          glow: 'rgba(168, 85, 247, 0.4)',
          floor: 'rgba(245, 196, 81, 0.45)'
        },
        slides: [1, 2, 3, 4].map(n => `${BASE}/program carousal/Artboard ${n}.png`)
      }
    ];

    // Orbital keyframes matching reference composition: d in [-3.5 .. +3.5]
    const ORBIT_KEYS = [
      { d: -3.5, x: -46, y: -6,  s: 0.36, ry: 68,  rz: -11, z: 0, op: 0 },
      { d: -3.0, x: -38, y: -4,  s: 0.50, ry: 56,  rz: -9,  z: 1, op: 0.92 },
      { d: -2.0, x: -20, y: -17, s: 0.66, ry: 24,  rz: -4,  z: 2, op: 0.96 },
      { d: -1.0, x: -24, y: 11,  s: 0.92, ry: 26,  rz: -5,  z: 8, op: 1 },
      { d:  0.0, x:   0, y:  2,  s: 0.72, ry:  0,  rz: -6.5,z: 3, op: 0 },
      { d:  1.0, x:  24, y:  9,  s: 0.92, ry: -26, rz:  4,  z: 8, op: 1 },
      { d:  2.0, x:  20, y: -18, s: 0.66, ry: -22, rz:  2,  z: 2, op: 0.96 },
      { d:  3.0, x:  38, y: -8,  s: 0.50, ry: -56, rz:  7,  z: 1, op: 0.92 },
      { d:  3.5, x:  46, y: -10, s: 0.36, ry: -68, rz:  9,  z: 0, op: 0 }
    ];

    const sampleOrbit = (d) => {
      if (d <= ORBIT_KEYS[0].d) return ORBIT_KEYS[0];
      const last = ORBIT_KEYS[ORBIT_KEYS.length - 1];
      if (d >= last.d) return last;
      for (let i = 0; i < ORBIT_KEYS.length - 1; i++) {
        const a = ORBIT_KEYS[i];
        const b = ORBIT_KEYS[i + 1];
        if (d >= a.d && d <= b.d) {
          const t = (d - a.d) / (b.d - a.d);
          const ease = t * t * (3 - 2 * t);
          return {
            x: a.x + (b.x - a.x) * ease,
            y: a.y + (b.y - a.y) * ease,
            s: a.s + (b.s - a.s) * ease,
            ry: a.ry + (b.ry - a.ry) * ease,
            rz: a.rz + (b.rz - a.rz) * ease,
            z: Math.round(a.z + (b.z - a.z) * t),
            op: a.op + (b.op - a.op) * ease
          };
        }
      }
      return ORBIT_KEYS[4];
    };

    const CARD_BAR_HTML = `
      <div class="c3d-float-card-bar" aria-hidden="true">
        <div class="c3d-float-actions-left">
          <svg viewBox="0 0 24 24" fill="#ff2d55"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.3-1.1L3 20.5l1.6-4.9A8.5 8.5 0 1 1 21 11.5z"/></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
      </div>
    `;

    c3dShowcases.forEach(showcase => {
      const stage = showcase.querySelector('[data-c3d-stage]');
      const orbit = showcase.querySelector('[data-c3d-orbit]');
      const phone = showcase.querySelector('[data-c3d-phone]');
      const phoneMedia = showcase.querySelector('[data-c3d-phone-media]');
      const phoneImg = showcase.querySelector('[data-c3d-phone-img]');
      const slidePill = showcase.querySelector('[data-c3d-slide-pill]');
      const dotsWrap = showcase.querySelector('[data-c3d-dots]');
      const avatarEl = showcase.querySelector('[data-c3d-avatar]');
      const avatarDotEl = showcase.querySelector('[data-c3d-avatar-dot]');
      const handleEl = showcase.querySelector('[data-c3d-handle]');
      const locEl = showcase.querySelector('[data-c3d-loc]');
      const likesEl = showcase.querySelector('[data-c3d-likes]');
      const captionEl = showcase.querySelector('[data-c3d-caption]');
      const counterEl = showcase.querySelector('[data-c3d-counter]');
      const prevBtn = showcase.querySelector('[data-c3d-prev]');
      const nextBtn = showcase.querySelector('[data-c3d-next]');
      const projectTabs = Array.from(showcase.querySelectorAll('[data-c3d-project]'));

      if (!stage || !orbit || !phoneImg) return;

      let projectIdx = 0;
      let virtualSlides = [];
      let realCount = 0;
      let orbitCount = 0;
      let orbitCards = [];
      let dotEls = [];

      let phase = 0;
      let targetPhase = 0;
      let activeRealIdx = -1;
      let dwellTimer = 0;
      let elapsed = 0;
      let lastTime = 0;
      let rafId = 0;
      let isVisible = true;
      let isPaused = false;
      let stageW = 0;
      let stageH = 0;

      const updatePhoneSlide = (realIdx, force = false) => {
        if (realIdx === activeRealIdx && !force) return;
        activeRealIdx = realIdx;
        const proj = C3D_PROJECTS[projectIdx];
        const src = proj.slides[realIdx];

        if (!force && phoneMedia) {
          phoneMedia.classList.add('is-swapping');
          setTimeout(() => phoneMedia.classList.remove('is-swapping'), 180);
        }

        phoneImg.src = src;
        phoneImg.alt = `${proj.handle} carousel slide ${realIdx + 1}`;
        if (slidePill) slidePill.textContent = `${realIdx + 1} / ${realCount}`;
        if (counterEl) {
          const pad = (n) => String(n).padStart(2, '0');
          counterEl.textContent = `${pad(realIdx + 1)} / ${pad(realCount)}`;
        }
        dotEls.forEach((d, idx) => d.classList.toggle('is-active', idx === realIdx));
      };

      const loadProject = (idx) => {
        projectIdx = ((idx % C3D_PROJECTS.length) + C3D_PROJECTS.length) % C3D_PROJECTS.length;
        const proj = C3D_PROJECTS[projectIdx];
        realCount = proj.slides.length;

        // Duplicate short carousels (< 6 slides) in orbit so all 6 3D wings remain filled
        virtualSlides = realCount < 6
          ? proj.slides.concat(proj.slides).map((src, i) => ({ src, realIdx: i % realCount }))
          : proj.slides.map((src, i) => ({ src, realIdx: i }));
        orbitCount = virtualSlides.length;

        // Apply dynamic studio theme & card aspect ratio
        stage.style.setProperty('--c3d-top', proj.theme.top);
        stage.style.setProperty('--c3d-mid', proj.theme.mid);
        stage.style.setProperty('--c3d-base', proj.theme.base);
        stage.style.setProperty('--c3d-glow', proj.theme.glow);
        stage.style.setProperty('--c3d-floor', proj.theme.floor);
        stage.style.setProperty('--c3d-card-ar', proj.aspect);

        if (avatarEl) avatarEl.textContent = proj.avatar;
        if (avatarDotEl) avatarDotEl.textContent = proj.avatar.charAt(0);
        if (handleEl) handleEl.textContent = proj.handle;
        if (locEl) locEl.textContent = proj.loc;
        if (likesEl) likesEl.textContent = proj.likes;
        if (captionEl) captionEl.innerHTML = `<strong>${proj.handle}</strong> ${proj.caption}`;

        projectTabs.forEach((tab, tIdx) => {
          const active = tIdx === projectIdx;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        // Build dots
        if (dotsWrap) {
          dotsWrap.innerHTML = '';
          dotEls = proj.slides.map((_, sIdx) => {
            const dot = document.createElement('span');
            dot.className = 'c3d-phone-dot';
            if (sIdx === 0) dot.classList.add('is-active');
            dotsWrap.appendChild(dot);
            return dot;
          });
        }

        // Build floating 3D cards
        orbit.innerHTML = '';
        orbitCards = virtualSlides.map((item, slotIdx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'c3d-float-card';
          btn.setAttribute('aria-label', `Bring slide ${item.realIdx + 1} to focus`);
          btn.innerHTML = `
            <div class="c3d-float-card-media">
              <img src="${item.src}" alt="${proj.handle} slide ${item.realIdx + 1}" loading="eager" decoding="async" draggable="false">
            </div>
            ${CARD_BAR_HTML}
          `;
          btn.addEventListener('click', () => {
            const norm = ((phase % orbitCount) + orbitCount) % orbitCount;
            let d = ((slotIdx - norm) % orbitCount + orbitCount) % orbitCount;
            if (d > orbitCount / 2) d -= orbitCount;
            targetPhase = phase + d;
            dwellTimer = 0;
          });
          orbit.appendChild(btn);
          return btn;
        });

        phase = 0;
        targetPhase = 0;
        dwellTimer = 0;
        updatePhoneSlide(0, true);
        renderOrbit();
      };

      const renderOrbit = () => {
        if (!stageW || !stageH || !orbitCount) return;
        const norm = ((phase % orbitCount) + orbitCount) % orbitCount;
        const realIdx = Math.round(norm) % realCount;
        updatePhoneSlide(realIdx);

        const floatAmp = prefersReducedMotion.matches ? 0 : (stageW < 640 ? 4 : 7);

        for (let i = 0; i < orbitCount; i++) {
          const card = orbitCards[i];
          let d = ((i - norm) % orbitCount + orbitCount) % orbitCount;
          if (d > orbitCount / 2) d -= orbitCount;

          if (Math.abs(d) > 3.55) {
            card.style.opacity = '0';
            card.style.pointerEvents = 'none';
            card.style.visibility = 'hidden';
            continue;
          }

          const k = sampleOrbit(d);
          const xSpread = stageW < 640 ? 1.15 : 1;
          const tx = (k.x * xSpread / 100) * stageW;
          const bob = floatAmp ? Math.sin(elapsed * 1.45 + i * 1.2) * floatAmp : 0;
          const ty = (k.y / 100) * stageH + bob;

          card.style.visibility = k.op > 0.02 ? 'visible' : 'hidden';
          card.style.pointerEvents = k.op > 0.25 ? 'auto' : 'none';
          card.style.opacity = k.op.toFixed(3);
          card.style.zIndex = String(k.z);
          card.style.transform =
            `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px), 0) ` +
            `rotateY(${k.ry.toFixed(2)}deg) rotateZ(${k.rz.toFixed(2)}deg) scale(${k.s.toFixed(4)})`;
        }
      };

      const tick = (now) => {
        rafId = 0;
        if (!lastTime) lastTime = now;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        const lightboxOpen = lightbox && lightbox.classList.contains('is-open');

        if (!isPaused && !lightboxOpen && !prefersReducedMotion.matches) {
          dwellTimer += dt;
          if (dwellTimer >= 2.5) {
            dwellTimer = 0;
            targetPhase = Math.round(targetPhase) + 1;
          }
        }

        const diff = targetPhase - phase;
        if (Math.abs(diff) < 0.002) {
          phase = targetPhase;
        } else {
          phase += diff * Math.min(1, dt * 5.4);
        }

        renderOrbit();

        if (isVisible) {
          rafId = requestAnimationFrame(tick);
        } else {
          lastTime = 0;
        }
      };

      const startLoop = () => {
        if (!rafId && isVisible) {
          lastTime = 0;
          rafId = requestAnimationFrame(tick);
        }
      };

      const measure = () => {
        stageW = stage.clientWidth;
        stageH = stage.clientHeight;
      };

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              measure();
              renderOrbit();
              startLoop();
            } else if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
          });
        }, { threshold: 0.05 });
        obs.observe(stage);
      }

      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => {
          measure();
          renderOrbit();
        });
        ro.observe(stage);
      }

      // Mouse parallax on phone + pause only while pointing over phone or a card
      stage.addEventListener('pointermove', (e) => {
        const rect = stage.getBoundingClientRect();
        const xr = (e.clientX - rect.left) / rect.width - 0.5;
        const yr = (e.clientY - rect.top) / rect.height - 0.5;
        if (phone) {
          phone.style.setProperty('--px', `${(xr * 9).toFixed(2)}deg`);
          phone.style.setProperty('--py', `${(-yr * 7).toFixed(2)}deg`);
        }
        isPaused = Boolean(e.target.closest('.c3d-phone, .c3d-float-card'));
      });

      stage.addEventListener('pointerleave', () => {
        isPaused = false;
        if (phone) {
          phone.style.setProperty('--px', '0deg');
          phone.style.setProperty('--py', '0deg');
        }
      });

      if (phoneMedia) {
        phoneMedia.addEventListener('click', () => {
          if (lightbox && lightboxImg && phoneImg.src) {
            lightboxImg.src = phoneImg.src;
            lightboxImg.alt = phoneImg.alt || 'Carousel Slide';
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
          }
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          dwellTimer = 0;
          targetPhase = Math.round(targetPhase) - 1;
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          dwellTimer = 0;
          targetPhase = Math.round(targetPhase) + 1;
        });
      }

      projectTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const pIdx = Number(tab.getAttribute('data-c3d-project'));
          if (!Number.isNaN(pIdx)) loadProject(pIdx);
        });
      });

      showcase.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          dwellTimer = 0;
          targetPhase = Math.round(targetPhase) + 1;
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          dwellTimer = 0;
          targetPhase = Math.round(targetPhase) - 1;
        }
      });

      measure();
      loadProject(0);
      startLoop();
    });
  }

  // ==========================================================================
  // AI Video Wall (All 4 Videos Playing Simultaneously)
  // ==========================================================================
  const aiVideoWalls = document.querySelectorAll('[data-ai-video-wall]');
  if (aiVideoWalls.length) {
    aiVideoWalls.forEach(wall => {
      const videos = Array.from(wall.querySelectorAll('.ai-wall-video'));
      const muteButtons = Array.from(wall.querySelectorAll('[data-ai-mute]'));

      const playAll = () => {
        videos.forEach(vid => vid.play().catch(() => {}));
      };

      const pauseAll = () => {
        videos.forEach(vid => vid.pause());
      };

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              playAll();
            } else {
              pauseAll();
            }
          });
        }, { threshold: 0.1 });
        obs.observe(wall);
      } else {
        playAll();
      }

      muteButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const targetVid = videos[idx];
          if (!targetVid) return;
          const willUnmute = targetVid.muted;

          // Mute other videos when unmuting one so audio stays clean
          videos.forEach((v, vIdx) => {
            const shouldUnmute = willUnmute && vIdx === idx;
            v.muted = !shouldUnmute;
            const b = muteButtons[vIdx];
            if (b) {
              b.setAttribute('aria-pressed', shouldUnmute ? 'true' : 'false');
              b.textContent = shouldUnmute ? '🔊' : '🔇';
            }
          });
          targetVid.play().catch(() => {});
        });
      });
    });
  }
});
