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

  const setText = (sel, value) => {
    const el = qs(sel);
    if (el && value) el.textContent = value;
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

  // Hero full-width stacked PORTOFOLIO rows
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
  setText('#about-eyebrow', cfg.about.eyebrow);
  setText('#about-lead', cfg.about.lead);
  setText('#about-cta', cfg.about.ctaLabel);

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
  setText('#preview-eyebrow', cfg.preview.eyebrow);
  setText('#preview-heading', cfg.preview.heading);
  setText('#preview-desc', cfg.preview.description);
  setText('#preview-cta', cfg.preview.ctaLabel);

  const reelsTrack = qs('#reels-track');
  const videosData = Array.isArray(cfg.preview.videos) ? cfg.preview.videos : [];
  const cardVideos = [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // Crew / Tim section — Luxury Double-Gold-Border 3D Press Pass ID Cards
  setText('#crew-eyebrow', cfg.crew?.eyebrow);
  setText('#crew-heading', cfg.crew?.heading);
  setText('#crew-desc', cfg.crew?.description);

  const crewGrid = qs('#crew-grid');
  if (crewGrid && Array.isArray(cfg.crew?.members)) {
    crewGrid.innerHTML = '';
    const canHover = window.matchMedia('(hover: hover)').matches;
    const prefix = cfg.crew.headerPrefix || 'MINECRAFT PROMO CREW';

    cfg.crew.members.forEach((member, idx) => {
      const cardWrap = document.createElement('article');
      cardWrap.className = 'id-card';
      cardWrap.setAttribute('data-reveal', '');
      cardWrap.dataset.crewCard = String(idx);

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'id-card__trigger';
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute(
        'aria-label',
        `Kartu pengenal ${member.name}, ${member.role}. Tekan untuk melihat detail peran.`
      );

      const flipper = document.createElement('div');
      flipper.className = 'id-card__flipper';

      // Front face (matches uploaded reference image)
      const front = document.createElement('div');
      front.className = 'id-card__face id-card__front';
      front.innerHTML = `
        <div class="id-card__glare" aria-hidden="true"></div>
        <div class="id-card__slot" aria-hidden="true"></div>
        <p class="id-card__top-label">${prefix} · <span class="id-card__pass">${member.passLabel}</span></p>
        <span class="id-card__role-pill">${member.role}</span>
        <figure class="id-card__photo-wrap">
          <img src="${member.photo}" alt="${member.photoAlt || member.name}" width="410" height="284" loading="lazy">
        </figure>
        <h3 class="id-card__name">${member.name}</h3>
        <p class="id-card__tagline">${member.tagline}</p>
        <div class="id-card__footer">
          <span class="id-card__cta" aria-hidden="true">
            <span>Lihat Detail Peran</span>
            <span class="id-card__cta-arrow">→</span>
          </span>
          <div class="id-card__seal" aria-hidden="true">
            <span class="id-card__holo"></span>
            <span class="id-card__verified">${member.verifiedId}</span>
          </div>
        </div>
      `;

      // Back face (matching double-gold-border Sapphire credential)
      const skillsHtml = (member.skills || []).map((s) => `<li>${s}</li>`).join('');
      const back = document.createElement('div');
      back.className = 'id-card__face id-card__back';
      back.innerHTML = `
        <div class="id-card__glare" aria-hidden="true"></div>
        <div class="id-card__slot" aria-hidden="true"></div>
        <p class="id-card__top-label">${prefix} · <span class="id-card__pass">${member.passLabel}</span></p>
        <div class="id-card__back-body">
          <div class="id-card__back-head">
            <p class="id-card__name" style="margin:0">${member.name}</p>
            <span class="id-card__back-role">${member.role}</span>
          </div>
          <p class="id-card__bio">${member.bio}</p>
          <div>
            <p class="id-card__skills-title">Keahlian Utama</p>
            <ul class="id-card__skills">${skillsHtml}</ul>
          </div>
          <div class="id-card__barcode" aria-hidden="true"></div>
        </div>
        <div class="id-card__footer">
          <span class="id-card__cta" aria-hidden="true">
            <span class="id-card__cta-arrow">←</span>
            <span>Balik Kartu</span>
          </span>
          <div class="id-card__seal" aria-hidden="true">
            <span class="id-card__holo"></span>
            <span class="id-card__verified">${member.verifiedId}</span>
          </div>
        </div>
      `;

      flipper.append(front, back);
      trigger.appendChild(flipper);
      cardWrap.appendChild(trigger);
      crewGrid.appendChild(cardWrap);

      trigger.addEventListener('click', () => {
        const next = trigger.getAttribute('aria-expanded') !== 'true';
        trigger.setAttribute('aria-expanded', String(next));
        announce(
          next
            ? `Menampilkan detail peran ${member.name} (${member.role}).`
            : `Menampilkan sisi depan kartu pengenal ${member.name}.`
        );
      });

      if (canHover && !prefersReduced) {
        trigger.addEventListener('pointermove', (e) => {
          const rect = trigger.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 12;
          const ry = (px - 0.5) * 12;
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

  // Prinsip Kerja (Full-width centered kinetic rubber-band Cinzel)
  setText('#principles-eyebrow', cfg.principles.eyebrow);
  setText('#principles-heading', cfg.principles.heading);
  setText('#principles-desc', cfg.principles.description);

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

  // Alur Kerja / Cara Order (4 ascending steps + animated SVG path)
  setText('#workflow-eyebrow', cfg.workflow?.eyebrow);
  setText('#workflow-heading', cfg.workflow?.heading);
  setText('#workflow-desc', cfg.workflow?.description);

  const workflowList = qs('#workflow-list');
  if (workflowList && Array.isArray(cfg.workflow?.steps)) {
    workflowList.innerHTML = '';
    const count = cfg.workflow.steps.length;
    cfg.workflow.steps.forEach((st, i) => {
      const li = document.createElement('li');
      li.className = 'step';
      li.style.setProperty('--i', String(i));
      li.style.setProperty('--n', String(count));

      const mark = document.createElement('span');
      mark.className = 'step__mark';
      mark.setAttribute('aria-hidden', 'true');

      const num = document.createElement('span');
      num.className = 'step__num';
      num.textContent = `LANGKAH ${String(i + 1).padStart(2, '0')}`;

      const h3 = document.createElement('h3');
      h3.className = 'h3';
      h3.textContent = st.title;

      const p = document.createElement('p');
      p.textContent = st.description;

      li.append(mark, num, h3, p);
      workflowList.appendChild(li);
    });
  }

  // Build SVG connecting line for Alur Kerja
  const stepsSec = qs('.steps');
  const buildStepsPath = () => {
    if (!stepsSec) return;
    const wrap = qs('.steps__wrap', stepsSec);
    const path = qs('.steps__line path', stepsSec);
    const items = qsa('.step', stepsSec);
    if (!wrap || !path || !items.length) return;
    const at = (el) => {
      let x = el.offsetWidth / 2;
      let y = el.offsetHeight / 2;
      for (let n = el; n && n !== wrap; n = n.offsetParent) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return [x, y];
    };
    const box = { width: wrap.clientWidth, height: wrap.clientHeight };
    const pts = items.map((s) => at(qs('.step__mark', s) || s));
    const a = pts[0];
    const z = pts[pts.length - 1];
    const column = pts.length < 2 || Math.abs(z[0] - a[0]) < 8;
    const ends = column
      ? [
          [a[0], Math.max(0, a[1] - 20)],
          [z[0], box.height],
        ]
      : [
          [0, a[1] + 28],
          [box.width, Math.max(6, z[1] - 24)],
        ];
    path.setAttribute(
      'd',
      'M' + [ends[0], ...pts, ends[1]].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')
    );
  };
  buildStepsPath();
  addEventListener('resize', buildStepsPath);

  // Layanan Promosi Server Minecraft
  setText('#services-eyebrow', cfg.services.eyebrow);
  setText('#services-heading', cfg.services.heading);
  setText('#services-desc', cfg.services.description);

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
  setText('#contact-eyebrow', cfg.contact.eyebrow);
  setText('#contact-heading', cfg.contact.heading);
  setText('#contact-lead', cfg.contact.lead);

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

  setText('#contact-discord', cfg.contact.discord.username);

  const discordInviteBtn = qs('#contact-discord-link');
  if (discordInviteBtn) {
    if (cfg.contact.discord.inviteUrl) {
      discordInviteBtn.href = cfg.contact.discord.inviteUrl;
      discordInviteBtn.hidden = false;
    } else {
      discordInviteBtn.hidden = true;
    }
  }

  const closingWord = qs('#closing-word');
  if (closingWord) {
    const word = cfg.contact.closingWord || 'Siap Tayang';
    closingWord.textContent = word;
    closingWord.style.setProperty('--len', String(Math.max(word.length, 6)));
  }

  // Footer continuous slow ticker
  const footerTickerTrack = qs('#footer-ticker-track');
  if (footerTickerTrack && Array.isArray(cfg.contact.footerTicker)) {
    footerTickerTrack.innerHTML = '';
    cfg.contact.footerTicker.forEach((txt) => {
      const span = document.createElement('span');
      span.textContent = txt;
      footerTickerTrack.appendChild(span);
    });
  }
  setText('#footer-about', cfg.brand.footerBio);
  setText(
    '#footer-copy',
    `© ${cfg.brand.copyrightYear} ${cfg.brand.name} — Layanan Promosi Server Minecraft`
  );

  /* ==========================================================================
   * 2. INTERACTIVE CONTROLS (Theme Switch, Menu, Discord Copy, Lightbox)
   * ========================================================================== */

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

      if (!prefersReduced) {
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

  // Native <dialog> Video Lightbox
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

  // Mobile / reduced-motion horizontal scroll controls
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
   * 3. VIDEO AUTOPLAY ON VISIBILITY
   * ========================================================================== */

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
   * 4. GSAP / LENIS KINETIC CHOREOGRAPHY
   * ========================================================================== */

  if (!root.classList.contains('motion') || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const hasSplit = !!window.SplitText;
  if (hasSplit) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  ScrollTrigger.addEventListener('refreshInit', buildStepsPath);

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const loaded = new Promise((r) =>
    document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })
  );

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

  // Hero diamond window reveal + vertical stretch (exact Saturday Stampede choreography on desktop >= 768px)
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

  const whileVisible = (el, play, pause) =>
    watch([el], (_, visible) => (visible ? play() : pause()), { once: false, margin: '0px' });

  Promise.all([loaded, fontsReady]).then(() => {
    buildStepsPath();

    // Gentle character wave on Hero stacked PORTOFOLIO
    if (heroSec && hasSplit) {
      const chars = [];
      qsa('.hero__stack .fill', heroSec).forEach((f) => {
        chars.push(...SplitText.create(f, { type: 'chars' }).chars);
      });
      if (chars.length) {
        gsap.set(chars, { willChange: 'transform' });
        const wave = gsap.to(chars, {
          scaleY: 0.88,
          transformOrigin: '50% 50%',
          duration: 1.7,
          ease: 'sine.inOut',
          stagger: { each: 0.08, repeat: -1, yoyo: true },
          paused: true,
        });
        whileVisible(
          heroSec,
          () => wave.play(),
          () => wave.pause()
        );
      }
    }

    // Continuous slow-tempo Footer ticker (never pauses on hover, steady slow flow)
    qsa('[data-ticker]').forEach((t) => {
      const track = qs('.ticker__track', t);
      if (!track) return;
      const items = [...track.children];
      const w0 = track.scrollWidth;
      if (!items.length || !w0) return;

      const copies = Math.ceil(t.clientWidth / w0) + 2;
      for (let c = 0; c < copies; c++) {
        const frag = document.createDocumentFragment();
        items.forEach((i) => {
          const clone = i.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          frag.append(clone);
        });
        track.append(frag);
      }

      const speedPx = parseFloat(t.dataset.speed) || 24;
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: -w0,
          duration: w0 / speedPx,
          ease: 'none',
          repeat: -1,
        }
      );
    });

    // Reveal items (facts & ID cards)
    qsa('[data-reveal]').forEach((el, idx) => {
      gsap.set(el, { y: 30 });
      watch(
        [el],
        () =>
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: el.dataset.crewCard ? Number(el.dataset.crewCard) * 0.12 : 0,
            ease: 'power3.out',
            clearProps: 'transform',
          }),
        { margin: '0px 0px -3% 0px' }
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

    // Rubber-band kinetic characters on Prinsip Kerja (exact Saturday Stampede effect)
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
          .fromTo(chars, { scaleY: 0.14 }, { scaleY: 1, ease: 'back.out(1.7)', duration: 1, stagger: 0.06 })
          .to(chars, { scaleY: 1.32, ease: 'power2.in', duration: 1, stagger: 0.04 }, '+=0.4');
      });
    }

    // Alur Kerja drawing SVG line + step reveal
    if (stepsSec) {
      const wrap = qs('.steps__wrap', stepsSec);
      const path = qs('.steps__line path', stepsSec);
      const stepEls = qsa('.step', stepsSec);
      if (wrap && path && stepEls.length) {
        const len = () => path.getTotalLength() || 1;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: 'top 84%',
            end: 'bottom 80%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(
          path,
          { strokeDasharray: () => len(), strokeDashoffset: () => len() },
          { strokeDashoffset: 0, ease: 'none', duration: 1 },
          0
        );
        stepEls.forEach((s, i) =>
          tl.fromTo(
            s,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
            (i / stepEls.length) * 0.85
          )
        );
      }
    }

    // Pricing cards subtle rise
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

    // Contact photo & giant closing word
    const contactSec = qs('.contact');
    if (contactSec) {
      const type = qs('.contact__type .fills', contactSec);
      const photo = qs('.contact__photo', contactSec);
      const st = { trigger: contactSec, start: 'top bottom', end: 'top top', scrub: 0.6 };
      if (type) gsap.fromTo(type, { yPercent: 48 }, { yPercent: 0, ease: 'none', scrollTrigger: st });
      if (photo) {
        gsap.fromTo(
          photo,
          { scale: 1.12 },
          { scale: 1, ease: 'none', scrollTrigger: { ...st, end: 'bottom bottom' } }
        );
      }
    }

    requestAnimationFrame(() => {
      buildStepsPath();
      ScrollTrigger.refresh();
    });
  });
})();
