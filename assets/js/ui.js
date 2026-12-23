/* =========================================================
   CULTMACHINE — shared UI: chrome, cards, modal, lightbox
   ========================================================= */

window.CM = window.CM || {};

CM.ui = (() => {
  const { escapeHtml: esc, formatDate, truncate } = CM.util;

  const icons = {
    sigil: `<svg class="sigil" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 1.5 24.6 12.4 35.5 7.9 31 18.8 40 20 31 21.2 35.5 32.1 24.6 27.6 20 38.5 15.4 27.6 4.5 32.1 9 21.2 0 20 9 18.8 4.5 7.9 15.4 12.4Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>
      <circle cx="20" cy="20" r="6.4" stroke="currentColor" stroke-width="1.1"/>
      <circle cx="20" cy="20" r="1.9" fill="currentColor"/>
    </svg>`,
    play: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.4"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="1.4"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.4"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="1.4"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" stroke="currentColor" stroke-width="1.3"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" stroke="currentColor" stroke-width="1.3"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="1.4"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" stroke="currentColor" stroke-width="1.4"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.4"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1" stroke="currentColor" stroke-width="1.3"/><circle cx="9" cy="10" r="1.6" stroke="currentColor" stroke-width="1.2"/><path d="m4 18 5-5 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.2"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" stroke="currentColor" stroke-width="1.3"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="18" cy="5" r="2.4" stroke="currentColor" stroke-width="1.3"/><circle cx="6" cy="12" r="2.4" stroke="currentColor" stroke-width="1.3"/><circle cx="18" cy="19" r="2.4" stroke="currentColor" stroke-width="1.3"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1" stroke="currentColor" stroke-width="1.3"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M16 8l4 4-4 4M20 12H9" stroke="currentColor" stroke-width="1.3"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 5 5L20 6" stroke="currentColor" stroke-width="1.5"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 2.5 20h19L12 3Z" stroke="currentColor" stroke-width="1.3"/><path d="M12 9v5M12 17v.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
    fav: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4.5 14 9l5 .7-3.7 3.5.9 5.3-4.2-2.4L7.8 18.5l.9-5.3L5 9.7 10 9l2-4.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`
  };

  function headerTemplate(page) {
    const link = (key, href, label) => `
      <a href="${href}" class="${page === key ? "is-active" : ""}" ${page === key ? 'aria-current="page"' : ""}>${label}</a>`;
    return `
      <header class="site-header" id="siteHeader">
        <div class="header__inner">
          <a class="brand" href="index.html" aria-label="Cultmachine — на главную">
            <span class="brand__mark">${icons.sigil}</span>
            <span class="brand__text">
              <span class="brand__name">Cultmachine</span>
              <span class="brand__sub">Grimdark Archive</span>
            </span>
          </a>
          <nav class="nav" id="siteNav" aria-label="Основная навигация">
            ${link("home", "index.html", "Главная")}
            ${link("video", "video.html", "Видео")}
            ${link("music", "music.html", "Музыка")}
            ${link("other", "other.html", "Разное")}
            ${link("about", "about.html", "О сайте")}
          </nav>
          <button class="nav-toggle" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="siteNav" data-nav-toggle>
            <span>${icons.menu}</span>
            <span class="nav-toggle__close">${icons.close}</span>
          </button>
        </div>
      </header>`;
  }

  function footerTemplate() {
    const year = CM.config.year || new Date().getFullYear();
    const version = CM.config.version || "1.4";
    const email = CM.config.email || "example@.com";
    return `
      <footer class="site-footer">
        <div class="footer__glow" aria-hidden="true"></div>
        <div class="footer__inner">
          <div class="footer__top">
            <div class="footer__brand">
              <span class="brand__mark">${icons.sigil}</span>
              <div>
                <div class="footer__name">Cultmachine</div>
                <p class="footer__tag">Миниатюры, краски и звуки варп-кузницы.</p>
              </div>
            </div>
            <div class="footer__side">
              <nav class="footer__nav" aria-label="Навигация в подвале">
                <a href="index.html">Главная</a>
                <a href="video.html">Видео</a>
                <a href="music.html">Музыка</a>
                <a href="other.html">Разное</a>
                <a href="about.html">О сайте</a>
              </nav>
              <div class="footer__meta">
                <a href="mailto:${esc(email)}">${esc(email)}</a>
                <span>v${esc(version)} · ${esc(year)}</span>
              </div>
            </div>
          </div>
          <p class="footer__disclaimer">
            This website is completely unofficial and in no way endorsed by Games Workshop Limited.
          </p>
          <div class="footer__bottom">
            <span>© ${year} Cultmachine. Fan project. No affiliation with Games Workshop.</span>
            <span class="footer__note">Static fan archive · no tracking</span>
          </div>
        </div>
      </footer>`;
  }

  function mountChrome() {
    const page = document.body.dataset.page || "";
    const header = document.querySelector("[data-site-header]");
    const footer = document.querySelector("[data-site-footer]");
    if (header) header.innerHTML = headerTemplate(page);
    if (footer) footer.innerHTML = footerTemplate();

    const main = document.querySelector("main");
    if (main && !main.id) main.id = "main-content";
    if (!document.querySelector(".skip-link")) {
      const skip = document.createElement("a");
      skip.className = "skip-link";
      skip.href = "#main-content";
      skip.textContent = "К содержанию";
      document.body.prepend(skip);
    }

    const headerNode = document.getElementById("siteHeader");
    const toggle = document.querySelector("[data-nav-toggle]");

    document.addEventListener(
      "error",
      (event) => {
        const image = event.target;
        if (image.tagName !== "IMG" || !image.dataset.fallback) return;
        if (image.src.endsWith(image.dataset.fallback)) return;
        image.src = image.dataset.fallback;
      },
      true
    );

    let toTop = document.querySelector(".to-top");
    if (!toTop) {
      toTop = document.createElement("button");
      toTop.className = "to-top";
      toTop.type = "button";
      toTop.setAttribute("aria-label", "Наверх");
      toTop.innerHTML = icons.arrowUp;
      toTop.addEventListener("click", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      });
      document.body.appendChild(toTop);
    }

    const onScroll = () => {
      if (!headerNode) return;
      headerNode.classList.toggle("is-scrolled", window.scrollY > 24);
      if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle && headerNode) {
      const close = () => {
        headerNode.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      };
      toggle.addEventListener("click", () => {
        const open = !headerNode.classList.contains("is-open");
        headerNode.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("nav-open", open);
      });
      headerNode.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", close));
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close();
      });
    }
  }

  /* ---------------- cards ---------------- */

  function videoCover(video) {
    return video.cover || CM.util.youtubeThumb(video.youtubeUrl) || "assets/img/thumbs/hero.jpg";
  }

  function favButton(type, id) {
    const active = !!(CM.favorites && CM.favorites.has(type, id));
    const label = active ? "Убрать из избранного" : "В избранное";
    return `<button class="fav-btn ${active ? "is-active" : ""}" type="button" data-fav-toggle="${esc(type)}:${esc(id)}" aria-pressed="${active ? "true" : "false"}" aria-label="${label}" title="${label}">${icons.fav}</button>`;
  }

  function syncFavButtons(root = document) {
    if (!CM.favorites) return;
    root.querySelectorAll("[data-fav-toggle]").forEach((btn) => {
      const raw = btn.getAttribute("data-fav-toggle") || "";
      const parts = raw.split(":");
      const type = parts.shift();
      const id = parts.join(":");
      const active = CM.favorites.has(type, id);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      const label = active ? "Убрать из избранного" : "В избранное";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function videoCard(video, index = 0) {
    const topic = CM.Store.getTopic(video.topicId);
    const cover = videoCover(video);
    return `
      <article class="video-card reveal" style="--i:${index}">
        ${favButton("video", video.id)}
        <a class="video-card__link" href="video.html?v=${encodeURIComponent(video.slug)}" data-video-open="${esc(video.slug)}">
          <div class="video-card__media">
            <img src="${esc(cover)}" alt="${esc(video.title)}" loading="lazy" decoding="async" data-fallback="assets/img/thumbs/hero.jpg">
            <span class="video-card__shade" aria-hidden="true"></span>
            <span class="play-badge" aria-hidden="true">${icons.play}</span>
          </div>
          <div class="video-card__body">
            <div class="video-card__meta">
              <time datetime="${esc(video.createdAt || "")}">${esc(formatDate(video.createdAt))}</time>
              <span class="dot" aria-hidden="true"></span>
              <span>${esc((video.tags && video.tags[0]) || "Архив")}</span>
            </div>
            <h3 class="video-card__title">${esc(video.title)}</h3>
            <p class="video-card__text">${esc(truncate(video.description, 120))}</p>
            <span class="video-card__more">Смотреть сюжет ${icons.arrow}</span>
          </div>
        </a>
      </article>`;
  }

  function topicCard(topic, index = 0) {
    const count = CM.Store.topicVideoCount(topic.id);
    return `
      <a class="topic-card reveal" style="--i:${index}" href="video.html?topic=${encodeURIComponent(topic.slug)}">
        <img src="${esc(topic.cover || "assets/img/thumbs/hero.jpg")}" alt="" loading="lazy" decoding="async">
        <span class="topic-card__shade" aria-hidden="true"></span>
        <span class="topic-card__body">
          <span class="topic-card__index">${String(index + 1).padStart(2, "0")}</span>
          <span class="topic-card__title">${esc(topic.title)}</span>
          <span class="topic-card__desc">${esc(truncate(topic.description, 90))}</span>
          <span class="topic-card__count">${count} ${plural(count, "запись", "записи", "записей")}</span>
        </span>
      </a>`;
  }

  function trackCard(track, index = 0) {
    const cover = track.cover || CM.util.youtubeThumb(track.youtubeUrl) || "assets/img/thumbs/baal.jpg";
    return `
      <article class="track reveal" style="--i:${index}">
        <button class="track__button" type="button" data-track-open="${esc(track.id)}" aria-label="Слушать ${esc(track.title)}">
          <span class="track__index">${String(index + 1).padStart(2, "0")}</span>
          <span class="track__cover">
            <img src="${esc(cover)}" alt="" loading="lazy" decoding="async">
            <span class="track__play">${icons.play}</span>
          </span>
          <span class="track__body">
            <span class="track__title">${esc(track.title)}</span>
            <span class="track__text">${esc(truncate(track.description, 88))}</span>
            <span class="track__tags">${(track.tags || []).slice(0, 3).map((tag) => `<span>${esc(tag)}</span>`).join("")}</span>
          </span>
          <span class="track__wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          <span class="track__listen">Слушать</span>
        </button>
        ${favButton("track", track.id)}
      </article>`;
  }

  function textCard(text, index = 0) {
    const media = text.image
      ? `<div class="lore-card__media" aria-hidden="true"><img src="${esc(text.image)}" alt="" loading="lazy" decoding="async"><span class="lore-card__shade"></span></div>`
      : `<span class="lore-card__mark" aria-hidden="true">⟁</span>`;
    return `
      <article class="lore-card reveal ${text.image ? "lore-card--has-image" : ""}" style="--i:${index}">
        ${favButton("text", text.id)}
        ${media}
        <span class="lore-card__source">${esc(text.source)}</span>
        <h3 class="lore-card__title">${esc(text.title)}</h3>
        <p class="lore-card__text">${esc(truncate(text.body, 220))}</p>
        <button class="lore-card__more" type="button" data-text-open="${esc(text.id)}">
          Читать
          ${icons.arrow}
        </button>
      </article>`;
  }

  function plural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  /* ---------------- modal ---------------- */

  let activeModal = null;
  let lastFocused = null;

  function openModal({ title = "", body = "", className = "", wide = false }) {
    closeModal();
    lastFocused = document.activeElement;
    const root = document.createElement("div");
    root.className = `modal ${className}`.trim();
    root.innerHTML = `
      <div class="modal__backdrop" data-modal-close></div>
      <div class="modal__dialog ${wide ? "modal__dialog--wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title || "Окно")}">
        <button class="modal__close" type="button" aria-label="Закрыть" data-modal-close>${icons.close}</button>
        ${body}
      </div>`;
    document.body.appendChild(root);
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => root.classList.add("is-open"));
    root.querySelectorAll("[data-modal-close]").forEach((node) => {
      node.addEventListener("click", closeModal);
    });
    const focusTarget = root.querySelector("[data-modal-focus]") || root.querySelector(".modal__close");
    if (focusTarget) focusTarget.focus({ preventScroll: true });
    activeModal = root;
    document.addEventListener("keydown", onModalKey);
    return { root, close: closeModal };
  }

  function onModalKey(event) {
    if (event.key === "Escape") closeModal();
    if (event.key === "Tab" && activeModal) {
      const focusable = activeModal.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function closeModal() {
    if (!activeModal) return;
    const root = activeModal;
    activeModal = null;
    document.removeEventListener("keydown", onModalKey);
    root.classList.remove("is-open");
    const iframe = root.querySelector("iframe");
    if (iframe) iframe.src = "about:blank";
    setTimeout(() => root.remove(), 220);
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
  }

  function youtubeEmbed(videoId, title = "", portrait = false) {
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    return `<div class="embed-block ${portrait ? "embed-block--portrait" : ""}">
      <div class="embed ${portrait ? "embed--portrait" : ""}">
        <iframe src="https://www.youtube.com/embed/${esc(videoId)}?autoplay=1&rel=0&modestbranding=1&playsinline=1&controls=0&disablekb=1"
          title="${esc(title || "Видео")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="embed__footer">
        <span>${portrait ? "Вертикальное видео." : "Плеер не запускается?"} <a href="${watchUrl}" target="_blank" rel="noopener">Смотреть на YouTube ${icons.external}</a></span>
      </div>
    </div>`;
  }

  function openVideoModal(video) {
    const topic = CM.Store.getTopic(video.topicId);
    const section = topic?.section || "warhammer";
    const playlist = CM.Store.listVideos({ section });
    const index = playlist.findIndex((item) => item.id === video.id);
    const hasNav = playlist.length > 1 && index >= 0;
    const prevVideo = hasNav ? playlist[(index - 1 + playlist.length) % playlist.length] : null;
    const nextVideo = hasNav ? playlist[(index + 1) % playlist.length] : null;
    const nav = hasNav
      ? `<div class="track-modal__nav video-modal__nav">
          <button class="track-nav" type="button" data-video-step="-1" title="${esc(prevVideo.title)}" aria-label="\u041f\u0440\u0435\u0434\u044b\u0434\u0443\u0449\u0435\u0435 \u0432\u0438\u0434\u0435\u043e: ${esc(prevVideo.title)}">\u2190 \u041d\u0430\u0437\u0430\u0434</button>
          <span class="track-nav__count">${String(index + 1).padStart(2, "0")} / ${String(playlist.length).padStart(2, "0")}</span>
          <button class="track-nav" type="button" data-video-step="1" title="${esc(nextVideo.title)}" aria-label="\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0435 \u0432\u0438\u0434\u0435\u043e: ${esc(nextVideo.title)}">\u0414\u0430\u043b\u0435\u0435 \u2192</button>
        </div>`
      : "";

    const ytId = CM.util.youtubeId(video.youtubeUrl);
    const portrait = CM.util.isShorts(video.youtubeUrl);
    const gallery = (video.gallery || []).filter(Boolean);
    const body = `
      <div class="video-modal">
        <div class="video-modal__player" data-modal-focus tabindex="-1">
          ${ytId ? youtubeEmbed(ytId, video.title, portrait) : `<div class="embed embed--empty">Видео недоступно</div>`}
        </div>
        <div class="video-modal__body">
          ${nav}
          <div class="video-modal__meta">

            <time datetime="${esc(video.createdAt || "")}">${esc(formatDate(video.createdAt))}</time>
            ${video.featured ? `<span class="chip chip--blood">Выбор редакции</span>` : ""}
            ${favButton("video", video.id)}
            <button class="share-link" type="button" data-share-video>${icons.share}<span>Поделиться</span></button>
          </div>
          <h2 class="video-modal__title">${esc(video.title)}</h2>
          <div class="prose prose--small">${paragraphs(video.description)}</div>
          ${video.tags?.length ? `<div class="tag-row">${video.tags.map((tag) => `<span class="tag">#${esc(tag)}</span>`).join("")}</div>` : ""}
          ${
            gallery.length
              ? `<div class="gallery-block">
                  <div class="gallery-block__head">
                    <h3>Галерея</h3>
                    <span>${gallery.length} ${plural(gallery.length, "кадр", "кадра", "кадров")}</span>
                  </div>
                  <div class="gallery-grid">
                    ${gallery
                      .map(
                        (src, i) => `<button class="gallery-grid__item" type="button" data-gallery-index="${i}" aria-label="Открыть изображение ${i + 1}">
                          <img src="${esc(src)}" alt="${esc(video.title)} — кадр ${i + 1}" loading="lazy" decoding="async">
                        </button>`
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }
        </div>
      </div>`;

    const modal = openModal({
      title: video.title,
      body,
      className: `modal--video${portrait ? " modal--portrait" : ""}`,
      wide: !portrait
    });
    const shareButton = modal.root.querySelector("[data-share-video]");
    if (shareButton) {
      shareButton.addEventListener("click", () => shareVideo(video));
    }
    modal.root.querySelectorAll("[data-gallery-index]").forEach((button) => {
      button.addEventListener("click", () => {
        lightbox(gallery, Number(button.dataset.galleryIndex));
      });
    });

    if (hasNav) {
      modal.root.querySelectorAll("[data-video-step]").forEach((button) => {
        button.addEventListener("click", () => {
          const step = Number(button.getAttribute("data-video-step"));
          const target = playlist[(index + step + playlist.length) % playlist.length];
          openVideoModal(target);
          if (history.replaceState) {
            history.replaceState(null, "", `#video=${encodeURIComponent(target.slug)}`);
          }
        });
      });
    }
  }

  function shareUrl(video) {
    const topic = CM.Store.getTopic(video.topicId);
    const page = topic?.section === "other" ? "other.html" : "video.html";
    return new URL(`${page}#video=${encodeURIComponent(video.slug)}`, location.href).href;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      area.remove();
      return copied;
    }
  }

  async function shareVideo(video) {
    const url = shareUrl(video);
    if (navigator.share) {
      try {
        await navigator.share({ title: `${video.title} — Cultmachine`, url });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    const copied = await copyText(url);
    toast(copied ? "Ссылка на видео скопирована" : "Не удалось скопировать ссылку", copied ? "success" : "error");
  }

    const PLAYER_KEY = "cm_player_v1";

  function getPlayerPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PLAYER_KEY) || "{}");
      const repeat = ["off", "all", "one"].includes(raw.repeat) ? raw.repeat : "off";
      const autoplayNext = raw.autoplayNext !== false;
      return { repeat, autoplayNext };
    } catch {
      return { repeat: "off", autoplayNext: true };
    }
  }

  function setPlayerPrefs(next) {
    const prefs = { ...getPlayerPrefs(), ...next };
    localStorage.setItem(PLAYER_KEY, JSON.stringify(prefs));
    return prefs;
  }

  function openTrackModal(track, options = {}) {
    const ytId = CM.util.youtubeId(track.youtubeUrl);
    const hasAudio = Boolean(track.audioUrl);
    const playlist = CM.Store.listTracks();
    const index = playlist.findIndex((item) => item.id === track.id);
    const hasNav = playlist.length > 1 && index >= 0;
    const prevTrack = hasNav ? playlist[(index - 1 + playlist.length) % playlist.length] : null;
    const nextTrack = hasNav ? playlist[(index + 1) % playlist.length] : null;
    const nav = hasNav
      ? `<div class="track-modal__nav">
          <button class="track-nav" type="button" data-track-step="-1" title="${esc(prevTrack.title)}" aria-label="Предыдущий трек: ${esc(prevTrack.title)}">← Назад</button>
          <span class="track-nav__count">${String(index + 1).padStart(2, "0")} / ${String(playlist.length).padStart(2, "0")}</span>
          <button class="track-nav" type="button" data-track-step="1" title="${esc(nextTrack.title)}" aria-label="Следующий трек: ${esc(nextTrack.title)}">Далее →</button>
        </div>`
      : "";
    const body = `
      <div class="track-modal">
        <div class="track-modal__cover">
          <img src="${esc(track.cover || CM.util.youtubeThumb(track.youtubeUrl) || "assets/img/thumbs/baal.jpg")}" alt="${esc(track.title)}">
          <span class="track-modal__badge">Cultmachine archive</span>
        </div>
        <div class="track-modal__body">
          ${nav}
          <span class="eyebrow">Из архива музыки</span>
          <h2 class="track-modal__title">${esc(track.title)}</h2>
          <div class="prose prose--small">${paragraphs(track.description)}</div>
          ${track.tags?.length ? `<div class="tag-row">${track.tags.map((tag) => `<span class="tag">#${esc(tag)}</span>`).join("")}</div>` : ""}
          <div class="track-modal__actions">
            ${favButton("track", track.id)}
            ${hasAudio ? `
              <button class="player-toggle" type="button" data-player-autoplay aria-pressed="false" title="Автопереход к следующему треку">Авто: вкл</button>
              <button class="player-toggle" type="button" data-player-repeat aria-pressed="false" title="Режим повтора">Повтор: выкл</button>
            ` : ""}
          </div>
          <div class="track-modal__player" data-modal-focus tabindex="-1">
            ${
              hasAudio
                ? `<audio controls ${options.autoplay === false ? "" : "autoplay"} src="${esc(track.audioUrl)}"></audio>`
                : ytId
                  ? youtubeEmbed(ytId, track.title, CM.util.isShorts(track.youtubeUrl))
                  : `<div class="embed embed--empty">Нечего проигрывать</div>`
            }
          </div>
          <p class="track-modal__note">${hasAudio ? "Трек играет локально из архива. Можно включить автопереход и повтор." : "Плеер появляется только после нажатия play, чтобы не тормозить страницу."}</p>
        </div>
      </div>`;
    const modal = openModal({ title: track.title, body, className: "modal--track", wide: true });

    function syncPlayerControls() {
      const prefs = getPlayerPrefs();
      const autoplayBtn = modal.root.querySelector("[data-player-autoplay]");
      const repeatBtn = modal.root.querySelector("[data-player-repeat]");
      if (autoplayBtn) {
        autoplayBtn.classList.toggle("is-active", prefs.autoplayNext);
        autoplayBtn.setAttribute("aria-pressed", prefs.autoplayNext ? "true" : "false");
        autoplayBtn.textContent = `Авто: ${prefs.autoplayNext ? "вкл" : "выкл"}`;
      }
      if (repeatBtn) {
        const active = prefs.repeat !== "off";
        repeatBtn.classList.toggle("is-active", active);
        repeatBtn.setAttribute("aria-pressed", active ? "true" : "false");
        const label = prefs.repeat === "one" ? "Повтор: трек" : prefs.repeat === "all" ? "Повтор: все" : "Повтор: выкл";
        repeatBtn.textContent = label;
        repeatBtn.title = "Режим повтора: выкл / все / один трек";
      }
    }

    function goTo(step, auto) {
      if (!hasNav) return;
      const target = playlist[(index + step + playlist.length) % playlist.length];
      openTrackModal(target, { autoplay: auto !== false });
    }

    if (hasNav) {
      modal.root.querySelectorAll("[data-track-step]").forEach((button) => {
        button.addEventListener("click", () => {
          const step = Number(button.getAttribute("data-track-step"));
          goTo(step, true);
        });
      });
    }

    const audio = modal.root.querySelector("audio");
    if (audio) {
      syncPlayerControls();

      const autoplayBtn = modal.root.querySelector("[data-player-autoplay]");
      const repeatBtn = modal.root.querySelector("[data-player-repeat]");
      if (autoplayBtn) {
        autoplayBtn.addEventListener("click", () => {
          const prefs = getPlayerPrefs();
          setPlayerPrefs({ autoplayNext: !prefs.autoplayNext });
          syncPlayerControls();
        });
      }
      if (repeatBtn) {
        repeatBtn.addEventListener("click", () => {
          const prefs = getPlayerPrefs();
          const nextRepeat = prefs.repeat === "off" ? "all" : prefs.repeat === "all" ? "one" : "off";
          setPlayerPrefs({ repeat: nextRepeat });
          syncPlayerControls();
        });
      }

      audio.addEventListener("ended", () => {
        const prefs = getPlayerPrefs();
        if (prefs.repeat === "one") {
          audio.currentTime = 0;
          audio.play().catch(() => {});
          return;
        }
        if (!hasNav) {
          if (prefs.repeat === "all") {
            audio.currentTime = 0;
            audio.play().catch(() => {});
          }
          return;
        }
        const isLast = index === playlist.length - 1;
        if (prefs.repeat === "all") {
          goTo(1, true);
          return;
        }
        if (prefs.autoplayNext && !isLast) {
          goTo(1, true);
        }
      });
    }
  }

  function openTextModal(text) {
    const playlist = CM.Store.listTexts();
    const index = playlist.findIndex((item) => item.id === text.id);
    const hasNav = playlist.length > 1 && index >= 0;
    const prevText = hasNav ? playlist[(index - 1 + playlist.length) % playlist.length] : null;
    const nextText = hasNav ? playlist[(index + 1) % playlist.length] : null;
    const nav = hasNav
      ? `<div class="track-modal__nav lore-reader__nav">
          <button class="track-nav" type="button" data-text-step="-1" title="${esc(prevText.title)}" aria-label="Предыдущий текст: ${esc(prevText.title)}">← Назад</button>
          <span class="track-nav__count">${String(index + 1).padStart(2, "0")} / ${String(playlist.length).padStart(2, "0")}</span>
          <button class="track-nav" type="button" data-text-step="1" title="${esc(nextText.title)}" aria-label="Следующий текст: ${esc(nextText.title)}">Далее →</button>
        </div>`
      : "";

    const bg = text.image
      ? `<div class="lore-reader__bg" aria-hidden="true"><img src="${esc(text.image)}" alt="" loading="eager" decoding="async"><span class="lore-reader__bg-shade"></span></div>`
      : "";
    const body = `
      <article class="lore-reader ${text.image ? "lore-reader--has-bg" : ""}">
        ${bg}
        <div class="lore-reader__content">
          <span class="eyebrow">${esc(text.source)}</span>
          <div class="lore-reader__head">
            <h2 class="lore-reader__title">${esc(text.title)}</h2>
            ${favButton("text", text.id)}
          </div>
          ${nav}
          <div class="prose lore-reader__prose">${paragraphs(text.body)}</div>
          <p class="lore-reader__note">Фанатский текст, написанный для Cultmachine. Не является официальным материалом Games Workshop.</p>
        </div>
      </article>`;
    const modal = openModal({ title: text.title, body, className: "modal--lore" });

    if (hasNav) {
      modal.root.querySelectorAll("[data-text-step]").forEach((button) => {
        button.addEventListener("click", () => {
          const step = Number(button.getAttribute("data-text-step"));
          const target = playlist[(index + step + playlist.length) % playlist.length];
          openTextModal(target);
        });
      });
    }
  }

