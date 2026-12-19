(function () {
  "use strict";

  var LANG_STORAGE_KEY = "nebula_lang";
  var DRAFT_STORAGE_KEY = "nebula_draft_preview_json";
  var CONTENT_CACHE_KEY = "nebula_content_cache_json";
  var VIEW_ORDER = ["overview", "creators", "showings"];

  var shared = window.NebulaShared;
  var sanitizeParsedJson = shared.sanitizeParsedJson;
  var t = shared.t;
  var isValidEmail = shared.isValidEmail;
  var safeHref = shared.safeHref;
  var safeMediaSrc = shared.safeMediaSrc;
  var FALLBACK_CONTENT = shared.DEFAULT_CONTENT;

  var appData = FALLBACK_CONTENT;
  var currentLang = "en";
  var currentView = "overview";
  var activeShowingKey = null;
  var toastTimer = null;
  var cachedPanels = null;
  var cachedNavTabs = null;
  var cachedViewport = null;
  var cachedI18nNodes = null;
  var cachedLangOptions = null;
  var cachedMeta = null;
  var lastSectionSnapshots = {
    hero: "",
    about: "",
    creators: "",
    showings: "",
    navFooter: ""
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function parseVideoSource(rawUrl) {
    var src = safeMediaSrc(rawUrl);
    if (!src) return null;

    if (/^https?:/i.test(src)) {
      try {
        var u = new URL(src);
        var host = u.hostname.replace(/^www\./i, "").toLowerCase();
        var ytId = "";
        if (host === "youtu.be") {
          ytId = u.pathname.replace(/^\/+/, "").split("/")[0];
        } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
          if (u.pathname === "/watch") {
            ytId = u.searchParams.get("v") || "";
          } else {
            var ytMatch = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
            if (ytMatch) ytId = ytMatch[1];
          }
        }
        if (ytId && /^[a-zA-Z0-9_-]{6,20}$/.test(ytId)) {
          return {
            type: "iframe",
            src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(ytId) + "?rel=0&modestbranding=1"
          };
        }

        if (host === "vimeo.com" || host === "player.vimeo.com") {
          var vMatch = u.pathname.match(/\/(?:video\/)?(\d{4,16})(?:$|\/|\?)/);
          if (vMatch) {
            return {
              type: "iframe",
              src: "https://player.vimeo.com/video/" + encodeURIComponent(vMatch[1]) + "?dnt=1&title=0&byline=0&portrait=0"
            };
          }
        }
      } catch (e) { /* fall through to direct video check */ }
    }

    if (/\.(mp4|webm|ogg|mov|m4v)(?:[?#].*)?$/i.test(src) || src.indexOf("assets/") === 0) {
      return { type: "video", src: src };
    }
    return null;
  }

  var INLINE_LINK_RE = /\[([^\]\r\n]+)\]\(([^\s)]+(?:\([^\s)]*\)[^\s)]*)*)\)/g;

  function stripInlineLinks(text) {
    return String(text || "").replace(INLINE_LINK_RE, "$1");
  }

  function setRichText(node, rawText) {
    var str = String(rawText || "");
    node.replaceChildren();
    INLINE_LINK_RE.lastIndex = 0;
    var lastIdx = 0;
    var match;
    while ((match = INLINE_LINK_RE.exec(str)) !== null) {
      if (match.index > lastIdx) {
        node.appendChild(document.createTextNode(str.slice(lastIdx, match.index)));
      }
      var label = match[1];
      var href = safeHref(match[2]);
      if (href) {
        var a = document.createElement("a");
        a.className = "inline-card-link";
        a.href = href;
        a.textContent = label;
        if (/^https?:/i.test(href)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        node.appendChild(a);
      } else {
        node.appendChild(document.createTextNode(match[0]));
      }
      lastIdx = INLINE_LINK_RE.lastIndex;
    }
    if (lastIdx < str.length) {
      node.appendChild(document.createTextNode(str.slice(lastIdx)));
    }
  }

  function getInitials(name) {
    var parts = stripInlineLinks(name).replace(/\(.*?\)/g, "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "N";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function detectSocialPlatform(url, label) {
    var hay = (String(url || "") + " " + String(label || "")).toLowerCase();
    if (hay.indexOf("linkedin") !== -1) return "linkedin";
    if (hay.indexOf("instagram") !== -1) return "instagram";
    if (hay.indexOf("facebook") !== -1 || hay.indexOf("fb.com") !== -1) return "facebook";
    if (hay.indexOf("youtube") !== -1 || hay.indexOf("youtu.be") !== -1) return "youtube";
    if (hay.indexOf("vimeo") !== -1) return "vimeo";
    if (hay.indexOf("imdb") !== -1) return "imdb";
    if (hay.indexOf("t.me") !== -1 || hay.indexOf("telegram") !== -1) return "telegram";
    if (hay.indexOf("twitter.com") !== -1 || hay.indexOf("x.com") !== -1) return "x";
    if (String(url || "").trim().toLowerCase().indexOf("mailto:") === 0) return "mail";
    return "website";
  }

  var SOCIAL_ICONS = {
    linkedin: [["path", { fill: "currentColor", d: "M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" }]],
    instagram: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "5", fill: "none", stroke: "currentColor", "stroke-width": "1.8" }],
      ["circle", { cx: "12", cy: "12", r: "4", fill: "none", stroke: "currentColor", "stroke-width": "1.8" }],
      ["circle", { cx: "17.3", cy: "6.7", r: "1.1", fill: "currentColor" }]
    ],
    facebook: [["path", { fill: "currentColor", d: "M13.8 20.5V12.8H16.4L16.8 9.8H13.8V7.9C13.8 7.03 14.05 6.44 15.3 6.44H16.9V3.76C16.62 3.72 15.68 3.64 14.58 3.64C12.28 3.64 10.7 5.04 10.7 7.62V9.8H8.1V12.8H10.7V20.5H13.8Z" }]],
    youtube: [["path", { fill: "currentColor", "fill-rule": "evenodd", "clip-rule": "evenodd", d: "M21.2 7.2C20.98 6.37 20.33 5.72 19.5 5.5C18 5.1 12 5.1 12 5.1C12 5.1 6 5.1 4.5 5.5C3.67 5.72 3.02 6.37 2.8 7.2C2.4 8.7 2.4 12 2.4 12C2.4 12 2.4 15.3 2.8 16.8C3.02 17.63 3.67 18.28 4.5 18.5C6 18.9 12 18.9 12 18.9C12 18.9 18 18.9 19.5 18.5C20.33 18.28 20.98 17.63 21.2 16.8C21.6 15.3 21.6 12 21.6 12C21.6 12 21.6 8.7 21.2 7.2ZM10.1 14.9V9.1L15.2 12L10.1 14.9Z" }]],
    vimeo: [["path", { fill: "currentColor", d: "M21.4 8.2C21.3 10.2 19.9 13 17.2 16.5C14.4 20.1 12.1 21.9 10.2 21.9C9 21.9 8 20.8 7.2 18.6C6.7 16.7 6.1 14.8 5.6 12.9C5 10.7 4.4 9.6 3.7 9.6C3.5 9.6 3 9.9 2.3 10.4L1.5 9.3C2.3 8.6 3.1 7.9 3.9 7.2C5 6.3 5.8 5.8 6.4 5.7C7.7 5.6 8.5 6.5 8.8 8.3C9.1 10.3 9.4 11.5 9.5 12C9.9 13.8 10.3 14.7 10.8 14.7C11.2 14.7 11.8 14.1 12.6 12.8C13.4 11.5 13.8 10.5 13.9 9.9C14 8.8 13.6 8.3 12.6 8.3C12.1 8.3 11.7 8.4 11.2 8.6C12.1 5.6 13.8 4.1 16.4 4.2C18.3 4.3 19.3 5.5 19.4 8.2H21.4Z" }]],
    telegram: [["path", { fill: "currentColor", d: "M20.6 4.6L3.4 11.2C2.2 11.7 2.2 12.4 3.2 12.7L7.6 14.1L17.8 7.7C18.3 7.4 18.7 7.6 18.3 7.9L10.1 15.3L9.8 19.7C10.3 19.7 10.5 19.5 10.7 19.2L12.9 17.1L17.4 20.4C18.2 20.9 18.8 20.6 19 19.6L21.9 5.9C22.2 4.7 21.5 4.2 20.6 4.6Z" }]],
    x: [["path", { fill: "currentColor", d: "M17.8 3.5H20.6L14.5 10.5L21.7 20.5H16.1L11.7 14.7L6.7 20.5H3.9L10.4 13L3.5 3.5H9.2L13.2 8.8L17.8 3.5ZM16.8 18.8H18.3L8.4 5.1H6.8L16.8 18.8Z" }]],
    imdb: [["path", { fill: "currentColor", d: "M3 6.5C3 5.67 3.67 5 4.5 5H19.5C20.33 5 21 5.67 21 6.5V17.5C21 18.33 20.33 19 19.5 19H4.5C3.67 19 3 18.33 3 17.5V6.5ZM5.5 8.5V15.5H7V8.5H5.5ZM8.5 8.5V15.5H9.8V10.7L10.7 15.5H11.7L12.6 10.7V15.5H13.9V8.5H11.9L11.2 12.3L10.5 8.5H8.5ZM15.2 8.5V15.5H17.3C18.2 15.5 18.7 14.9 18.7 13.9V10.1C18.7 9.1 18.2 8.5 17.3 8.5H15.2ZM16.6 9.8H17.1C17.3 9.8 17.4 10 17.4 10.3V13.7C17.4 14 17.3 14.2 17.1 14.2H16.6V9.8Z" }]],
    mail: [
      ["rect", { x: "3", y: "5", width: "18", height: "14", rx: "2.5", fill: "none", stroke: "currentColor", "stroke-width": "1.8" }],
      ["path", { d: "M4 7L12 13L20 7", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" }]
    ],
    website: [
      ["circle", { cx: "12", cy: "12", r: "9", fill: "none", stroke: "currentColor", "stroke-width": "1.75" }],
      ["ellipse", { cx: "12", cy: "12", rx: "4", ry: "9", fill: "none", stroke: "currentColor", "stroke-width": "1.6" }],
      ["line", { x1: "3.3", y1: "12", x2: "20.7", y2: "12", stroke: "currentColor", "stroke-width": "1.6" }]
    ]
  };

  function createSocialIconSvg(url, label) {
    var platform = detectSocialPlatform(url, label);
    var ns = "http://www.w3.org/2000/svg";

    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    var shapes = SOCIAL_ICONS[platform] || SOCIAL_ICONS.website;
    shapes.forEach(function (spec) {
      var node = document.createElementNS(ns, spec[0]);
      var attrs = spec[1];
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k]);
      });
      svg.appendChild(node);
    });

    return svg;
  }

  function showToast(msg) {
    var toast = byId("site-toast");
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function copyEmailToClipboard(e) {
    var email = isValidEmail((appData.contacts && appData.contacts.email) || "")
      ? String(appData.contacts.email).trim()
      : "";
    if (!email) {
      if (e) e.preventDefault();
      return;
    }
    var labels = (appData.ui && appData.ui.labels) || FALLBACK_CONTENT.ui.labels;
    var msg = t(labels.copied, currentLang) + " (" + email + ")";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        showToast(msg);
      }).catch(function () {
        showToast(email);
      });
    } else {
      showToast(email);
    }
  }

  function switchView(viewId, animate) {
    if (VIEW_ORDER.indexOf(viewId) === -1) viewId = "overview";
    if (animate && currentView === viewId) return;
    currentView = viewId;

    var viewport = cachedViewport || document.querySelector(".stage-viewport");
    if (viewport) viewport.scrollTop = 0;

    var panels = cachedPanels || document.querySelectorAll(".stage-panel");
    panels.forEach(function (panel) {
      var active = panel.id === "view-" + viewId;
      panel.classList.remove("is-entering");
      if (active) {
        if (animate) {
          panel.classList.add("is-entering");
        }
        panel.hidden = false;
        panel.classList.add("is-active");
      } else {
        panel.hidden = true;
        panel.classList.remove("is-active");
      }
    });

    var tabs = cachedNavTabs || document.querySelectorAll("[data-view-target].nav-tab");
    tabs.forEach(function (btn) {
      var active = btn.getAttribute("data-view-target") === viewId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });

    if (viewId !== "showings") {
      var showingsRoot = byId("showings-list");
      if (showingsRoot) {
        showingsRoot.querySelectorAll("video").forEach(function (v) {
          if (!v.paused) v.pause();
        });
      }
    }

    if (window.NebulaBackground && typeof window.NebulaBackground.setViewPhase === "function") {
      window.NebulaBackground.setViewPhase(VIEW_ORDER.indexOf(viewId));
    }

    syncHeroLogoLoop();
  }

  function applySeo(lang) {
    var seo = appData.settings && appData.settings.seo ? appData.settings.seo[lang] : null;
    if (seo) {
      var meta = cachedMeta || {
        ogTitle: document.querySelector('meta[property="og:title"]'),
        twTitle: document.querySelector('meta[name="twitter:title"]'),
        desc: document.querySelector('meta[name="description"]'),
        ogDesc: document.querySelector('meta[property="og:description"]'),
        twDesc: document.querySelector('meta[name="twitter:description"]')
      };
      if (seo.title) {
        document.title = seo.title;
        if (meta.ogTitle) meta.ogTitle.setAttribute("content", seo.title);
        if (meta.twTitle) meta.twTitle.setAttribute("content", seo.title);
      }
      if (seo.description) {
        if (meta.desc) meta.desc.setAttribute("content", seo.description);
        if (meta.ogDesc) meta.ogDesc.setAttribute("content", seo.description);
        if (meta.twDesc) meta.twDesc.setAttribute("content", seo.description);
      }
    }
    document.documentElement.lang = lang;
  }

  function renderNavAndFooter(lang) {
    var ui = appData.ui || FALLBACK_CONTENT.ui;

    var i18nNodes = cachedI18nNodes || document.querySelectorAll("[data-i18n]");
    i18nNodes.forEach(function (node) {
      var path = node.getAttribute("data-i18n").split(".");
      var cur = ui;
      for (var i = 0; i < path.length; i++) {
        cur = cur && cur[path[i]];
      }
      var text = t(cur, lang);
      if (text) node.textContent = text;
    });

    var labels = ui.labels || {};
    var footerNote = byId("footer-note");
    var noteText = labels.footerNote ? String(t(labels.footerNote, lang) || "").trim() : "";
    if (footerNote) {
      footerNote.textContent = noteText;
      footerNote.hidden = !noteText;
    }

    var rawEmail = String((appData.contacts && appData.contacts.email) || "").trim();
    var validEmail = isValidEmail(rawEmail) ? rawEmail : "";
    var footerEmail = byId("footer-email-link");
    if (footerEmail) {
      footerEmail.textContent = validEmail;
      footerEmail.href = validEmail ? "mailto:" + validEmail : "#";
      footerEmail.hidden = !validEmail;
    }

    var footerSep = document.querySelector(".footer-sep");
    if (footerSep) {
      footerSep.hidden = !(validEmail && noteText);
    }

    var footerLeft = document.querySelector(".footer-left");
    if (footerLeft) {
      footerLeft.hidden = !validEmail && !noteText;
    }
  }

  var SVG_NS = "http://www.w3.org/2000/svg";
  var HERO_LOGO_CFG = shared.HERO_LOGO_CFG;

  var heroLogoState = {
    renderedKey: "",
    nodes: [],
    srSpan: null,
    rafId: null,
    idleTimer: null,
    pulseStartMs: 0,
    pulseDurationMs: 0,
    pulseIsDouble: false,
    pulsePeakScale: 1,
    hasPulsedOnce: false,
    lastAmp: -1,
    reducedMotionQuery: window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null,
    reducedMotion: false
  };
  if (heroLogoState.reducedMotionQuery) {
    heroLogoState.reducedMotion = heroLogoState.reducedMotionQuery.matches;
  }

  function applyHeroLogoAmp(amp) {
    if (Math.abs(amp - heroLogoState.lastAmp) < 0.0005) return;
    heroLogoState.lastAmp = amp;
    var nodes = heroLogoState.nodes;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.xform.setTranslate(amp * n.kx, amp * n.ky);
    }
  }

  function heroPulseBell(p, start, end) {
    if (p <= start || p >= end) return 0;
    return Math.pow(Math.sin(((p - start) / (end - start)) * Math.PI), 2.2);
  }

  function canAnimateHeroLogo() {
    return (
      !heroLogoState.reducedMotion &&
      !document.hidden &&
      currentView === "overview" &&
      heroLogoState.nodes.length > 0
    );
  }

  function stopHeroLogoLoop() {
    if (heroLogoState.idleTimer !== null) {
      clearTimeout(heroLogoState.idleTimer);
      heroLogoState.idleTimer = null;
    }
    if (heroLogoState.rafId !== null) {
      cancelAnimationFrame(heroLogoState.rafId);
      heroLogoState.rafId = null;
    }
    heroLogoState.pulseStartMs = 0;
    heroLogoState.pulseDurationMs = 0;
  }

  function scheduleNextHeroPulse() {
    if (heroLogoState.idleTimer !== null || heroLogoState.rafId !== null || !canAnimateHeroLogo()) {
      return;
    }
    var delay = heroLogoState.hasPulsedOnce
      ? (5000 + Math.random() * 11000)
      : (3500 + Math.random() * 5500);
    heroLogoState.idleTimer = setTimeout(function () {
      heroLogoState.idleTimer = null;
      if (!canAnimateHeroLogo()) return;
      heroLogoState.hasPulsedOnce = true;
      heroLogoState.pulseIsDouble = Math.random() < 0.38;
      heroLogoState.pulseDurationMs = heroLogoState.pulseIsDouble
        ? (3100 + Math.random() * 8900)
        : (2200 + Math.random() * 7300);
      heroLogoState.pulsePeakScale = 0.76 + Math.random() * 0.24;
      heroLogoState.pulseStartMs = 0;
      heroLogoState.rafId = requestAnimationFrame(tickHeroLogo);
    }, Math.round(delay));
  }

  function tickHeroLogo(now) {
    heroLogoState.rafId = null;
    if (!canAnimateHeroLogo()) {
      heroLogoState.pulseStartMs = 0;
      applyHeroLogoAmp(HERO_LOGO_CFG.BASE_AMP);
      return;
    }

    if (!heroLogoState.pulseStartMs) {
      heroLogoState.pulseStartMs = now;
    }
    var u = (now - heroLogoState.pulseStartMs) / heroLogoState.pulseDurationMs;
    if (u >= 1) {
      heroLogoState.pulseStartMs = 0;
      heroLogoState.pulseDurationMs = 0;
      applyHeroLogoAmp(HERO_LOGO_CFG.BASE_AMP);
      scheduleNextHeroPulse();
      return;
    }

    var breath = heroLogoState.pulseIsDouble
      ? (0.55 * heroPulseBell(u, 0, 0.525) + heroPulseBell(u, 0.4375, 1)) * heroLogoState.pulsePeakScale
      : heroPulseBell(u, 0, 1) * heroLogoState.pulsePeakScale;
    var amp = HERO_LOGO_CFG.BASE_AMP + (HERO_LOGO_CFG.PEAK_AMP - HERO_LOGO_CFG.BASE_AMP) * breath;
    applyHeroLogoAmp(amp);

    heroLogoState.rafId = requestAnimationFrame(tickHeroLogo);
  }

  function syncHeroLogoLoop() {
    if (!canAnimateHeroLogo()) {
      stopHeroLogoLoop();
      if (heroLogoState.nodes.length) {
        applyHeroLogoAmp(HERO_LOGO_CFG.BASE_AMP);
      }
      return;
    }
    if (heroLogoState.rafId === null && heroLogoState.idleTimer === null) {
      scheduleNextHeroPulse();
    }
  }

  function buildHeroVectorSvg(titleText) {
    var preset = shared.getHeroVectorPreset(titleText);
    var maxDist = preset ? preset.maxDist : 415;
    var viewBox = preset ? preset.viewBox : "40 46 920 148";

    var W = HERO_LOGO_CFG.W;
    var H = HERO_LOGO_CFG.H;
    var CX = HERO_LOGO_CFG.CX;
    var COLS = HERO_LOGO_CFG.COLS;
    var STATES = HERO_LOGO_CFG.STATES;
    var DEAD_ZONE = HERO_LOGO_CFG.DEAD_ZONE;
    var POWER = HERO_LOGO_CFG.POWER;
    var SEED = HERO_LOGO_CFG.SEED;
    var midIndex = Math.floor(STATES / 2);
    var baseSideOpacity = 1 / Math.pow(STATES, 0.72);
    var colW = W / COLS;

    var svg = document.createElementNS(SVG_NS, "svg");
    svg.id = "nebula-superpos-logo";
    svg.setAttribute("class", "nebula-superpos-logo");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-hidden", "true");

    var defs = document.createElementNS(SVG_NS, "defs");
    if (preset) {
      var pathEl = document.createElementNS(SVG_NS, "path");
      pathEl.id = "nb-superpos-path";
      pathEl.setAttribute("d", preset.d);
      defs.appendChild(pathEl);
    } else {
      var customText = document.createElementNS(SVG_NS, "text");
      customText.id = "nb-superpos-path";
      customText.setAttribute("x", String(CX));
      customText.setAttribute("y", "168");
      customText.setAttribute("text-anchor", "middle");
      customText.setAttribute("fill", "currentColor");
      customText.setAttribute("font-family", "Jost, system-ui, sans-serif");
      customText.setAttribute("font-weight", "600");
      customText.setAttribute("font-size", String(titleText.length > 8 ? 98 : 136));
      customText.setAttribute("letter-spacing", String(titleText.length > 8 ? 10 : 20));
      customText.textContent = titleText;
      defs.appendChild(customText);
    }

    var colsGroup = document.createElementNS(SVG_NS, "g");
    colsGroup.setAttribute("class", "nebula-superpos-cols");
    var activeNodes = [];
    var centerMinX = null;
    var centerMaxX = null;

    for (var c = 0; c < COLS; c++) {
      var x0 = c * colW;
      var xc = x0 + colW / 2;
      var dist = Math.abs(xc - CX);
      var tVal = dist <= DEAD_ZONE ? 0 : Math.min(1, (dist - DEAD_ZONE) / (maxDist - DEAD_ZONE));
      var w = Math.pow(tVal, POWER);
      var dir = xc >= CX ? 1 : -1;

      if (w === 0) {
        if (centerMinX === null) centerMinX = x0;
        centerMaxX = x0 + colW;
        continue;
      }

      var clipId = "nb-sp-col-" + c;
      var clipPath = document.createElementNS(SVG_NS, "clipPath");
      clipPath.id = clipId;
      var clipRect = document.createElementNS(SVG_NS, "rect");
      clipRect.setAttribute("x", x0.toFixed(4));
      clipRect.setAttribute("y", "-40");
      clipRect.setAttribute("width", colW.toFixed(4));
      clipRect.setAttribute("height", String(H + 80));
      clipPath.appendChild(clipRect);
      defs.appendChild(clipPath);

      var group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("class", "nebula-superpos-col");
      group.setAttribute("clip-path", "url(#" + clipId + ")");

      for (var s = 0; s < STATES; s++) {
        var norm = (s / (STATES - 1)) - 0.5;
        var kx = (norm * 1.8 + dir * Math.abs(norm) * 0.6) * w;
        var ky = Math.sin(norm * Math.PI * 2 + SEED) * 0.22 * w;
        var op = (s === midIndex)
          ? (1 - w * 0.65)
          : (baseSideOpacity * Math.min(1, w * 1.4));

        var useEl = document.createElementNS(SVG_NS, "use");
        useEl.setAttribute("href", "#nb-superpos-path");
        useEl.setAttribute("fill", "currentColor");
        useEl.setAttribute("fill-opacity", op.toFixed(3));

        var xform = svg.createSVGTransform();
        xform.setTranslate(HERO_LOGO_CFG.BASE_AMP * kx, HERO_LOGO_CFG.BASE_AMP * ky);
        useEl.transform.baseVal.initialize(xform);

        group.appendChild(useEl);
        activeNodes.push({ xform: xform, kx: kx, ky: ky });
      }

      colsGroup.appendChild(group);
    }

    if (centerMinX !== null) {
      var centerClipId = "nb-sp-col-center";
      var centerClip = document.createElementNS(SVG_NS, "clipPath");
      centerClip.id = centerClipId;
      var centerRect = document.createElementNS(SVG_NS, "rect");
      centerRect.setAttribute("x", centerMinX.toFixed(4));
      centerRect.setAttribute("y", "-40");
      centerRect.setAttribute("width", (centerMaxX - centerMinX).toFixed(4));
      centerRect.setAttribute("height", String(H + 80));
      centerClip.appendChild(centerRect);
      defs.appendChild(centerClip);

      var centerGroup = document.createElementNS(SVG_NS, "g");
      centerGroup.setAttribute("class", "nebula-superpos-col");
      centerGroup.setAttribute("clip-path", "url(#" + centerClipId + ")");

      var coreUse = document.createElementNS(SVG_NS, "use");
      coreUse.setAttribute("href", "#nb-superpos-path");
      coreUse.setAttribute("fill", "currentColor");
      coreUse.setAttribute("fill-opacity", "1");
      centerGroup.appendChild(coreUse);

      colsGroup.appendChild(centerGroup);
    }

    svg.appendChild(defs);
    svg.appendChild(colsGroup);
    return { svg: svg, nodes: activeNodes, isRuWide: !!(preset && preset.ruWide) || (!preset && titleText.length > 8) };
  }

  function normalizeHeroHex(val, fallback) {
    var s = typeof val === "string" ? val.trim() : "";
    return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(s) ? s : fallback;
  }

  function renderHero(lang) {
    var hero = appData.hero || FALLBACK_CONTENT.hero;
    var titleText = String(t(hero.title, lang) || "NEBULA").trim() || "NEBULA";
    var colorMode = hero.colorMode;
    var titleEl = byId("hero-title");
    if (titleEl) {
      titleEl.setAttribute("aria-label", titleText);
      if (colorMode === "white") {
        titleEl.classList.add("hero-title--solid");
        titleEl.style.color = "#ffffff";
      } else if (colorMode === "black") {
        titleEl.classList.add("hero-title--solid");
        titleEl.style.color = "#000000";
      } else if (colorMode === "custom") {
        titleEl.classList.add("hero-title--solid");
        titleEl.style.color = normalizeHeroHex(hero.solidColor, "#ffffff");
      } else {
        titleEl.classList.remove("hero-title--solid");
        titleEl.style.removeProperty("color");
      }
      var key = titleText.toUpperCase();
      if (heroLogoState.renderedKey !== key) {
        stopHeroLogoLoop();
        var built = buildHeroVectorSvg(titleText);
        var srSpan = document.createElement("span");
        srSpan.className = "sr-only";
        srSpan.textContent = titleText;
        titleEl.classList.add("hero-title--vector");
        titleEl.classList.toggle("hero-title--ru-wide", built.isRuWide);
        titleEl.replaceChildren(srSpan, built.svg);
        heroLogoState.renderedKey = key;
        heroLogoState.nodes = built.nodes;
        heroLogoState.srSpan = srSpan;
        heroLogoState.lastAmp = HERO_LOGO_CFG.BASE_AMP;
      } else if (heroLogoState.srSpan) {
        heroLogoState.srSpan.textContent = titleText;
      }
      syncHeroLogoLoop();
    }
    byId("hero-subtitle").textContent = t(hero.subtitle, lang);
  }

  function renderAbout(lang) {
    var about = appData.about || FALLBACK_CONTENT.about;
    var grid = byId("about-grid");
    var frag = document.createDocumentFragment();
    var cards = Array.isArray(about.cards) ? about.cards : [];
    cards.forEach(function (card) {
      var article = document.createElement("article");
      article.className = "about-card glass-surface";

      var kicker = document.createElement("p");
      kicker.className = "card-kicker";
      setRichText(kicker, t(card.kicker, lang));

      var h3 = document.createElement("h3");
      h3.className = "about-card-title";
      setRichText(h3, t(card.title, lang));

      var p = document.createElement("p");
      p.className = "about-card-text";
      setRichText(p, t(card.text, lang));

      article.append(kicker, h3, p);
      frag.appendChild(article);
    });
    grid.replaceChildren(frag);
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function renderCreatorPhotoEchoes(img, outCanvas, inCanvas) {
    var natW = img.naturalWidth;
    var natH = img.naturalHeight;
    if (!natW || !natH) return;

    var size = 84;
    var radius = 12;
    var dpr = Math.min(3, window.devicePixelRatio || 1);

    // Match CSS object-fit: cover crop inside square portrait frame
    var sw = natW;
    var sh = natH;
    var sx = 0;
    var sy = 0;
    if (natW > natH) {
      sw = natH;
      sx = (natW - natH) / 2;
    } else if (natH > natW) {
      sh = natW;
      sy = (natH - natW) / 2;
    }

    // 1. Outward 8 phase echoes (behind core portrait)
    var outPad = size * 0.14;
    var outSize = size * 1.28;
    outCanvas.width = Math.round(outSize * dpr);
    outCanvas.height = Math.round(outSize * dpr);
    var outCtx = outCanvas.getContext("2d");
    if (outCtx) {
      outCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      outCtx.clearRect(0, 0, outSize, outSize);
      outCtx.imageSmoothingEnabled = true;
      outCtx.imageSmoothingQuality = "high";

      var outSpecs = [
        [-0.11, -0.018, 0.22],
        [-0.055, 0.014, 0.46],
        [0.11, 0.018, 0.22],
        [0.055, -0.014, 0.46],
        [0.018, -0.11, 0.22],
        [-0.014, -0.055, 0.46],
        [-0.018, 0.11, 0.22],
        [0.014, 0.055, 0.46]
      ];
      outSpecs.forEach(function (spec) {
        var dx = outPad + spec[0] * size;
        var dy = outPad + spec[1] * size;
        outCtx.save();
        outCtx.globalAlpha = spec[2];
        traceRoundedRect(outCtx, dx, dy, size, size, radius);
        outCtx.clip();
        outCtx.drawImage(img, sx, sy, sw, sh, dx, dy, size, size);
        outCtx.restore();
      });
    }

    // 2. Inward 8 feathered phase echoes (softly entering portrait edges)
    var pxSize = Math.round(size * dpr);
    inCanvas.width = pxSize;
    inCanvas.height = pxSize;
    var inCtx = inCanvas.getContext("2d");
    if (inCtx) {
      var scratch = document.createElement("canvas");
      scratch.width = pxSize;
      scratch.height = pxSize;
      var sCtx = scratch.getContext("2d");
      if (!sCtx) return;

      inCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      inCtx.clearRect(0, 0, size, size);
      inCtx.save();
      traceRoundedRect(inCtx, 0, 0, size, size, radius);
      inCtx.clip();

      var inSpecs = [
        { dir: "r", tx: 0.038, ty: -0.008, alpha: 0.44, stops: [[0, 0], [0.035, 0.95], [0.12, 0.48], [0.22, 0]] },
        { dir: "r", tx: 0.068, ty: 0.012, alpha: 0.22, stops: [[0, 0], [0.035, 0.95], [0.14, 0.45], [0.27, 0]] },
        { dir: "l", tx: -0.038, ty: 0.008, alpha: 0.44, stops: [[0, 0], [0.035, 0.95], [0.12, 0.48], [0.22, 0]] },
        { dir: "l", tx: -0.068, ty: -0.012, alpha: 0.22, stops: [[0, 0], [0.035, 0.95], [0.14, 0.45], [0.27, 0]] },
        { dir: "b", tx: 0.008, ty: 0.038, alpha: 0.44, stops: [[0, 0], [0.035, 0.95], [0.12, 0.48], [0.22, 0]] },
        { dir: "b", tx: -0.012, ty: 0.068, alpha: 0.22, stops: [[0, 0], [0.035, 0.95], [0.14, 0.45], [0.27, 0]] },
        { dir: "t", tx: -0.008, ty: -0.038, alpha: 0.44, stops: [[0, 0], [0.035, 0.95], [0.12, 0.48], [0.22, 0]] },
        { dir: "t", tx: 0.012, ty: -0.068, alpha: 0.22, stops: [[0, 0], [0.035, 0.95], [0.14, 0.45], [0.27, 0]] }
      ];

      inSpecs.forEach(function (spec) {
        var dx = spec.tx * size;
        var dy = spec.ty * size;
        sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sCtx.globalCompositeOperation = "source-over";
        sCtx.clearRect(0, 0, size, size);
        sCtx.imageSmoothingEnabled = true;
        sCtx.imageSmoothingQuality = "high";

        sCtx.save();
        traceRoundedRect(sCtx, dx, dy, size, size, radius);
        sCtx.clip();
        sCtx.drawImage(img, sx, sy, sw, sh, dx, dy, size, size);
        sCtx.restore();

        var grad;
        if (spec.dir === "r") grad = sCtx.createLinearGradient(dx, 0, dx + size, 0);
        else if (spec.dir === "l") grad = sCtx.createLinearGradient(dx + size, 0, dx, 0);
        else if (spec.dir === "b") grad = sCtx.createLinearGradient(0, dy, 0, dy + size);
        else grad = sCtx.createLinearGradient(0, dy + size, 0, dy);
        spec.stops.forEach(function (st) {
          grad.addColorStop(st[0], "rgba(0,0,0," + st[1] + ")");
        });

        sCtx.globalCompositeOperation = "destination-in";
        sCtx.fillStyle = grad;
        sCtx.fillRect(0, 0, size, size);

        inCtx.save();
        inCtx.globalAlpha = spec.alpha;
        inCtx.drawImage(scratch, 0, 0, size, size);
        inCtx.restore();
      });

      inCtx.restore();
    }
  }

  function renderCreators(lang) {
    var creators = appData.creators || FALLBACK_CONTENT.creators;
    var list = byId("creators-list");
    var frag = document.createDocumentFragment();
    var items = (Array.isArray(creators.items) ? creators.items : []).filter(function (c) {
      return c && c.visible !== false;
    });
    list.classList.toggle("is-single", items.length === 1);

    items.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "creator-card glass-surface";

      var top = document.createElement("div");
      top.className = "creator-top";

      var media = document.createElement("div");
      media.className = "creator-media";
      var nameRaw = t(item.name, lang);
      var namePlain = stripInlineLinks(nameRaw);
      var photoUrl = safeMediaSrc(item.photo);

      function renderMonogram() {
        media.classList.remove("has-photo");
        media.replaceChildren();
        var mono = document.createElement("span");
        mono.className = "creator-monogram";
        mono.textContent = getInitials(namePlain);
        media.appendChild(mono);
      }

      if (photoUrl) {
        media.classList.add("has-photo");
        var outCanvas = document.createElement("canvas");
        outCanvas.className = "creator-photo-echo-canvas creator-photo-echo-canvas--out";
        outCanvas.setAttribute("aria-hidden", "true");

        var inCanvas = document.createElement("canvas");
        inCanvas.className = "creator-photo-echo-canvas creator-photo-echo-canvas--in";
        inCanvas.setAttribute("aria-hidden", "true");

        var img = document.createElement("img");
        img.className = "creator-photo-core";
        img.src = photoUrl;
        img.alt = namePlain;
        img.width = 84;
        img.height = 84;
        img.loading = "eager";
        img.decoding = "async";
        img.setAttribute("referrerpolicy", "no-referrer");

        var echoesPainted = false;
        function paintEchoes() {
          if (echoesPainted) return;
          echoesPainted = true;
          renderCreatorPhotoEchoes(img, outCanvas, inCanvas);
        }

        img.addEventListener("load", paintEchoes, { once: true });
        img.addEventListener("error", renderMonogram, { once: true });
        media.append(outCanvas, img, inCanvas);
        if (img.complete && img.naturalWidth > 0) {
          paintEchoes();
        }
      } else {
        renderMonogram();
      }

      var head = document.createElement("div");
      head.className = "creator-head";

      var role = document.createElement("p");
      role.className = "creator-role";
      setRichText(role, t(item.role, lang));

      var h3 = document.createElement("h3");
      h3.className = "creator-name";
      setRichText(h3, nameRaw);

      head.append(role, h3);
      top.append(media, head);

      var bio = document.createElement("p");
      bio.className = "creator-bio";
      setRichText(bio, t(item.bio, lang));

      card.append(top, bio);

      var rawLinks = Array.isArray(item.links)
        ? item.links
        : (item.link ? [{ label: "LinkedIn", url: item.link }] : []);
      var validLinks = rawLinks.filter(function (entry) {
        return entry && safeHref(entry.url);
      });

      if (validLinks.length) {
        var foot = document.createElement("div");
        foot.className = "creator-foot";
        validLinks.forEach(function (entry) {
          var href = safeHref(entry.url);
          var labelText = t(entry.label, lang) || "Website";
          var link = document.createElement("a");
          link.className = "creator-social-link";
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.setAttribute("aria-label", labelText);
          link.setAttribute("data-tooltip", labelText);
          link.appendChild(createSocialIconSvg(href, labelText));
          foot.appendChild(link);
        });
        card.appendChild(foot);
      }

      frag.appendChild(card);
    });
    list.replaceChildren(frag);
  }

  function createShowingChevronSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M3.5 6L8 10.5L12.5 6");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.6");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function renderShowings(lang) {
    var showings = appData.showings || FALLBACK_CONTENT.showings;
    var labels = (appData.ui && appData.ui.labels) || FALLBACK_CONTENT.ui.labels;
    var list = byId("showings-list");
    var frag = document.createDocumentFragment();
    var items = (Array.isArray(showings.items) ? showings.items : []).filter(function (s) {
      return s && s.visible !== false;
    });
    list.classList.toggle("is-single", items.length === 1);

    if (!items.length) {
      var empty = document.createElement("div");
      empty.className = "empty-state glass-surface";
      empty.textContent = t(labels.emptyShowings, lang);
      list.replaceChildren(empty);
      return;
    }

    var itemKeys = items.map(function (item, idx) {
      return item.id ? String(item.id) : ("idx-" + idx);
    });
    if (activeShowingKey === null || (activeShowingKey !== "__none__" && itemKeys.indexOf(activeShowingKey) === -1)) {
      activeShowingKey = itemKeys[0];
    }

    var records = [];

    function ensureShowingMedia(rec, expand) {
      if (!rec.hasMedia || !rec.mediaStack) return;

      function pruneEmptyStack() {
        if (!rec.mediaStack.children.length && rec.mediaStack.parentNode) {
          rec.mediaStack.remove();
        }
      }

      if (!expand) {
        if (rec.iframeEl && rec.iframeEl.parentNode) {
          rec.iframeEl.parentNode.remove();
          rec.iframeEl = null;
          rec.videoWrap = null;
          pruneEmptyStack();
        }
        if (rec.videoEl && !rec.videoEl.paused) {
          rec.videoEl.pause();
        }
        return;
      }

      if (!rec.bodyEl.contains(rec.mediaStack)) {
        rec.bodyEl.appendChild(rec.mediaStack);
      }

      if (rec.videoSpec && !rec.videoWrap) {
        var videoWrap = document.createElement("div");
        videoWrap.className = "showing-media showing-media--video";
        if (rec.videoSpec.type === "iframe") {
          var iframe = document.createElement("iframe");
          iframe.src = rec.videoSpec.src;
          iframe.title = rec.titlePlain || "Video";
          iframe.loading = "lazy";
          iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
          iframe.allowFullscreen = true;
          iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
          videoWrap.appendChild(iframe);
          rec.iframeEl = iframe;
        } else if (!rec.videoFailed) {
          var videoEl = document.createElement("video");
          videoEl.src = rec.videoSpec.src;
          videoEl.controls = true;
          videoEl.playsInline = true;
          videoEl.preload = "metadata";
          videoEl.addEventListener("error", function () {
            rec.videoFailed = true;
            videoWrap.remove();
            rec.videoWrap = null;
            rec.videoEl = null;
            pruneEmptyStack();
          }, { once: true });
          videoWrap.appendChild(videoEl);
          rec.videoEl = videoEl;
        }
        rec.videoWrap = videoWrap;
        if (rec.photoWrap && rec.photoWrap.parentNode === rec.mediaStack) {
          rec.mediaStack.insertBefore(videoWrap, rec.photoWrap);
        } else {
          rec.mediaStack.appendChild(videoWrap);
        }
      }

      if (rec.photoSrc && !rec.photoWrap && !rec.photoFailed) {
        var photoWrap = document.createElement("div");
        photoWrap.className = "showing-media showing-media--photo" + (rec.photoHref ? " is-linked" : "");
        var imgEl = document.createElement("img");
        imgEl.src = rec.photoSrc;
        imgEl.alt = rec.titlePlain || "News photo";
        imgEl.loading = "eager";
        imgEl.decoding = "async";
        imgEl.setAttribute("referrerpolicy", "no-referrer");
        imgEl.addEventListener("error", function () {
          rec.photoFailed = true;
          photoWrap.remove();
          rec.photoWrap = null;
          pruneEmptyStack();
        }, { once: true });

        if (rec.photoHref) {
          var photoAnchor = document.createElement("a");
          photoAnchor.className = "showing-photo-link";
          photoAnchor.href = rec.photoHref;
          photoAnchor.setAttribute("aria-label", imgEl.alt);
          if (/^https?:/i.test(rec.photoHref)) {
            photoAnchor.target = "_blank";
            photoAnchor.rel = "noopener noreferrer";
          }
          photoAnchor.appendChild(imgEl);
          photoWrap.appendChild(photoAnchor);
        } else {
          photoWrap.appendChild(imgEl);
        }
        rec.photoWrap = photoWrap;
        rec.mediaStack.appendChild(photoWrap);
      }
    }

    function setRecordExpanded(rec, expanded, scrollIntoViewIfNeeded) {
      if (!rec.hasBody) return;
      rec.card.classList.toggle("is-expanded", expanded);
      rec.trigger.setAttribute("aria-expanded", expanded ? "true" : "false");
      rec.collapse.setAttribute("aria-hidden", expanded ? "false" : "true");
      ensureShowingMedia(rec, expanded);

      if (expanded && scrollIntoViewIfNeeded) {
        var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var ensureVisible = function () {
          var viewport = cachedViewport || document.querySelector(".stage-viewport");
          if (!viewport) return;
          var vpRect = viewport.getBoundingClientRect();
          var cardRect = rec.card.getBoundingClientRect();
          if (cardRect.bottom > vpRect.bottom - 12 || cardRect.top < vpRect.top + 8) {
            rec.card.scrollIntoView({
              block: "nearest",
              behavior: reduceMotion ? "auto" : "smooth"
            });
          }
        };
        if (reduceMotion) {
          ensureVisible();
        } else {
          setTimeout(ensureVisible, 270);
        }
      }
    }

    items.forEach(function (item, idx) {
      var itemKey = itemKeys[idx];
      var isExpanded = activeShowingKey === itemKey;
      var titleRaw = t(item.title, lang);
      var titlePlain = stripInlineLinks(titleRaw);
      var dateText = stripInlineLinks(t(item.dateLabel, lang));
      var placeText = stripInlineLinks(t(item.city, lang));
      var descText = t(item.description, lang);
      var videoSpec = parseVideoSource(item.video);
      var photoSrc = safeMediaSrc(item.photo);
      var photoHref = safeHref(item.photoLink);
      var hasMedia = !!(videoSpec || photoSrc);
      var hasBody = !!(descText || hasMedia);

      var card = document.createElement("article");
      card.className = "showing-card glass-surface" + (isExpanded && hasBody ? " is-expanded" : "");

      var trigger = document.createElement(hasBody ? "button" : "div");
      trigger.className = "showing-trigger" + (hasBody ? "" : " showing-trigger--static");
      if (hasBody) {
        trigger.type = "button";
        trigger.setAttribute("aria-expanded", isExpanded ? "true" : "false");
        trigger.setAttribute("aria-controls", "showing-body-" + idx);
      }

      var meta = document.createElement("div");
      meta.className = "showing-meta";
      if (dateText) {
        var date = document.createElement("span");
        date.className = "showing-date";
        date.textContent = dateText;
        meta.appendChild(date);
      }
      if (dateText && placeText) {
        var sep = document.createElement("span");
        sep.className = "showing-meta-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        meta.appendChild(sep);
      }
      if (placeText) {
        var place = document.createElement("span");
        place.className = "showing-place";
        place.textContent = placeText;
        meta.appendChild(place);
      }

      var h3 = document.createElement("h3");
      h3.className = "showing-title";
      h3.textContent = titlePlain;

      trigger.append(meta, h3);

      var rec = {
        key: itemKey,
        card: card,
        trigger: trigger,
        collapse: null,
        bodyEl: null,
        mediaStack: null,
        hasBody: hasBody,
        hasMedia: hasMedia,
        videoSpec: videoSpec,
        photoSrc: photoSrc,
        photoHref: photoHref,
        titlePlain: titlePlain,
        videoWrap: null,
        iframeEl: null,
        videoEl: null,
        videoFailed: false,
        photoWrap: null,
        photoFailed: false
      };

      if (hasBody) {
        var chevron = document.createElement("span");
        chevron.className = "showing-chevron";
        chevron.setAttribute("aria-hidden", "true");
        chevron.appendChild(createShowingChevronSvg());
        trigger.appendChild(chevron);

        var collapse = document.createElement("div");
        collapse.className = "showing-collapse";
        collapse.id = "showing-body-" + idx;
        collapse.setAttribute("aria-hidden", isExpanded ? "false" : "true");

        var collapseInner = document.createElement("div");
        collapseInner.className = "showing-collapse-inner";

        var bodyEl = document.createElement("div");
        bodyEl.className = "showing-body";

        if (descText) {
          var desc = document.createElement("p");
          desc.className = "showing-desc";
          setRichText(desc, descText);
          bodyEl.appendChild(desc);
        }

        if (hasMedia) {
          var mediaStack = document.createElement("div");
          mediaStack.className = "showing-media-stack";
          rec.mediaStack = mediaStack;
        }

        collapseInner.appendChild(bodyEl);
        collapse.appendChild(collapseInner);
        rec.collapse = collapse;
        rec.bodyEl = bodyEl;

        card.append(trigger, collapse);
        ensureShowingMedia(rec, isExpanded);

        trigger.addEventListener("click", function () {
          var willExpand = !rec.card.classList.contains("is-expanded");
          activeShowingKey = willExpand ? rec.key : "__none__";
          records.forEach(function (other) {
            if (other !== rec) {
              setRecordExpanded(other, false, false);
            }
          });
          setRecordExpanded(rec, willExpand, true);
        });

        trigger.addEventListener("keydown", function (e) {
          var expandable = records.filter(function (r) { return r.hasBody; });
          var curIdx = expandable.indexOf(rec);
          if (curIdx === -1) return;
          var nextIdx = -1;
          if (e.key === "ArrowDown") nextIdx = (curIdx + 1) % expandable.length;
          else if (e.key === "ArrowUp") nextIdx = (curIdx - 1 + expandable.length) % expandable.length;
          else if (e.key === "Home") nextIdx = 0;
          else if (e.key === "End") nextIdx = expandable.length - 1;
          if (nextIdx !== -1) {
            e.preventDefault();
            expandable[nextIdx].trigger.focus();
          }
        });
      } else {
        card.appendChild(trigger);
      }

      records.push(rec);
      frag.appendChild(card);
    });
    list.replaceChildren(frag);
  }

  function snapshotSection(value, lang) {
    try {
      return lang + "|" + JSON.stringify(value || null);
    } catch (e) {
      return "";
    }
  }

  function hasActiveVideoIn(container) {
    if (!container) return false;
    var videos = container.querySelectorAll("video");
    for (var i = 0; i < videos.length; i++) {
      if (!videos[i].paused && !videos[i].ended) return true;
    }
    return false;
  }

  function renderAll(lang, isBackgroundRefresh) {
    currentLang = lang;
    applySeo(lang);

    var navFooterSnap = snapshotSection({ ui: appData.ui, contacts: appData.contacts }, lang);
    if (!isBackgroundRefresh || navFooterSnap !== lastSectionSnapshots.navFooter) {
      renderNavAndFooter(lang);
      lastSectionSnapshots.navFooter = navFooterSnap;
    }

    var heroSnap = snapshotSection(appData.hero, lang);
    if (!isBackgroundRefresh || heroSnap !== lastSectionSnapshots.hero) {
      renderHero(lang);
      lastSectionSnapshots.hero = heroSnap;
    }

    var aboutSnap = snapshotSection(appData.about, lang);
    if (!isBackgroundRefresh || aboutSnap !== lastSectionSnapshots.about) {
      renderAbout(lang);
      lastSectionSnapshots.about = aboutSnap;
    }

    var creatorsSnap = snapshotSection(appData.creators, lang);
    var creatorsEl = byId("creators-list");
    var creatorsFocused = creatorsEl && document.activeElement && creatorsEl.contains(document.activeElement);
    if (!isBackgroundRefresh || (creatorsSnap !== lastSectionSnapshots.creators && !creatorsFocused)) {
      renderCreators(lang);
      lastSectionSnapshots.creators = creatorsSnap;
    }

    var showingsSnap = snapshotSection({ showings: appData.showings, labels: appData.ui && appData.ui.labels }, lang);
    var showingsEl = byId("showings-list");
    var showingsBusy = showingsEl && (hasActiveVideoIn(showingsEl) || (document.activeElement && showingsEl.contains(document.activeElement)));
    if (!isBackgroundRefresh || (showingsSnap !== lastSectionSnapshots.showings && !showingsBusy)) {
      renderShowings(lang);
      lastSectionSnapshots.showings = showingsSnap;
    }

    var currentEl = byId("lang-current");
    if (currentEl) {
      currentEl.textContent = lang.toUpperCase();
    }

    (cachedLangOptions || document.querySelectorAll(".lang-option")).forEach(function (btn) {
      var active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });
  }

  function setupInteractions() {
    cachedPanels = document.querySelectorAll(".stage-panel");
    cachedNavTabs = document.querySelectorAll("[data-view-target].nav-tab");
    cachedViewport = document.querySelector(".stage-viewport");
    cachedI18nNodes = document.querySelectorAll("[data-i18n]");
    cachedLangOptions = document.querySelectorAll(".lang-option");
    cachedMeta = {
      ogTitle: document.querySelector('meta[property="og:title"]'),
      twTitle: document.querySelector('meta[name="twitter:title"]'),
      desc: document.querySelector('meta[name="description"]'),
      ogDesc: document.querySelector('meta[property="og:description"]'),
      twDesc: document.querySelector('meta[name="twitter:description"]')
    };

    var navTabsArr = Array.prototype.slice.call(cachedNavTabs);
    navTabsArr.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-view-target"), true);
      });
      btn.addEventListener("keydown", function (e) {
        var nextIdx = -1;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % navTabsArr.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + navTabsArr.length) % navTabsArr.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = navTabsArr.length - 1;
        if (nextIdx !== -1) {
          e.preventDefault();
          var targetBtn = navTabsArr[nextIdx];
          targetBtn.focus();
          switchView(targetBtn.getAttribute("data-view-target"), true);
        }
      });
    });

    var langDropdown = byId("lang-dropdown");
    var langToggle = byId("lang-toggle");
    var langMenu = byId("lang-menu");

    function setLangMenuOpen(open) {
      if (!langDropdown || !langToggle || !langMenu) return;
      langDropdown.classList.toggle("is-open", open);
      langToggle.setAttribute("aria-expanded", open ? "true" : "false");
      langMenu.hidden = !open;
    }

    if (langToggle) {
      langToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = langDropdown && langDropdown.classList.contains("is-open");
        setLangMenuOpen(!isOpen);
      });
    }

    document.querySelectorAll(".lang-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.dataset.lang === "ru" ? "ru" : "en";
        try {
          localStorage.setItem(LANG_STORAGE_KEY, nextLang);
        } catch (e) { /* ignore */ }
        renderAll(nextLang);
        setLangMenuOpen(false);
      });
    });

    document.addEventListener("click", function (e) {
      if (langDropdown && !langDropdown.contains(e.target)) {
        setLangMenuOpen(false);
      }
    });

    function openAdminIfAvailable() {
      if (window.location.protocol === "file:") {
        window.location.href = "admin.html";
        return;
      }
      fetch("admin.html", { method: "HEAD", cache: "no-store" })
        .then(function (res) {
          if (res.ok) {
            window.location.href = "admin.html";
          }
        })
        .catch(function () { /* ignore when admin.html is absent on public host */ });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        openAdminIfAvailable();
        return;
      }
      if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === " " || e.key === "PageDown" || e.key === "PageUp")) {
        var active = document.activeElement;
        var tag = active && active.tagName ? active.tagName.toLowerCase() : "";
        var interactive = tag === "input" || tag === "textarea" || tag === "select" || tag === "button" || tag === "a" || tag === "video" || tag === "iframe" || (active && active.isContentEditable);
        if (interactive || !cachedViewport) return;
        if (cachedViewport.scrollHeight <= cachedViewport.clientHeight + 2) return;
        e.preventDefault();
        var step = cachedViewport.clientHeight * (e.key === " " ? 0.78 : 0.85);
        var dir = (e.key === "PageUp" || (e.key === " " && e.shiftKey)) ? -1 : 1;
        cachedViewport.scrollBy({ top: dir * step, behavior: "smooth" });
      }
    });

    var footerEmail = byId("footer-email-link");
    if (footerEmail) {
      footerEmail.addEventListener("click", copyEmailToClipboard);
    }

    var exitPreview = byId("preview-exit-btn");
    if (exitPreview) {
      exitPreview.addEventListener("click", function () {
        var url = new URL(window.location.href);
        url.searchParams.delete("preview");
        window.location.href = url.toString();
      });
    }

    var yearEl = byId("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function resolveInitialLang() {
    var savedLang = null;
    try {
      savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    } catch (e) { /* ignore */ }
    var defaultLang = (appData.settings && appData.settings.defaultLang) || "en";
    return savedLang === "ru" || savedLang === "en" ? savedLang : defaultLang;
  }

  function applyAppContent(nextData, isBackgroundRefresh) {
    appData = nextData;
    if (window.NebulaBackground && appData.settings && appData.settings.nebula) {
      window.NebulaBackground.updateConfig(appData.settings.nebula);
    }
    renderAll(resolveInitialLang(), !!isBackgroundRefresh);
  }

  function fetchContentText() {
    if (window._nebulaContentFetch) {
      return window._nebulaContentFetch;
    }
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 8000) : 0;
    return fetch("data/content.json", {
      cache: "no-cache",
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) throw new Error("Failed to load content.json");
      return res.text();
    }).catch(function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  function loadInitialData() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "draft") {
      try {
        var draftRaw = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (draftRaw) {
          var parsedDraft = sanitizeParsedJson(JSON.parse(draftRaw));
          if (parsedDraft && typeof parsedDraft === "object" && !Array.isArray(parsedDraft)) {
            appData = parsedDraft;
            var banner = byId("preview-banner");
            if (banner) banner.hidden = false;
            return { immediate: true, refreshPromise: null };
          }
        }
      } catch (e) { /* fall through */ }
    }

    var bootCached = window._nebulaBootCache;
    var bootCachedRaw = window._nebulaBootCacheRaw || "";
    if (bootCached && typeof bootCached === "object" && !Array.isArray(bootCached)) {
      appData = sanitizeParsedJson(bootCached);
      var refreshPromise = window.location.protocol === "file:"
        ? null
        : fetchContentText()
          .then(function (rawText) {
            var parsed = sanitizeParsedJson(JSON.parse(rawText));
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
            var normalizedRaw = JSON.stringify(parsed);
            if (normalizedRaw !== bootCachedRaw) {
              try {
                localStorage.setItem(CONTENT_CACHE_KEY, normalizedRaw);
              } catch (e) { /* ignore */ }
              return parsed;
            }
            return null;
          })
          .catch(function () {
            return null;
          });
      return { immediate: true, refreshPromise: refreshPromise };
    }

    if (window.location.protocol === "file:") {
      return { immediate: true, refreshPromise: null };
    }

    var networkPromise = fetchContentText()
      .then(function (rawText) {
        var json = sanitizeParsedJson(JSON.parse(rawText));
        if (json && typeof json === "object" && !Array.isArray(json)) {
          appData = json;
          try {
            localStorage.setItem(CONTENT_CACHE_KEY, JSON.stringify(json));
          } catch (e) { /* ignore */ }
        }
      })
      .catch(function () {
        appData = FALLBACK_CONTENT;
      });

    return { immediate: false, refreshPromise: networkPromise };
  }

  function initCustomTooltips() {
    shared.initCustomTooltips({
      flagKey: "_nebulaSiteTooltipsInit",
      delayMs: 110,
      stripNativeTitle: false
    });
  }

  function waitForFonts() {
    if (!document.fonts) {
      return Promise.resolve();
    }
    var sample = "AaАа01";
    var explicitLoads = typeof document.fonts.load === "function"
      ? Promise.all([
          document.fonts.load('500 16px "Jost"', sample),
          document.fonts.load('600 16px "Jost"', sample),
          document.fonts.load('300 16px "Manrope"', sample),
          document.fonts.load('400 16px "Manrope"', sample),
          document.fonts.load('500 16px "Manrope"', sample),
          document.fonts.load('600 16px "Manrope"', sample),
          document.fonts.load('400 14px "JetBrains Mono"', sample),
          document.fonts.load('500 14px "JetBrains Mono"', sample)
        ]).catch(function () { /* ignore */ })
      : Promise.resolve();

    return Promise.race([
      Promise.all([document.fonts.ready, explicitLoads]),
      new Promise(function (resolve) { setTimeout(resolve, 450); })
    ]);
  }

  document.addEventListener("visibilitychange", syncHeroLogoLoop);
  if (heroLogoState.reducedMotionQuery && heroLogoState.reducedMotionQuery.addEventListener) {
    heroLogoState.reducedMotionQuery.addEventListener("change", function (e) {
      heroLogoState.reducedMotion = e.matches;
      syncHeroLogoLoop();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupInteractions();
    initCustomTooltips();
    var bootState = loadInitialData();

    function revealShell() {
      return waitForFonts().then(function () {
        requestAnimationFrame(function () {
          clearTimeout(window._nebulaBootFallbackTimer);
          document.documentElement.classList.remove("app-booting");
        });
      });
    }

    if (bootState.immediate) {
      applyAppContent(appData, false);
      switchView(currentView, false);
      revealShell();
      if (bootState.refreshPromise) {
        bootState.refreshPromise.then(function (freshData) {
          if (freshData) {
            applyAppContent(freshData, true);
          }
        });
      }
    } else {
      bootState.refreshPromise.then(function () {
        applyAppContent(appData);
        switchView(currentView, false);
        return revealShell();
      });
    }
  });
})();
