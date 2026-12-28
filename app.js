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

  const populateRibbon = (listEl, items) => {
    if (!listEl || !Array.isArray(items) || !items.length) return;
    listEl.innerHTML = '';
    items.forEach((txt) => {
      const li = document.createElement('li');
      li.textContent = txt;
      listEl.appendChild(li);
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

  // Hero
  const heroEyebrow = qs('#hero-eyebrow');
  if (heroEyebrow && cfg.hero.eyebrow) heroEyebrow.textContent = cfg.hero.eyebrow;

  const line1 = cfg.hero.lineOne || 'Portofolio';
  const line2 = cfg.hero.lineTwo || 'Portofolio';
  qsa('[data-hero-line="1"]').forEach((el) => {
    el.textContent = line1;
  });
  qsa('[data-hero-line="2"]').forEach((el) => {
    el.textContent = line2;
  });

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
      strong.textContent = fact.value;
      const span = document.createElement('span');
      span.textContent = fact.label;
      li.append(strong, span);
      factsList.appendChild(li);
    });
  }

  // Preview section (6 pure video cards, zero text overlay)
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

      video.dataset.hasMedia = 'unknown';
      video.addEventListener('loadeddata', () => {
        video.dataset.hasMedia = 'ready';
        if (video.dataset.inView === 'true' && !prefersReduced && (!lightbox || !lightbox.open)) {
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

  // Crew / Tim section — Interactive 3D Studio ID Cards ber-Lanyard
  const crewHeading = qs('#crew-heading');
  if (crewHeading && cfg.crew?.heading) crewHeading.textContent = cfg.crew.heading;
  const crewDesc = qs('#crew-desc');
  if (crewDesc && cfg.crew?.description) crewDesc.textContent = cfg.crew.description;

  const crewGrid = qs('#crew-grid');
  if (crewGrid && Array.isArray(cfg.crew?.members)) {
    crewGrid.innerHTML = '';
    const canHover = window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    cfg.crew.members.forEach((member, idx) => {
      const pass = document.createElement('article');
      pass.className = 'id-pass';
      pass.dataset.crewPass = String(idx);

      const strap = document.createElement('div');
      strap.className = 'id-pass__strap';
      strap.setAttribute('aria-hidden', 'true');

      const clasp = document.createElement('div');
      clasp.className = 'id-pass__clasp';
      clasp.setAttribute('aria-hidden', 'true');

      const cardWrap = document.createElement('div');
      cardWrap.className = 'id-card';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'id-card__trigger';
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute(
        'aria-label',
        `Kartu pengenal ${member.name}, ${member.role}. Tekan untuk balik kartu dan lihat detail peran.`
      );

      const flipper = document.createElement('div');
      flipper.className = 'id-card__flipper';

      // Front face
      const front = document.createElement('div');
      front.className = 'id-card__face id-card__front';
      front.innerHTML = `
        <div class="id-card__glare" aria-hidden="true"></div>
        <div class="id-card__slot" aria-hidden="true"></div>
        <div class="id-card__header">
          <span class="id-card__org">${cfg.brand.name}</span>
          <span class="id-card__code">${member.id}</span>
        </div>
        <figure class="id-card__photo-wrap">
          <img src="${member.photo}" alt="${member.photoAlt || member.name}" width="800" height="900" loading="lazy">
        </figure>
        <div class="id-card__identity">
          <div class="id-card__name-row">
            <h3 class="id-card__name">${member.name}</h3>
            <span class="id-card__role">${member.role}</span>
          </div>
          <p class="id-card__tagline">${member.tagline}</p>
        </div>
        <div class="id-card__cue" aria-hidden="true">
          <span>Lihat detail peran</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
            <path d="M3 3v5h5"></path>
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
            <path d="M16 16h5v5"></path>
          </svg>
        </div>
      `;

      // Back face
      const skillsHtml = (member.skills || []).map((s) => `<li>${s}</li>`).join('');
      const back = document.createElement('div');
      back.className = 'id-card__face id-card__back';
      back.innerHTML = `
        <div class="id-card__glare" aria-hidden="true"></div>
        <div class="id-card__slot" aria-hidden="true"></div>
        <div class="id-card__header">
          <span class="id-card__org">CREW CREDENTIAL</span>
          <span class="id-card__code">${member.id}</span>
        </div>
        <div class="id-card__back-body">
          <div>
            <p class="id-card__back-name">${member.name}</p>
            <span class="id-card__back-role">${member.role}</span>
          </div>
          <p class="id-card__bio">${member.bio}</p>
          <div>
            <p class="id-card__skills-title">Keahlian Utama</p>
            <ul class="id-card__skills">${skillsHtml}</ul>
          </div>
          <div class="id-card__barcode" aria-hidden="true"></div>
        </div>
        <div class="id-card__cue" aria-hidden="true">
          <span>Balik kartu</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
            <path d="M3 3v5h5"></path>
          </svg>
        </div>
      `;

      flipper.append(front, back);
      trigger.appendChild(flipper);
      cardWrap.appendChild(trigger);
      pass.append(strap, clasp, cardWrap);
      crewGrid.appendChild(pass);

      // Flip on click/tap/keyboard
      trigger.addEventListener('click', () => {
        const next = trigger.getAttribute('aria-expanded') !== 'true';
        trigger.setAttribute('aria-expanded', String(next));
        announce(
          next
            ? `Menampilkan detail peran ${member.name} (${member.role}).`
            : `Menampilkan sisi depan kartu pengenal ${member.name}.`
        );
      });

      // 3D pointer tilt + metallic foil glare (desktop hover pointers & motion allowed only)
      if (canHover && !reduced) {
        trigger.addEventListener('pointermove', (e) => {
          const rect = trigger.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 14;
          const ry = (px - 0.5) * 14;
          trigger.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
          trigger.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
          trigger.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          trigger.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        });
        trigger.addEventListener('pointerleave', () => {
          trigger.style.setProperty('--rx', '0deg');
          trigger.style.setProperty('--ry', '0deg');
        });
      }
    });
  }

  // Prinsip Kerja (Formal Playfair Display)
  const principlesHeading = qs('#principles-heading');
  if (principlesHeading) principlesHeading.textContent = cfg.principles.heading;
  const principlesDesc = qs('#principles-desc');
  if (principlesDesc) principlesDesc.textContent = cfg.principles.description;

  const principlesList = qs('#principles-list');
  if (principlesList && Array.isArray(cfg.principles.items)) {
    principlesList.innerHTML = '';
    cfg.principles.items.forEach((item, i) => {
      const li = document.createElement('li');
      li.className = 'value';
      li.setAttribute('data-reveal', '');

      const num = document.createElement('span');
      num.className = 'value__num';
      num.textContent = String(i + 1).padStart(2, '0');

      const h3 = document.createElement('h3');
      h3.className = 'value__title';
      h3.textContent = item.title;

      const p = document.createElement('p');
      p.className = 'value__text';
      p.textContent = item.description;

      li.append(num, h3, p);
      principlesList.appendChild(li);
    });
  }

  // Layanan Promosi Server Minecraft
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
      cta.className = plan.featured ? 'btn btn--gold' : 'btn btn--line';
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

  populateRibbon(qs('#contact-ribbon-list'), cfg.contact.closingItems);
  const closingWord = qs('#closing-word');
  if (closingWord) {
    closingWord.textContent = cfg.contact.closingWord || 'Siap Tayang';
  }

  // Footer static ribbon & bio
  populateRibbon(qs('#footer-ribbon-list'), [
    cfg.brand.name,
    'Layanan Promosi Server Minecraft',
    'Mulai Rp100.000',
    cfg.contact.closingWord || 'Siap Tayang',
  ]);
  const footerAbout = qs('#footer-about');
  if (footerAbout) footerAbout.textContent = cfg.brand.footerBio;
  const footerCopy = qs('#footer-copy');
  if (footerCopy) {
    footerCopy.textContent = `© ${cfg.brand.copyrightYear} ${cfg.brand.name} — Layanan Promosi Server Minecraft`;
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

  // Discord copy button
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
      playPromise.catch(() => {});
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

  // Horizontal scroll buttons (active on mobile & reduced-motion)
  const reelsPin = qs('.reels__pin');
  const reelsPrevBtn = qs('#reels-prev');
  const reelsNextBtn = qs('#reels-next');
  const getScrollTarget = () => (window.innerWidth <= 767 ? reelsTrack : reelsPin);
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
   * 3. VIDEO AUTOPLAY ON VISIBILITY (Respects prefers-reduced-motion)
   * ========================================================================== */

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const syncCardVideoPlayback = () => {
    const canPlay = !prefersReduced && (!lightbox || !lightbox.open);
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
          if (entry.isIntersecting && !prefersReduced && (!lightbox || !lightbox.open)) {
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
   * 4. GSAP / LENIS EDITORIAL CHOREOGRAPHY (Respects prefers-reduced-motion)
   * ========================================================================== */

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
          if (lenis) lenis.scrollTo(st.start, { duration: 1.0 });
          else window.scrollTo({ top: st.start, behavior: 'smooth' });
          return;
        }
      }
      const pinWrapper =
        target.parentElement && target.parentElement.classList.contains('pin-spacer')
          ? target.parentElement
          : target;
      const headerH = header ? header.offsetHeight : 0;
      const destY = Math.max(
        0,
        pinWrapper.getBoundingClientRect().top + window.scrollY - (id === '#top' ? 0 : headerH - 2)
      );
      if (lenis) lenis.scrollTo(destY, { duration: 1.0, force: true });
      else window.scrollTo({ top: destY, behavior: 'smooth' });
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

  // Hero scroll diamond window reveal (desktop >= 768px only)
  const heroSec = qs('.hero');
  if (heroSec) {
    const mmHero = gsap.matchMedia();
    mmHero.add('(min-width: 768px)', () => {
      const stack = qs('.hero__stack', heroSec);
      const win = qs('.hero__window', heroSec);
      const photo = qs('.hero__photo', heroSec);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroSec,
          start: 'top top',
          end: '+=95%',
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      if (win) {
        tl.fromTo(
          win,
          { '--dd': () => Math.min(innerWidth, innerHeight) * 0.2 + 'px' },
          { '--dd': () => Math.hypot(innerWidth, innerHeight) + 'px', ease: 'power2.in' },
          0
        );
      }
      const photos = [photo, win].filter(Boolean);
      if (photos.length) tl.fromTo(photos, { scale: 1.06 }, { scale: 1 }, 0);
      if (stack) tl.to(stack, { yPercent: -12, opacity: 0.25 }, 0);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
  }

  const watch = (els, fn, { once = true, margin = '0px 0px -6% 0px' } = {}) => {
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

  Promise.all([loaded, fontsReady]).then(() => {
    // Staggered Hero formal entrance
    const heroWords = qsa('.hero__eyebrow, .hero__word');
    if (heroWords.length) {
      gsap.from(heroWords, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // Reveal items (facts & Prinsip Kerja rows)
    qsa('[data-reveal]').forEach((el) => {
      gsap.set(el, { y: 24 });
      watch(
        [el],
        () =>
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
          }),
        { margin: '0px 0px -2% 0px' }
      );
    });

    // Parallax about portrait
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

    // About lead line reveal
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
            duration: 0.95,
            ease: 'expo.out',
            stagger: 0.06,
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
        { margin: '0px 0px -12% 0px' }
      );
    });

    // Horizontal pinned showcase for Preview Karya (desktop >= 768px only)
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

    // Damped pendulum lanyard swing entrance for Lanser & Faylorra ID Cards
    const crewPasses = qsa('[data-crew-pass]');
    if (crewPasses.length) {
      crewPasses.forEach((pass, idx) => {
        const startAngle = idx % 2 === 0 ? -7.5 : 7.5;
        gsap.set(pass, { opacity: 0, y: -28, rotation: startAngle });
        watch(
          [pass],
          () => {
            const swing = gsap.timeline({ delay: idx * 0.14 });
            swing
              .to(pass, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0)
              .to(pass, { rotation: -startAngle * 0.45, duration: 0.55, ease: 'sine.inOut' }, 0.12)
              .to(pass, { rotation: startAngle * 0.18, duration: 0.45, ease: 'sine.inOut' })
              .to(pass, { rotation: 0, duration: 0.4, ease: 'sine.out', clearProps: 'transform' });
          },
          { margin: '0px 0px -8% 0px' }
        );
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
          end: 'top 42%',
          scrub: 0.5,
        },
      });
      cards.forEach((c, k) => {
        tl.fromTo(c, { y: 42 + k * 32 }, { y: 0, ease: 'none', duration: 1 }, 0);
      });
    }

    // Contact photo subtle zoom settle
    const contactSec = qs('.contact');
    if (contactSec) {
      const photo = qs('.contact__photo', contactSec);
      if (photo) {
        gsap.fromTo(
          photo,
          { scale: 1.12 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: contactSec,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.6,
            },
          }
        );
      }
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
  });
})();