function paragraphs(text) {
    return String(text || "")
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((part) => `<p>${esc(part).replace(/\n/g, "<br>")}</p>`)
      .join("");
  }

  /* ---------------- lightbox ---------------- */

  function lightbox(images, start = 0) {
    if (!images || !images.length) return;
    let index = Math.max(0, Math.min(start, images.length - 1));
    const root = document.createElement("div");
    root.className = "lightbox is-open";
    root.innerHTML = `
      <button class="lightbox__close" type="button" aria-label="Закрыть">${icons.close}</button>
      <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Предыдущее">‹</button>
      <figure class="lightbox__figure">
        <img src="${esc(images[index])}" alt="Просмотр изображения ${index + 1}">
        <figcaption><span>${index + 1} / ${images.length}</span></figcaption>
      </figure>
      <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Следующее">›</button>`;
    document.body.appendChild(root);
    document.body.classList.add("modal-open");

    const image = root.querySelector("img");
    const counter = root.querySelector("figcaption span");
    const close = () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
      if (document.querySelector(".modal.is-open")) document.body.classList.add("modal-open");
      root.remove();
    };
    const show = (next) => {
      index = (next + images.length) % images.length;
      image.style.opacity = "0";
      const loader = new Image();
      loader.onload = () => {
        image.src = images[index];
        image.style.opacity = "1";
      };
      loader.src = images[index];
      counter.textContent = `${index + 1} / ${images.length}`;
    };
    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    };
    root.querySelector(".lightbox__close").addEventListener("click", close);
    root.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(index - 1));
    root.querySelector(".lightbox__nav--next").addEventListener("click", () => show(index + 1));
    root.addEventListener("click", (event) => {
      if (event.target === root) close();
    });
    document.addEventListener("keydown", onKey);
  }

  /* ---------------- toasts ---------------- */

  function toast(message, type = "info", timeout = 4200) {
    let container = document.querySelector(".toasts");
    if (!container) {
      container = document.createElement("div");
      container.className = "toasts";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const node = document.createElement("div");
    node.className = `toast toast--${type}`;
    node.innerHTML = `<span class="toast__icon">${type === "error" ? icons.alert : icons.check}</span><span>${esc(message)}</span>`;
    container.appendChild(node);
    requestAnimationFrame(() => node.classList.add("is-in"));
    setTimeout(() => {
      node.classList.remove("is-in");
      setTimeout(() => node.remove(), 300);
    }, timeout);
  }

  /* ---------------- reveal ---------------- */

  let revealObserver = null;

  function observeReveals(root = document) {
    const items = root.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("is-hidden");
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
    }
    items.forEach((item) => {
      item.classList.add("is-hidden");
      revealObserver.observe(item);
    });
  }

  return {
    icons,
    mountChrome,
    videoCard,
    topicCard,
    trackCard,
    textCard,
    videoCover,
    plural,
    openModal,
    closeModal,
    openVideoModal,
    openTrackModal,
    openTextModal,
    lightbox,
    toast,
    observeReveals,
    paragraphs,
    favButton,
    syncFavButtons
  };
})();
