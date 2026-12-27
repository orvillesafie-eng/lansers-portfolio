(() => {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const root = document.documentElement;
  const qs = (sel, scope = document) => scope.querySelector(sel);
  const qsa = (sel, scope = document) => [...scope.querySelectorAll(sel)];
  const statusRegion = qs('#live-status');

  const announce = (msg) => {
    if (!statusRegion) return;
    statusRegion.textContent = msg;
  };

  const buildWhatsappUrl = (message) => {
    const num = (cfg.contact?.whatsapp?.number || '').replace(/[^\d]/g, '');
    const text = encodeURIComponent(message || cfg.contact?.whatsapp?.defaultMessage || '');
    return `https://wa.me/${num}${text ? `?text=${text}` : ''}`;
  };

  const populateTicker = (el, items) => {
    if (!el || !Array.isArray(items) || !items.length) return;
    const track = qs('.ticker__track', el);
    if (!track) return;
    track.innerHTML = '';
    items.forEach((txt) => {
      const span = document.createElement('span');
      span.textContent = txt;
      track.appendChild(span);
    });
  };

  /* ==========================================================================
   * 1. POPULATE DOM FROM config.js
   * ========================================================================== */

  document.title = cfg.brand.siteTitle || 'Portofolio';
  const metaDesc = qs('meta[name="description"]');
  if (metaDesc && cfg.brand.metaDescription) {
    metaDesc.setAttribute('content', cfg.brand.metaDescription);
  }

  qsa('[data-brand-name]').forEach((el) => {
    el.textContent = cfg.brand.name;
  });

  // Hero text (both rows + decorative echo rows -> "Portofolio")
  const line1 = cfg.hero.lineOne || 'Portofolio';
  const line2 = cfg.hero.lineTwo || 'Portofolio';
  qsa('[data-hero-line="1"]').forEach((el) => {
    el.textContent = line1;
    el.style.setProperty('--len', String(Math.max(line1.length, 4)));
  });
  qsa('[data-hero-line="2"]').forEach((el) => {
    el.textContent = line2;
    el.style.setProperty('--len', String(Math.max(line2.length, 4)));
  });

  populateTicker(qs('[data-ticker-id="hero-top"]'), cfg.hero.topTicker);
  populateTicker(qs('[data-ticker-id="hero-bottom"]'), cfg.hero.bottomTicker);

  // Images
  qsa('[data-img="hero"]').forEach((img) => {
    img.src = cfg.images.hero.src;
    if (!img.hasAttribute('aria-hidden')) img.alt = cfg.images.hero.alt;
  });
  const aboutImg = qs('[data-img="about"]');
  if (aboutImg) {
    aboutImg.src = cfg.images.about.src;
    aboutImg.alt = cfg.images.about.alt;
  }
  const contactImg = qs('[data-img="contact"]');
  if (contactImg) {
    contactImg.src = cfg.images.contact.src;
    contactImg.alt = cfg.images.contact.alt;
  }

  // About section
  const aboutLead = qs('#about-lead');
  if (aboutLead) aboutLead.textContent = cfg.about.lead;
  const aboutCta = qs('#about-cta');
  if (aboutCta) aboutCta.textContent = cfg.about.ctaLabel;

  const factsList = qs('#facts-list');
  if (factsList && Array.isArray(cfg.about.facts)) {
    factsList.innerHTML = '';
    cfg.about.facts.forEach((fact) => {
      const li = document.createElement('li');
      li.setAttribute('data-reveal', '');
      const strong = document.createElement('strong');
      strong.className = 'figure';
      strong.style.setProperty('--len', String(Math.max(fact.value.length, 4)));
      strong.textContent = fact.value;
      const span = document.createElement('span');
      span.textContent = fact.label;
      li.append(strong, span);
      factsList.appendChild(li);
    });
  }

  // Preview Hasil Editing Saya (100% pure video cards, zero text overlay)
  const previewHeading = qs('#preview-heading');
  if (previewHeading) previewHeading.textContent = cfg.preview.heading;
  const previewDesc = qs('#preview-desc');
  if (previewDesc) previewDesc.textContent = cfg.preview.description;
  const previewCta = qs('#preview-cta');
  if (previewCta) previewCta.textContent = cfg.preview.ctaLabel;

  const reelsTrack = qs('#reels-track');
  const videosData = Array.isArray(cfg.preview.videos) ? cfg.preview.videos : [];
  const cardVideos = [];

  if (reelsTrack) {
    videosData.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'reel-card';
      btn.dataset.videoIndex = String(index);
      btn.setAttribute('aria-label', item.ariaLabel || `Putar preview video ${index + 1} dengan suara`);

      const video = document.createElement('video');
      video.className = 'reel-card__video';
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-hidden', 'true');
      video.setAttribute('tabindex', '-1');
      if (item.poster) video.poster = item.poster;

      const source = document.createElement('source');
      source.src = item.src;
      source.type = item.src.endsWith('.webm') ? 'video/webm' : 'video/mp4';
      video.appendChild(source);

      // Track whether local media actually loaded & autoplay if already in view
      video.dataset.hasMedia = 'unknown';
      video.addEventListener('loadeddata', () => {
        video.dataset.hasMedia = 'ready';
        if (video.dataset.inView === 'true' && !userMotionPaused && (!lightbox || !lightbox.open)) {
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      });
      source.addEventListener('error', () => {
        video.dataset.hasMedia = 'missing';
      });

      btn.appendChild(video);
      reelsTrack.appendChild(btn);
      cardVideos.push({ btn, video, item, index });
    });
  }

  // Prinsip Kerja
  const principlesHeading = qs('#principles-heading');
  if (principlesHeading) principlesHeading.textContent = cfg.principles.heading;
  const principlesDesc = qs('#principles-desc');
  if (principlesDesc) principlesDesc.textContent = cfg.principles.description;

  const principlesList = qs('#principles-list');
  if (principlesList && Array.isArray(cfg.principles.items)) {
    principlesList.innerHTML = '';
    cfg.principles.items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'value';

      const h3 = document.createElement('h3');
      h3.className = 'row';
      const span = document.createElement('span');
      span.className = 'fill';
      span.style.setProperty('--len', String(Math.max(item.title.length, 6)));
      span.setAttribute('data-rubber', '');
      span.textContent = item.title;
      h3.appendChild(span);

      const p = document.createElement('p');
      p.className = 'value__text';
      p.textContent = item.description;

      li.append(h3, p);
      principlesList.appendChild(li);
    });
  }

  // Layanan & Harga
  const servicesHeading = qs('#services-heading');
  if (servicesHeading) servicesHeading.textContent = cfg.services.heading;
  const servicesDesc = qs('#services-desc');
  if (servicesDesc) servicesDesc.textContent = cfg.services.description;

  const plansGrid = qs('#plans-grid');
  if (plansGrid && Array.isArray(cfg.services.plans)) {
    plansGrid.innerHTML = '';
    cfg.services.plans.forEach((plan) => {
      const article = document.createElement('article');
      article.className = `plan${plan.featured ? ' plan--main' : ''}`;
      article.setAttribute('data-rise', '');

      const top = document.createElement('div');
      top.className = 'plan__top';
      const h3 = document.createElement('h3');
      h3.className = 'h3';
      h3.textContent = plan.name;
      top.appendChild(h3);

      if (plan.badge) {
        const badge = document.createElement('span');
        badge.className = 'plan__badge';
        badge.textContent = plan.badge;
        top.appendChild(badge);
      }

      const priceWrap = document.createElement('p');
      priceWrap.className = 'plan__price';
      const strong = document.createElement('strong');
      strong.className = 'figure';
      strong.textContent = plan.price;
      const unit = document.createElement('span');
      unit.textContent = plan.unit;
      priceWrap.append(strong, unit);

      const note = document.createElement('p');
      note.className = 'plan__note';
      note.textContent = plan.note;

      const ul = document.createElement('ul');
      (plan.features || []).forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        ul.appendChild(li);
      });

      const cta = document.createElement('a');
      cta.className = plan.featured ? 'btn btn--on-accent' : 'btn btn--line';
      cta.href = buildWhatsappUrl(plan.whatsappMessage);
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer';
      cta.textContent = plan.ctaLabel;

      article.append(top, priceWrap, note, ul, cta);
      plansGrid.appendChild(article);
    });
  }

  // Contact section
  const contactHeading = qs('#contact-heading');
  if (contactHeading) contactHeading.textContent = cfg.contact.heading;
  const contactLead = qs('#contact-lead');
  if (contactLead) contactLead.textContent = cfg.contact.lead;

  const emailLink = qs('#contact-email');
  if (emailLink) {
    emailLink.textContent = cfg.contact.email;
    emailLink.href = `mailto:${cfg.contact.email}`;
  }
  const emailBtn = qs('#contact-email-btn');
  if (emailBtn) emailBtn.href = `mailto:${cfg.contact.email}`;

  const waLink = qs('#contact-wa');
  const waHref = buildWhatsappUrl(cfg.contact.whatsapp.defaultMessage);
  if (waLink) {
    waLink.textContent = cfg.contact.whatsapp.display;
    waLink.href = waHref;
  }
  const waBtn = qs('#contact-wa-btn');
  if (waBtn) waBtn.href = waHref;

  const discordValue = qs('#contact-discord');
  if (discordValue) discordValue.textContent = cfg.contact.discord.username;

  const discordInviteBtn = qs('#contact-discord-link');
  if (discordInviteBtn) {
    if (cfg.contact.discord.inviteUrl) {
      discordInviteBtn.href = cfg.contact.discord.inviteUrl;
      discordInviteBtn.hidden = false;
    } else {
      discordInviteBtn.hidden = true;
    }
  }

  populateTicker(qs('[data-ticker-id="contact-closing"]'), cfg.contact.closingTicker);
  const closingWord = qs('#closing-word');
  if (closingWord) {
    const word = cfg.contact.closingWord || 'Siap Tayang';
    closingWord.textContent = word;
    closingWord.style.setProperty('--len', String(Math.max(word.length, 6)));
  }

  // Footer
  populateTicker(qs('[data-ticker-id="footer"]'), [
    cfg.brand.name,
    'Short-Form Video Editor',
    'Mulai Rp50.000',
    cfg.contact.closingWord || 'Siap Tayang',
  ]);
  const footerAbout = qs('#footer-about');
  if (footerAbout) footerAbout.textContent = cfg.brand.footerBio;
  const footerCopy = qs('#footer-copy');
  if (footerCopy) {
    footerCopy.textContent = `© ${cfg.brand.copyrightYear} ${cfg.brand.name} — Short-Form Video Editor`;
  }

  /* ==========================================================================
   * 2. INTERACTIVE CONTROLS (Theme Switch, Menu, Discord Copy, Lightbox)
   * ========================================================================== */

  // Light <-> Dark Theme Switcher with smooth @property accent transition
  const themeToggle = qs('#theme-toggle');
  if (themeToggle) {
    let themeTimer = null;
    const themeLabel = qs('.theme-toggle__label', themeToggle);

    const syncThemeButton = (theme) => {
      const isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'
      );
      if (themeLabel) themeLabel.textContent = isDark ? 'Terang' : 'Gelap';
    };

    const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    syncThemeButton(currentTheme);

    themeToggle.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const nextTheme = isDark ? 'light' : 'dark';
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!reduced) {
        root.classList.add('theme-transitioning');
        clearTimeout(themeTimer);
        themeTimer = setTimeout(() => {
          root.classList.remove('theme-transitioning');
        }, 520);
      }

      root.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch (_) {}

      syncThemeButton(nextTheme);
      announce(nextTheme === 'dark' ? 'Tema gelap aktif.' : 'Tema terang aktif.');
    });
  }

  // Mobile Menu
  const header = qs('.site-header');
  const menuBtn = qs('.menu-btn');
  const menu = qs('#mobile-menu');
  if (header && menuBtn && menu) {
    const setMenuOpen = (open) => {
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      header.classList.toggle('is-open', open);
      menuBtn.textContent = open ? 'Tutup' : 'Menu';
      document.dispatchEvent(new CustomEvent(open ? 'menu:open' : 'menu:close'));
      if (open) {
        const firstLink = qs('a', menu);
        if (firstLink) firstLink.focus();
      }
    };
    menuBtn.addEventListener('click', () => setMenuOpen(menu.hidden));
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  // Discord copy button with icon cross-fade + polite status announcement
  const copyDiscordBtn = qs('#copy-discord-btn');
  if (copyDiscordBtn) {
    let copyTimer = null;
    const labelEl = qs('.copy-chip__label', copyDiscordBtn);
    const syncCopyFallback = (value) => {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
      ta.remove();
      return copied;
    };

    const showCopiedState = (text) => {
      copyDiscordBtn.dataset.copied = 'true';
      if (labelEl) labelEl.textContent = 'Tersalin';
      announce(`Username Discord ${text} disalin ke papan klip.`);
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyDiscordBtn.dataset.copied = 'false';
        if (labelEl) labelEl.textContent = 'Salin';
      }, 2400);
    };

    copyDiscordBtn.addEventListener('click', () => {
      const text = cfg.contact.discord.username;
      const fallbackOk = syncCopyFallback(text);
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(() => showCopiedState(text))
          .catch(() => {
            if (fallbackOk) showCopiedState(text);
            else announce(`Salin manual username Discord: ${text}`);
          });
      } else if (fallbackOk) {
        showCopiedState(text);
      } else {
        announce(`Salin manual username Discord: ${text}`);
      }
    });
  }

  // Native <dialog> Video Lightbox (auto-adapts 9:16 vertical & 16:9 landscape videos)
  const lightbox = qs('#reel-lightbox');
  const lbFrame = qs('.lightbox__frame');
  const lbVideo = qs('#lightbox-video');
  const lbCounter = qs('#lightbox-counter');
  const lbClose = qs('#lightbox-close');
  const lbPrev = qs('#lightbox-prev');
  const lbNext = qs('#lightbox-next');
  const lbEmpty = qs('#lightbox-empty');
  const lbEmptyPath = qs('#lightbox-empty-path');

  let activeIndex = 0;
  let lastTrigger = null;

  const loadLightboxVideo = (index) => {
    if (!videosData.length || !lbVideo) return;
    activeIndex = (index + videosData.length) % videosData.length;
    const item = videosData[activeIndex];

    if (lbCounter) {
      lbCounter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
        videosData.length
      ).padStart(2, '0')}`;
    }

    if (lbEmpty) lbEmpty.hidden = true;
    if (lbEmptyPath) lbEmptyPath.textContent = item.src;
    if (lbFrame) lbFrame.classList.remove('lightbox__frame--landscape');

    lbVideo.pause();
    lbVideo.poster = item.poster || '';
    lbVideo.src = item.src;
    lbVideo.muted = false;
    lbVideo.currentTime = 0;
    lbVideo.load();

    const playPromise = lbVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // If browser blocks unmuted autoplay on programmatic next/prev, keep controls ready
      });
    }
  };

  if (lbVideo) {
    lbVideo.addEventListener('loadedmetadata', () => {
      if (lbFrame) {
        const isLandscape = lbVideo.videoWidth > lbVideo.videoHeight;
        lbFrame.classList.toggle('lightbox__frame--landscape', isLandscape);
      }
    });
    lbVideo.addEventListener('error', () => {
      if (lbEmpty) lbEmpty.hidden = false;
    });
    lbVideo.addEventListener('loadeddata', () => {
      if (lbEmpty) lbEmpty.hidden = true;
    });
  }

  const openLightbox = (index, triggerEl) => {
    if (!lightbox) return;
    lastTrigger = triggerEl || document.activeElement;
    // Pause background card previews while lightbox plays
    cardVideos.forEach(({ video }) => video.pause());
    lightbox.showModal();
    loadLightboxVideo(index);
    document.dispatchEvent(new CustomEvent('lightbox:open'));
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.open) return;
    if (lbVideo) {
      lbVideo.pause();
      lbVideo.removeAttribute('src');
      lbVideo.load();
    }
    lightbox.close();
    document.dispatchEvent(new CustomEvent('lightbox:close'));
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  cardVideos.forEach(({ btn, index }) => {
    btn.addEventListener('click', () => openLightbox(index, btn));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => loadLightboxVideo(activeIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => loadLightboxVideo(activeIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeLightbox();
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        loadLightboxVideo(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        loadLightboxVideo(activeIndex + 1);
      }
    });
  }

  // Horizontal scroll buttons (active on mobile and when motion reduced/paused)
  const reelsPin = qs('.reels__pin');
  const reelsPrevBtn = qs('#reels-prev');
  const reelsNextBtn = qs('#reels-next');
  const getScrollTarget = () =>
    window.innerWidth <= 767 ? reelsTrack : reelsPin;
  if (reelsPrevBtn && reelsNextBtn) {
    reelsPrevBtn.addEventListener('click', () => {
      const target = getScrollTarget();
      if (target) target.scrollBy({ left: -300, behavior: 'smooth' });
    });
    reelsNextBtn.addEventListener('click', () => {
      const target = getScrollTarget();
      if (target) target.scrollBy({ left: 300, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
   * 3. VIDEO AUTOPLAY ON VISIBILITY (Respects prefers-reduced-motion & pause)
   * ========================================================================== */

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userMotionPaused = prefersReduced;

  const syncCardVideoPlayback = () => {
    const canPlay = !userMotionPaused && (!lightbox || !lightbox.open);
    cardVideos.forEach(({ video }) => {
      if (!canPlay) {
        video.pause();
        return;
      }
      if (video.dataset.inView === 'true' && video.dataset.hasMedia !== 'missing') {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const vidObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          video.dataset.inView = entry.isIntersecting ? 'true' : 'false';
          if (entry.isIntersecting && !userMotionPaused && (!lightbox || !lightbox.open)) {
            if (video.dataset.hasMedia !== 'missing') {
              const p = video.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    cardVideos.forEach(({ video }) => vidObserver.observe(video));
  }

  document.addEventListener('lightbox:close', syncCardVideoPlayback);

  /* ==========================================================================
   * 4. MOTION PAUSE TOGGLE (WCAG 2.2.2) + GSAP / LENIS KINETIC CHOREOGRAPHY
   * ========================================================================== */

  const motionToggle = qs('#motion-toggle');
  const tickerTweens = [];
  let heroWaveTween = null;

  const applyMotionPauseState = (paused) => {
    userMotionPaused = paused;
    root.classList.toggle('motion-paused', paused);
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', String(paused));
      motionToggle.setAttribute(
        'aria-label',
        paused ? 'Putar animasi latar' : 'Jeda animasi latar'
      );
      const lbl = qs('.motion-toggle__label', motionToggle);
      if (lbl) lbl.textContent = paused ? 'Putar' : 'Jeda';
      const iconPause = qs('[data-icon="pause"]', motionToggle);
      const iconPlay = qs('[data-icon="play"]', motionToggle);
      if (iconPause) iconPause.toggleAttribute('hidden', paused);
      if (iconPlay) iconPlay.toggleAttribute('hidden', !paused);
    }

    tickerTweens.forEach((t) => {
      if (paused) t.pause();
      else if (t._inView) t.play();
    });
    if (heroWaveTween) {
      if (paused) heroWaveTween.pause();
      else if (heroWaveTween._inView) heroWaveTween.play();
    }
    syncCardVideoPlayback();
  };

  if (motionToggle) {
    if (prefersReduced) {
      applyMotionPauseState(true);
    }
    motionToggle.addEventListener('click', () => {
      const next = !userMotionPaused;
      applyMotionPauseState(next);
      announce(next ? 'Animasi latar dijeda.' : 'Animasi latar diputar kembali.');
    });
  }

  if (!root.classList.contains('motion') || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const hasSplit = !!window.SplitText;
  if (hasSplit) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const loaded = new Promise((r) =>
    document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })
  );

  // Smooth scrolling with Lenis
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('menu:open', () => lenis.stop());
    document.addEventListener('menu:close', () => lenis.start());
    document.addEventListener('lightbox:open', () => lenis.stop());
    document.addEventListener('lightbox:close', () => lenis.start());
  }

  qsa('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      if (id === '#preview' && window.ScrollTrigger) {
        const st = ScrollTrigger.getById('reels-pin');
        if (st) {
          if (lenis) lenis.scrollTo(st.start, { duration: 1.1 });
          else window.scrollTo({ top: st.start, behavior: 'smooth' });
          return;
        }
      }
      const pinWrapper =
        target.parentElement && target.parentElement.classList.contains('pin-spacer')
          ? target.parentElement
          : target;
      if (lenis) lenis.scrollTo(pinWrapper, { duration: 1.1, offset: 0 });
      else pinWrapper.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Hide header on downward scroll (never hide when menu open or focused inside)
  if (header) {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => {
        if (header.classList.contains('is-open') || header.contains(document.activeElement)) {
          header.classList.remove('is-hidden');
          return;
        }
        header.classList.toggle('is-hidden', s.direction > 0 && s.scroll() > innerHeight * 0.7);
      },
    });
  }

  // Hero scroll diamond window reveal (desktop >= 768px only so mobile stays fluid & jitter-free)
  const heroSec = qs('.hero');
  if (heroSec) {
    const mmHero = gsap.matchMedia();
    mmHero.add('(min-width: 768px)', () => {
      const stack = qs('.hero__stack', heroSec);
      const win = qs('.hero__window', heroSec);
      const photo = qs('.hero__photo', heroSec);
      const rows = qsa('.row', stack);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroSec,
          start: 'top top',
          end: '+=105%',
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      if (win) {
        tl.fromTo(
          win,
          { '--dd': () => Math.min(innerWidth, innerHeight) * 0.22 + 'px' },
          { '--dd': () => Math.hypot(innerWidth, innerHeight) + 'px', ease: 'power2.in' },
          0
        );
      }
      const photos = [photo, win].filter(Boolean);
      if (photos.length) tl.fromTo(photos, { scale: 1.08 }, { scale: 1 }, 0);
      if (rows.length) {
        tl.fromTo(
          rows,
          { scaleY: 1 },
          { scaleY: 1.48, transformOrigin: '50% 0%', stagger: 0.05, ease: 'power1.in' },
          0
        );
      }
      if (stack) tl.to(stack, { yPercent: -14 }, 0);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
  }

  const watch = (els, fn, { once = true, margin = '0px 0px -10% 0px' } = {}) => {
    const io = new IntersectionObserver(
      (entries) => {
        if (!once) {
          entries.forEach((e) => fn([e.target], e.isIntersecting));
          return;
        }
        const hits = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        if (!hits.length) return;
        hits.forEach((h) => io.unobserve(h));
        fn(hits, true);
      },
      { rootMargin: margin }
    );
    [...els].forEach((el) => io.observe(el));
  };

  const whileVisible = (el, play, pause) =>
    watch([el], (_, visible) => (visible ? play() : pause()), { once: false, margin: '0px' });

  const initTickers = () => {
    qsa('[data-ticker]').forEach((t) => {
      const track = qs('.ticker__track', t);
      if (!track) return;
      const items = [...track.children];
      const w0 = track.scrollWidth;
      if (!items.length || !w0) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const period = w0 + gap;
      const copies = Math.ceil(t.clientWidth / period) + 1;
      const rev = t.dataset.dir === 'rev';

      for (let c = 0; c < copies; c++) {
        const frag = document.createDocumentFragment();
        items.forEach((i) => {
          const clone = i.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          frag.append(clone);
        });
        rev ? track.prepend(frag) : track.append(frag);
      }

      const base = rev ? -copies * period : 0;
      const tw = gsap.fromTo(
        track,
        { x: base },
        {
          x: base + (rev ? period : -period),
          duration: period / (parseFloat(t.dataset.speed) || 52),
          ease: 'none',
          repeat: -1,
          paused: true,
        }
      );
      tw._inView = false;
      tickerTweens.push(tw);

      whileVisible(
        t,
        () => {
          tw._inView = true;
          if (!userMotionPaused) tw.play();
        },
        () => {
          tw._inView = false;
          tw.pause();
        }
      );
    });
  };

  Promise.all([loaded, fontsReady]).then(() => {
    initTickers();

    // Subtle kinetic wave on hero "PORTOFOLIO" characters
    if (heroSec && hasSplit) {
      const chars = [];
      qsa('.hero__stack .fill', heroSec).forEach((f) => {
        chars.push(...SplitText.create(f, { type: 'chars' }).chars);
      });
      if (chars.length) {
        gsap.set(chars, { willChange: 'transform' });
        heroWaveTween = gsap.to(chars, {
          scaleY: 0.86,
          transformOrigin: '50% 50%',
          duration: 1.6,
          ease: 'sine.inOut',
          stagger: { each: 0.08, repeat: -1, yoyo: true },
          paused: true,
        });
        heroWaveTween._inView = false;
        whileVisible(
          heroSec,
          () => {
            heroWaveTween._inView = true;
            if (!userMotionPaused) heroWaveTween.play();
          },
          () => {
            heroWaveTween._inView = false;
            heroWaveTween.pause();
          }
        );
      }
    }

    // Reveal items (snappy trigger so items never linger invisible on fast scroll)
    qsa('[data-reveal]').forEach((el) => {
      gsap.set(el, { y: 24 });
      watch(
        [el],
        () =>
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform',
          }),
        { margin: '0px 0px -2% 0px' }
      );
    });

    // Parallax portrait
    qsa('[data-parallax]').forEach((img) => {
      const amt = parseFloat(img.dataset.parallax) || 8;
      gsap.fromTo(
        img,
        { yPercent: -amt },
        {
          yPercent: amt,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // Lead line reveal
    qsa('[data-lines]').forEach((el) => {
      if (!hasSplit) return;
      let shown = false;
      let tw = null;
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) => {
          tw = gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.05,
            ease: 'expo.out',
            stagger: 0.07,
            paused: true,
          });
          if (shown) tw.progress(1);
          return tw;
        },
      });
      watch(
        [el],
        () => {
          shown = true;
          if (tw) tw.play();
        },
        { margin: '0px 0px -16% 0px' }
      );
    });

    // Horizontal pinned showcase for Preview Hasil Editing Saya (desktop >= 768px only)
    // On mobile (< 768px), native horizontal scroll-snap keeps the heading 100% unclipped!
    const reelsSec = qs('.reels');
    const reelsHead = qs('#reels-head-slot');
    if (reelsSec && reelsPin && reelsTrack && reelsHead) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const scroller = document.createElement('div');
        scroller.className = 'reels__desktop-rail';
        scroller.style.display = 'flex';
        scroller.style.flex = '0 0 auto';
        scroller.style.alignItems = 'center';
        scroller.style.gap = 'var(--gap)';
        scroller.style.paddingInline = 'var(--pad)';
        scroller.style.width = 'max-content';
        reelsPin.appendChild(scroller);
        scroller.append(reelsHead, reelsTrack);
        reelsTrack.style.paddingInline = '0';

        let dist = 0;
        const measure = () => {
          dist = Math.max(0, scroller.scrollWidth - innerWidth);
        };
        measure();
        const dwell = 180;
        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'reels-pin',
            trigger: reelsSec,
            start: 'top top',
            end: () => '+=' + (dist + dwell),
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onRefreshInit: measure,
          },
        });
        tl.to(scroller, { x: 0, duration: 0.14, ease: 'none' }).to(scroller, {
          x: () => -dist,
          duration: 0.86,
          ease: 'none',
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          reelsPin.append(reelsHead, reelsTrack);
          reelsTrack.style.paddingInline = '';
          scroller.remove();
        };
      });
    }

    // Rubber-band kinetic words on Prinsip Kerja
    if (hasSplit) {
      qsa('[data-rubber]').forEach((el) => {
        const chars = SplitText.create(el, { type: 'chars' }).chars;
        if (!chars.length) return;
        gsap.set(chars, { transformOrigin: '50% 100%', willChange: 'transform' });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          })
          .fromTo(chars, { scaleY: 0.1 }, { scaleY: 1, ease: 'back.out(1.8)', duration: 1, stagger: 0.06 })
          .to(chars, { scaleY: 1.35, ease: 'power2.in', duration: 1, stagger: 0.04 }, '+=0.4');
      });
    }

    // Pricing cards subtle staggered rise
    const plansContainer = qs('#plans-grid');
    if (plansContainer) {
      const cards = qsa('[data-rise]', plansContainer);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: plansContainer,
          start: 'top bottom',
          end: 'top 38%',
          scrub: 0.5,
        },
      });
      cards.forEach((c, k) => {
        tl.fromTo(c, { y: 56 + k * 42 }, { y: 0, ease: 'none', duration: 1 }, 0);
      });
    }

    // Contact section photo & closing kinetic line
    const contactSec = qs('.contact');
    if (contactSec) {
      const type = qs('.contact__type .fills', contactSec);
      const photo = qs('.contact__photo', contactSec);
      const st = { trigger: contactSec, start: 'top bottom', end: 'top top', scrub: 0.6 };
      if (type) gsap.fromTo(type, { yPercent: 55 }, { yPercent: 0, ease: 'none', scrollTrigger: st });
      if (photo) {
        gsap.fromTo(
          photo,
          { scale: 1.14 },
          { scale: 1, ease: 'none', scrollTrigger: { ...st, end: 'bottom bottom' } }
        );
      }
    }

    // Ticker speed boost on scroll velocity
    if (tickerTweens.length) {
      let target = 1;
      let speed = 1;
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (s) => {
          target = 1 + Math.min(Math.abs(s.getVelocity()) / 280, 5);
        },
      });
      gsap.ticker.add(() => {
        if (userMotionPaused) return;
        target += (1 - target) * 0.05;
        const v = speed + (target - speed) * 0.1;
        if (Math.abs(v - speed) < 0.001) return;
        speed = v;
        tickerTweens.forEach((tw) => tw.timeScale(speed));
      });
    }

    // Recompute all ScrollTrigger start/end positions after SplitText & media settle
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });
})();
