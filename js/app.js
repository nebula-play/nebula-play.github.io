(function () {
  "use strict";

  var LANG_STORAGE_KEY = "nebula_lang";
  var DRAFT_STORAGE_KEY = "nebula_draft_preview_json";
  var CONTENT_CACHE_KEY = "nebula_content_cache_json";
  var VIEW_ORDER = ["overview", "creators", "showings"];

  var FALLBACK_CONTENT = {
    schemaVersion: 13,
    settings: {
      defaultLang: "en",
      seo: {
        en: {
          title: "NEBULA — A Metaphysical Sci-Fi Play by Alex Terex",
          description: "Inspired by Ray Bradbury. A metaphysical dramedy about two parents, a quantumograph malfunction, and a child born as a cloud of probability."
        },
        ru: {
          title: "ТУМАННОСТЬ — Метафизическая сай-фай пьеса Александра Терехова",
          description: "Пьеса, вдохновлённая творчеством Рэя Брэдбери. Метафизическая драмедия о родителях и ребёнке в квантовой суперпозиции."
        }
      },
      nebula: {
        intensity: 1.12,
        speed: 0.78,
        cursorInfluence: 0.35,
        bgColor: "#04050a",
        coreColor: "#22e6f0",
        flareColor: "#f46825",
        violetColor: "#8a3ffc",
        roseColor: "#e83b8c"
      }
    },
    ui: {
      nav: {
        overview: { en: "The Play", ru: "О пьесе" },
        creators: { en: "Creators", ru: "Создатели" },
        showings: { en: "News", ru: "Новости" }
      },
      labels: {
        copied: { en: "Email copied to clipboard", ru: "Почта скопирована" },
        emptyShowings: { en: "Updates coming soon.", ru: "Новости появятся скоро." },
        footerNote: { en: "Warsaw / Berlin", ru: "Варшава / Берлин" }
      }
    },
    hero: {
      title: { en: "NEBULA", ru: "ТУМАННОСТЬ" },
      subtitle: {
        en: "A Play by Alex Terex · Inspired by Ray Bradbury",
        ru: "Пьеса Александра Терехова · Вдохновлено Рэем Брэдбери"
      },
      colorMode: "cycle",
      solidColor: "#ffffff"
    },
    about: {
      cards: [
        {
          kicker: { en: "01. Premise", ru: "01. Завязка" },
          title: { en: "A Glitch in Decoherence", ru: "Сбой декогеренции" },
          text: {
            en: "In a sterile future of automated childbirth, a quantumograph error freezes their infant in permanent superposition — luminous, vocal, yet formless.",
            ru: "В стерильном будущем сбой квантомографа оставляет новорождённого в вечной суперпозиции — светящегося, звучащего, но лишённого тела."
          }
        },
        {
          kicker: { en: "02. Stage", ru: "02. Сцена" },
          title: { en: "Postdramatic & Digital Score", ru: "Постдрама и реактивный свет" },
          text: {
            en: "Minimalist architecture: a translucent scrim, modular cubes, spatial sound, and live light projection responding in real time to actors’ voices and movement.",
            ru: "Строгий минимализм: полупрозрачная пелена, серые кубы, пространственный звук и интерактивный свет, реагирующий на голос и движение перформеров."
          }
        },
        {
          kicker: { en: "03. DNA", ru: "03. Вдохновение" },
          title: { en: "Bradbury Meets Physics", ru: "Брэдбери и современная наука" },
          text: {
            en: "Humanistic sci-fi meets cosmology and neuropsychology — turning scientific metaphors into raw theatrical intimacy.",
            ru: "Гуманистическая фантастика на языке квантовой физики и нейропсихологии — точные метафоры человеческой уязвимости."
          }
        }
      ]
    },
    creators: {
      items: [
        {
          id: "alex-terex",
          visible: true,
          photo: "",
          name: { en: "Aleksandr Terekhov (Alex Terex)", ru: "Александр Терехов (Alex Terex)" },
          role: { en: "Playwright · Screenwriter · Director", ru: "Драматург · Сценарист · Режиссёр" },
          bio: {
            en: "Warsaw-based Polish-Russian filmmaker and playwright (VGIK). Raised in a theatrical dynasty — son of Margarita Terekhova, muse of Andrey Tarkovsky (Mirror). His sci-fi short Monument (2026) was selected at 49th Mill Valley Film Festival (CAFILM).",
            ru: "Независимый режиссёр и драматург польского происхождения в Варшаве (ВГИК). Вырос в театральной династии — сын актрисы Маргариты Тереховой (музы Андрея Тарковского в «Зеркале»). Автор сай-фай драмы «Monument» (2026, 49th Mill Valley Film Festival)."
          },
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/alexterex/" }
          ]
        },
        {
          id: "co-director",
          visible: true,
          photo: "",
          name: { en: "Co-Director (TBC)", ru: "Сорежиссёр (TBC)" },
          role: { en: "Physical Theatre & Choreography", ru: "Физический театр и хореография" },
          bio: {
            en: "Collaborative staging partner shaping the somatic score of the performance — bridging the absurd physical comedy of 'Dance of Love' and the ecstatic ensemble choreography of 'Dance of Everything'.",
            ru: "Партнёр по сорежиссуре, отвечающий за телесную партитуру спектакля — от абсурдной пластики «Танца Любви» до финального «Танца Всего»."
          },
          links: []
        }
      ]
    },
    showings: {
      items: [
        {
          id: "script-2026",
          visible: true,
          dateLabel: { en: "2026", ru: "2026" },
          city: { en: "Warsaw", ru: "Варшава" },
          title: { en: "Play & Producer Dossier Ready", ru: "Пьеса и досье готовы" },
          description: {
            en: "Completed script and bilingual pitch decks available for theatres.",
            ru: "Текст пьесы и презентации на двух языках готовы для театров."
          }
        },
        {
          id: "dock11-2027",
          visible: true,
          dateLabel: { en: "Spring 2027", ru: "Весна 2027" },
          city: { en: "Berlin, DE", ru: "Берлин, DE" },
          title: { en: "Digital Lab at DOCK 11", ru: "Лаборатория в DOCK 11" },
          description: {
            en: "Four-week residency testing reactive light, audio, and a 25-min WIP.",
            ru: "Месячная лаборатория реактивного света, звука и 25-минутный эскиз."
          }
        },
        {
          id: "premiere-2028",
          visible: true,
          dateLabel: { en: "2027 – 2028", ru: "2027 – 2028" },
          city: { en: "Europe", ru: "Европа" },
          title: { en: "International Stage Premiere", ru: "Международная премьера" },
          description: {
            en: "Full-length touring premiere co-directed with a physical theatre partner.",
            ru: "Полнометражная постановка с партнёром по физическому театру."
          }
        }
      ]
    },
    contacts: {
      email: "termist@gmail.com"
    }
  };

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

  function byId(id) {
    return document.getElementById(id);
  }

  function sanitizeParsedJson(val) {
    if (Array.isArray(val)) {
      return val.map(sanitizeParsedJson);
    }
    if (val && typeof val === "object") {
      var clean = {};
      Object.keys(val).forEach(function (k) {
        if (k === "__proto__" || k === "constructor" || k === "prototype") return;
        clean[k] = sanitizeParsedJson(val[k]);
      });
      return clean;
    }
    return val;
  }

  function t(value, lang) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    if (typeof value === "object") {
      if (typeof value[lang] === "string" && value[lang].trim() !== "") return value[lang];
      if (typeof value.en === "string" && value.en.trim() !== "") return value.en;
      if (typeof value.ru === "string" && value.ru.trim() !== "") return value.ru;
      return value[lang] || value.en || value.ru || "";
    }
    return String(value);
  }

  function isValidEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(String(email || "").trim());
  }

  function safeHref(url) {
    if (!url || typeof url !== "string") return "";
    var trimmed = url.trim();
    if (!trimmed || /[\u0000-\u001f\u007f]/.test(trimmed)) return "";
    // Block protocol-relative URLs (//evil.com, /\evil.com), backslashes, and path traversal
    if (trimmed.indexOf("//") === 0 || trimmed.indexOf("\\") !== -1) return "";
    if (trimmed[0] === "#" || trimmed.indexOf("./") === 0 || (trimmed[0] === "/" && trimmed[1] !== "/")) {
      return trimmed.indexOf("..") === -1 ? trimmed : "";
    }
    if (trimmed.indexOf("assets/") === 0 && trimmed.indexOf("..") === -1) {
      return trimmed;
    }
    try {
      var parsed = new URL(trimmed, window.location.origin);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.href;
      }
      if (parsed.protocol === "mailto:") {
        var addr = trimmed.slice(7).split("?")[0];
        return isValidEmail(addr) ? "mailto:" + addr : "";
      }
    } catch (e) {
      return "";
    }
    return "";
  }

  function safeMediaSrc(url) {
    var href = safeHref(url);
    if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0) return "";
    return href;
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
  var HERO_LOGO_CFG = {
    W: 1000,
    H: 240,
    CX: 500,
    COLS: 36,
    STATES: 5,
    DEAD_ZONE: 50,
    POWER: 0.8,
    SEED: 3,
    BASE_AMP: 20,
    PEAK_AMP: 52
  };
  var HERO_VECTOR_PATHS = {
    NEBULA: {
      viewBox: "70 46 860 148",
      maxDist: 415,
      ruWide: false,
      d: "M210.19 66.38L235.81 66.38L235.81 172.56L214.03 172.56L171.77 111.28L171.10 111.28L171.10 172.56L145.44 172.56L145.44 66.38L167.52 66.38L209.31 127.56L210.19 127.56L210.19 66.38Z M351.91 172.56L277.88 172.56L277.88 66.38L351.91 66.38L351.91 87.22L303.54 87.22L303.54 109.00L348.13 109.00L348.13 129.89L303.54 129.89L303.54 151.72L351.91 151.72L351.91 172.56Z M441.63 172.56L393.99 172.56L393.99 66.38L438.26 66.38Q450.19 66.38 458.25 69.75Q466.31 73.12 470.38 79.18Q474.45 85.25 474.45 93.23L474.45 93.23Q474.45 99.30 471.91 104.04Q469.37 108.79 464.91 111.90Q460.45 115.01 454.60 116.25L454.60 116.25L454.60 117.29Q461.02 117.60 466.49 120.77Q471.96 123.93 475.28 129.55Q478.60 135.18 478.60 142.85L478.60 142.85Q478.60 151.41 474.25 158.12Q469.89 164.83 461.65 168.70Q453.40 172.56 441.63 172.56L441.63 172.56ZM419.65 126.57L419.65 151.87L435.52 151.87Q443.86 151.87 447.83 148.71Q451.80 145.55 451.80 139.90L451.80 139.90Q451.80 135.80 449.88 132.82Q447.96 129.84 444.43 128.21Q440.91 126.57 435.98 126.57L435.98 126.57L419.65 126.57ZM419.65 86.75L419.65 110.03L433.86 110.03Q438.06 110.03 441.32 108.63Q444.59 107.23 446.43 104.59Q448.27 101.94 448.27 98.21L448.27 98.21Q448.27 92.87 444.49 89.81Q440.70 86.75 434.27 86.75L434.27 86.75L419.65 86.75Z M581.18 132.64L581.18 66.38L606.79 66.38L606.79 134.87Q606.79 146.74 601.14 155.53Q595.49 164.32 585.38 169.11Q575.27 173.91 561.89 173.91L561.89 173.91Q548.36 173.91 538.25 169.11Q528.14 164.32 522.54 155.53Q516.94 146.74 516.94 134.87L516.94 134.87L516.94 66.38L542.60 66.38L542.60 132.64Q542.60 138.13 545.02 142.44Q547.43 146.74 551.78 149.18Q556.14 151.61 561.89 151.61L561.89 151.61Q567.65 151.61 571.98 149.18Q576.30 146.74 578.74 142.44Q581.18 138.13 581.18 132.64L581.18 132.64Z M718.70 172.56L648.86 172.56L648.86 66.38L674.53 66.38L674.53 151.72L718.70 151.72L718.70 172.56Z M787.94 150.27L780.94 172.56L753.36 172.56L789.18 66.38L823.35 66.38L859.18 172.56L831.60 172.56L824.60 150.27L787.94 150.27ZM794.06 130.77L818.48 130.77L806.66 93.13L805.83 93.13L794.06 130.77Z"
    },
    "ТУМАННОСТЬ": {
      viewBox: "30 46 940 148",
      maxDist: 435,
      ruWide: true,
      d: "M129.81 98.45L108.60 98.45L108.60 84.74L167.61 84.74L167.61 98.45L146.44 98.45L146.44 154.56L129.81 154.56L129.81 98.45Z M198.18 155.51L192.73 155.51L192.73 142.15L196.31 142.15Q199.20 142.15 200.96 141.55Q202.72 140.96 203.72 139.63Q204.73 138.30 205.41 136.08L205.41 136.08L206.19 133.94L180.42 84.74L197.74 84.74L213.25 116.11L225.73 84.74L242.77 84.74L218.77 140.07Q216.90 144.16 214.34 147.69Q211.78 151.22 207.91 153.37Q204.05 155.51 198.18 155.51L198.18 155.51Z M257.86 154.56L257.86 84.74L278.76 84.74L296.49 127.97L297.31 127.97L315.03 84.74L335.93 84.74L335.93 154.56L319.50 154.56L319.50 111.67L318.92 111.67L302.15 154.12L291.65 154.12L274.88 111.44L274.30 111.44L274.30 154.56L257.86 154.56Z M374.20 139.90L369.60 154.56L351.47 154.56L375.02 84.74L397.49 84.74L421.05 154.56L402.91 154.56L398.31 139.90L374.20 139.90ZM378.23 127.08L394.28 127.08L386.51 102.33L385.97 102.33L378.23 127.08Z M453.45 154.56L436.58 154.56L436.58 84.74L453.45 84.74L453.45 112.76L480.97 112.76L480.97 84.74L497.81 84.74L497.81 154.56L480.97 154.56L480.97 126.50L453.45 126.50L453.45 154.56Z M533.25 154.56L516.38 154.56L516.38 84.74L533.25 84.74L533.25 112.76L560.76 112.76L560.76 84.74L577.60 84.74L577.60 154.56L560.76 154.56L560.76 126.50L533.25 126.50L533.25 154.56Z M662.07 119.65L662.07 119.65Q662.07 131.17 657.64 139.19Q653.20 147.20 645.65 151.36Q638.10 155.51 628.73 155.51L628.73 155.51Q619.32 155.51 611.78 151.32Q604.25 147.13 599.84 139.13Q595.42 131.14 595.42 119.65L595.42 119.65Q595.42 108.13 599.84 100.12Q604.25 92.11 611.78 87.95Q619.32 83.79 628.73 83.79L628.73 83.79Q638.10 83.79 645.65 87.95Q653.20 92.11 657.64 100.12Q662.07 108.13 662.07 119.65ZM644.82 119.65L644.82 119.65Q644.82 112.83 642.89 108.13Q640.97 103.42 637.37 101.00Q633.77 98.58 628.73 98.58L628.73 98.58Q623.72 98.58 620.10 101.00Q616.49 103.42 614.56 108.13Q612.64 112.83 612.64 119.65L612.64 119.65Q612.64 126.47 614.56 131.17Q616.49 135.88 620.10 138.30Q623.72 140.72 628.73 140.72L628.73 140.72Q633.77 140.72 637.37 138.30Q640.97 135.88 642.89 131.17Q644.82 126.47 644.82 119.65Z M743.26 110.04L743.26 110.04L726.22 110.04Q725.88 107.41 724.82 105.30Q723.76 103.19 722.02 101.69Q720.28 100.19 717.91 99.38Q715.55 98.58 712.68 98.58L712.68 98.58Q707.60 98.58 703.94 101.07Q700.27 103.56 698.31 108.26Q696.35 112.97 696.35 119.65L696.35 119.65Q696.35 126.61 698.35 131.29Q700.34 135.98 703.97 138.35Q707.60 140.72 712.58 140.72L712.58 140.72Q715.38 140.72 717.68 140.00Q719.98 139.29 721.73 137.91Q723.49 136.53 724.63 134.53Q725.77 132.54 726.22 130.01L726.22 130.01L743.26 130.12Q742.82 134.75 740.59 139.25Q738.35 143.75 734.47 147.45Q730.58 151.15 725.01 153.33Q719.43 155.51 712.24 155.51L712.24 155.51Q702.76 155.51 695.28 151.34Q687.80 147.16 683.47 139.15Q679.14 131.14 679.14 119.65L679.14 119.65Q679.14 108.13 683.53 100.12Q687.93 92.11 695.43 87.95Q702.93 83.79 712.24 83.79L712.24 83.79Q718.58 83.79 723.97 85.54Q729.35 87.30 733.44 90.66Q737.53 94.01 740.09 98.89Q742.65 103.76 743.26 110.04Z M779.80 98.45L758.59 98.45L758.59 84.74L817.60 84.74L817.60 98.45L796.43 98.45L796.43 154.56L779.80 154.56L779.80 98.45Z M851.07 84.74L851.07 109.36L860.31 109.36Q868.86 109.36 875.17 112.12Q881.48 114.88 884.94 119.89Q888.40 124.90 888.40 131.69Q888.40 138.47 884.94 143.62Q881.48 148.76 875.17 151.66Q868.86 154.56 860.31 154.56L860.31 154.56L834.23 154.56L834.23 84.74L851.07 84.74ZM860.31 122.45L851.07 122.45L851.07 141.20L860.31 141.20Q863.99 141.20 866.53 139.92Q869.07 138.64 870.38 136.44Q871.69 134.24 871.66 131.55L871.66 131.55Q871.69 127.66 868.76 125.05Q865.83 122.45 860.31 122.45L860.31 122.45Z"
    }
  };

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
    var upper = titleText.toUpperCase();
    var preset = HERO_VECTOR_PATHS[upper] || null;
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

    var bodyFrag = document.createDocumentFragment();
    var activeNodes = [];

    for (var c = 0; c < COLS; c++) {
      var x0 = c * colW;
      var xc = x0 + colW / 2;
      var dist = Math.abs(xc - CX);
      var tVal = dist <= DEAD_ZONE ? 0 : Math.min(1, (dist - DEAD_ZONE) / (maxDist - DEAD_ZONE));
      var w = Math.pow(tVal, POWER);
      var dir = xc >= CX ? 1 : -1;

      var clipId = "nb-sp-col-" + c;
      var clipPath = document.createElementNS(SVG_NS, "clipPath");
      clipPath.id = clipId;
      var clipRect = document.createElementNS(SVG_NS, "rect");
      clipRect.setAttribute("x", (x0 - 0.3).toFixed(1));
      clipRect.setAttribute("y", "-40");
      clipRect.setAttribute("width", (colW + 0.6).toFixed(1));
      clipRect.setAttribute("height", String(H + 80));
      clipPath.appendChild(clipRect);
      defs.appendChild(clipPath);

      var group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("clip-path", "url(#" + clipId + ")");

      if (w === 0) {
        var coreUse = document.createElementNS(SVG_NS, "use");
        coreUse.setAttribute("href", "#nb-superpos-path");
        coreUse.setAttribute("fill", "currentColor");
        coreUse.setAttribute("fill-opacity", "1");
        group.appendChild(coreUse);
      } else {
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
      }

      bodyFrag.appendChild(group);
    }

    svg.appendChild(defs);
    svg.appendChild(bodyFrag);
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

  function createCreatorQuantumSvg(hasPhoto, idPrefix) {
    var GRID = 14;
    var STATES = 5;
    var CX = 42;
    var CY = 42;
    var DEAD_ZONE = 14;
    var MAX_DIST = 44;
    var POWER = 0.85;
    var SEED = 3;
    var AMP = 11.2;
    var midIndex = 2;
    var baseSideOpacity = 1 / Math.pow(STATES, 0.72);
    var minCoord = -16;
    var totalSpan = 116;
    var cell = totalSpan / GRID;

    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "creator-quantum-svg");
    svg.setAttribute("viewBox", "-16 -16 116 116");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    var defs = document.createElementNS(SVG_NS, "defs");
    var frag = document.createDocumentFragment();

    for (var r = 0; r < GRID; r++) {
      var y0 = minCoord + r * cell;
      var yc = y0 + cell / 2;
      var dyDist = Math.abs(yc - CY);
      var ty = dyDist <= DEAD_ZONE ? 0 : Math.min(1, (dyDist - DEAD_ZONE) / (MAX_DIST - DEAD_ZONE));
      var wy = Math.pow(ty, POWER);
      var dirY = yc >= CY ? 1 : -1;

      for (var c = 0; c < GRID; c++) {
        var x0 = minCoord + c * cell;
        if (x0 > 15 && (x0 + cell) < 69 && y0 > 15 && (y0 + cell) < 69) {
          continue;
        }

        var xc = x0 + cell / 2;
        var dxDist = Math.abs(xc - CX);
        var tx = dxDist <= DEAD_ZONE ? 0 : Math.min(1, (dxDist - DEAD_ZONE) / (MAX_DIST - DEAD_ZONE));
        var wx = Math.pow(tx, POWER);
        var dirX = xc >= CX ? 1 : -1;
        var w = Math.max(wx, wy);

        var clipId = idPrefix + "-r" + r + "-c" + c;
        var clipPath = document.createElementNS(SVG_NS, "clipPath");
        clipPath.id = clipId;
        var clipRect = document.createElementNS(SVG_NS, "rect");
        clipRect.setAttribute("x", (x0 - 0.25).toFixed(2));
        clipRect.setAttribute("y", (y0 - 0.25).toFixed(2));
        clipRect.setAttribute("width", (cell + 0.5).toFixed(2));
        clipRect.setAttribute("height", (cell + 0.5).toFixed(2));
        clipPath.appendChild(clipRect);
        defs.appendChild(clipPath);

        var g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("clip-path", "url(#" + clipId + ")");

        if (w === 0) {
          var coreRect = document.createElementNS(SVG_NS, "rect");
          coreRect.setAttribute("x", "1");
          coreRect.setAttribute("y", "1");
          coreRect.setAttribute("width", "82");
          coreRect.setAttribute("height", "82");
          coreRect.setAttribute("rx", "12");
          coreRect.setAttribute("ry", "12");
          coreRect.setAttribute("fill", "none");
          coreRect.setAttribute("stroke", "#dcecff");
          coreRect.setAttribute("stroke-opacity", "0.34");
          coreRect.setAttribute("stroke-width", "1.15");
          g.appendChild(coreRect);
        } else {
          for (var s = 0; s < STATES; s++) {
            var norm = (s / (STATES - 1)) - 0.5;
            var phaseX = (norm * 1.65 + dirX * Math.abs(norm) * 0.55) * wx;
            var phaseY = (norm * 1.65 + dirY * Math.abs(norm) * 0.55) * wy;
            var jitterX = wy > 0 ? Math.sin(norm * Math.PI * 2 + SEED) * 0.16 * wy * (1 - wx * 0.7) : 0;
            var jitterY = wx > 0 ? Math.sin(norm * Math.PI * 2 + SEED) * 0.16 * wx * (1 - wy * 0.7) : 0;
            var dx = AMP * (phaseX + jitterX);
            var dy = AMP * (phaseY + jitterY);
            var op = (s === midIndex)
              ? (1 - w * 0.52)
              : (baseSideOpacity * Math.min(1, w * 1.45) * 1.45);
            var isCyanPhase = s === 0 || s === 1 || s === 4;

            var rect = document.createElementNS(SVG_NS, "rect");
            rect.setAttribute("x", "1");
            rect.setAttribute("y", "1");
            rect.setAttribute("width", "82");
            rect.setAttribute("height", "82");
            rect.setAttribute("rx", "12");
            rect.setAttribute("ry", "12");
            rect.setAttribute("transform", "translate(" + dx.toFixed(2) + ", " + dy.toFixed(2) + ")");
            rect.setAttribute("stroke", isCyanPhase ? "#24e4ee" : "#dcecff");
            rect.setAttribute("stroke-opacity", Math.min(0.95, op * (isCyanPhase && s !== midIndex ? 1.15 : 0.72)).toFixed(3));
            rect.setAttribute("stroke-width", s === midIndex ? "1.15" : "1.05");
            if (hasPhoto) {
              rect.setAttribute("fill", "none");
            } else {
              rect.setAttribute("fill", isCyanPhase ? "#24e4ee" : "#10182b");
              rect.setAttribute("fill-opacity", s === midIndex ? (0.38 * (1 - w * 0.4)).toFixed(3) : (op * 0.22).toFixed(3));
            }
            g.appendChild(rect);
          }
        }

        frag.appendChild(g);
      }
    }

    svg.appendChild(defs);
    svg.appendChild(frag);
    return svg;
  }

  function renderCreators(lang) {
    var creators = appData.creators || FALLBACK_CONTENT.creators;
    var list = byId("creators-list");
    var frag = document.createDocumentFragment();
    var items = (Array.isArray(creators.items) ? creators.items : []).filter(function (c) {
      return c && c.visible !== false;
    });
    list.classList.toggle("is-single", items.length === 1);

    items.forEach(function (item, idx) {
      var card = document.createElement("article");
      card.className = "creator-card glass-surface";

      var top = document.createElement("div");
      top.className = "creator-top";

      var media = document.createElement("div");
      media.className = "creator-media";
      var svgIdPrefix = "nb-cr-" + idx;
      var nameRaw = t(item.name, lang);
      var namePlain = stripInlineLinks(nameRaw);
      var photoUrl = safeHref(item.photo);

      function renderMonogram() {
        media.classList.remove("has-photo");
        media.replaceChildren();
        var mono = document.createElement("span");
        mono.className = "creator-monogram";
        mono.textContent = getInitials(namePlain);
        media.append(mono, createCreatorQuantumSvg(false, svgIdPrefix));
      }

      if (photoUrl) {
        media.classList.add("has-photo");
        var echoClasses = [
          "creator-photo-echo creator-photo-echo--l-out-2",
          "creator-photo-echo creator-photo-echo--l-out-1",
          "creator-photo-echo creator-photo-echo--l-in-2",
          "creator-photo-echo creator-photo-echo--l-in-1",
          "creator-photo-echo creator-photo-echo--r-out-2",
          "creator-photo-echo creator-photo-echo--r-out-1",
          "creator-photo-echo creator-photo-echo--r-in-2",
          "creator-photo-echo creator-photo-echo--r-in-1",
          "creator-photo-echo creator-photo-echo--t-out-2",
          "creator-photo-echo creator-photo-echo--t-out-1",
          "creator-photo-echo creator-photo-echo--t-in-2",
          "creator-photo-echo creator-photo-echo--t-in-1",
          "creator-photo-echo creator-photo-echo--b-out-2",
          "creator-photo-echo creator-photo-echo--b-out-1",
          "creator-photo-echo creator-photo-echo--b-in-2",
          "creator-photo-echo creator-photo-echo--b-in-1"
        ];
        echoClasses.forEach(function (cls) {
          var echoImg = document.createElement("img");
          echoImg.className = cls;
          echoImg.src = photoUrl;
          echoImg.alt = "";
          echoImg.setAttribute("aria-hidden", "true");
          echoImg.width = 84;
          echoImg.height = 84;
          echoImg.loading = "eager";
          echoImg.decoding = "sync";
          echoImg.setAttribute("referrerpolicy", "no-referrer");
          media.appendChild(echoImg);
        });

        var img = document.createElement("img");
        img.className = "creator-photo-core";
        img.src = photoUrl;
        img.alt = namePlain;
        img.width = 84;
        img.height = 84;
        img.loading = "eager";
        img.decoding = "sync";
        img.setAttribute("referrerpolicy", "no-referrer");
        img.addEventListener("error", renderMonogram, { once: true });
        media.append(img, createCreatorQuantumSvg(true, svgIdPrefix));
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

      var flanks = document.createElement("span");
      flanks.className = "showing-quantum-flanks";
      flanks.setAttribute("aria-hidden", "true");
      ["showing-flank--in-l", "showing-flank--in-r", "showing-flank--out-l", "showing-flank--out-r"].forEach(function (cls) {
        var slice = document.createElement("span");
        slice.className = "showing-flank " + cls;
        flanks.appendChild(slice);
      });
      card.appendChild(flanks);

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

  function renderAll(lang) {
    currentLang = lang;
    applySeo(lang);
    renderNavAndFooter(lang);
    renderHero(lang);
    renderAbout(lang);
    renderCreators(lang);
    renderShowings(lang);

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

    cachedNavTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-view-target"), true);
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

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        window.location.href = "admin.html";
      }
    });

    var footerEmail = byId("footer-email-link");
    if (footerEmail) {
      footerEmail.addEventListener("click", copyEmailToClipboard);
    }

    var footerCopy = document.querySelector(".footer-copy");
    if (footerCopy) {
      footerCopy.addEventListener("click", function (e) {
        if (e.detail >= 3) {
          window.location.href = "admin.html";
        }
      });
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

  function applyAppContent(nextData) {
    appData = nextData;
    if (window.NebulaBackground && appData.settings && appData.settings.nebula) {
      window.NebulaBackground.updateConfig(appData.settings.nebula);
    }
    renderAll(resolveInitialLang());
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
    if (window._nebulaSiteTooltipsInit) return;
    window._nebulaSiteTooltipsInit = true;

    var tip = null;
    var activeTarget = null;
    var showTimer = null;

    function ensureTooltipEl() {
      if (tip) return tip;
      tip = document.createElement("div");
      tip.className = "nebula-tooltip";
      tip.setAttribute("role", "tooltip");
      tip.setAttribute("aria-hidden", "true");
      document.body.appendChild(tip);
      return tip;
    }

    function hideTooltip() {
      clearTimeout(showTimer);
      showTimer = null;
      activeTarget = null;
      if (!tip) return;
      tip.classList.remove("is-visible", "is-below");
      tip.setAttribute("aria-hidden", "true");
    }

    function positionAndShow(target) {
      if (!target || !document.body.contains(target)) return;
      var text = target.getAttribute("data-tooltip");
      if (!text) return;

      var tipEl = ensureTooltipEl();
      tipEl.textContent = text;
      tipEl.classList.remove("is-below");
      var rect = target.getBoundingClientRect();
      var tipW = tipEl.offsetWidth;
      var tipH = tipEl.offsetHeight;

      var top = rect.top - tipH - 8;
      var below = false;
      if (top < 8) {
        top = rect.bottom + 8;
        below = true;
      }
      var left = rect.left + (rect.width - tipW) / 2;
      var maxLeft = Math.max(10, window.innerWidth - tipW - 10);
      left = Math.max(10, Math.min(maxLeft, left));

      tipEl.style.left = Math.round(left) + "px";
      tipEl.style.top = Math.round(top) + "px";
      tipEl.classList.toggle("is-below", below);
      tipEl.setAttribute("aria-hidden", "false");
      tipEl.classList.add("is-visible");
    }

    function scheduleShow(target, delayMs) {
      clearTimeout(showTimer);
      activeTarget = target;
      if (!delayMs) {
        positionAndShow(target);
      } else {
        showTimer = setTimeout(function () {
          if (activeTarget === target) {
            positionAndShow(target);
          }
        }, delayMs);
      }
    }

    document.addEventListener("pointerover", function (e) {
      if (e.pointerType === "touch") return;
      var target = e.target && e.target.closest ? e.target.closest("[data-tooltip]") : null;
      if (!target || target === activeTarget) return;
      scheduleShow(target, 110);
    });

    document.addEventListener("pointerout", function (e) {
      if (!activeTarget) return;
      var next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-tooltip]") : null;
      if (next !== activeTarget) {
        hideTooltip();
      }
    });

    document.addEventListener("focusin", function (e) {
      var target = e.target && e.target.closest ? e.target.closest("[data-tooltip]") : null;
      if (!target) return;
      try {
        if (target.matches(":focus-visible")) {
          scheduleShow(target, 0);
        }
      } catch (err) { /* ignore */ }
    });

    document.addEventListener("focusout", hideTooltip);
    document.addEventListener("pointerdown", hideTooltip);
    document.addEventListener("scroll", hideTooltip, true);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") hideTooltip();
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
          document.fonts.load('300 16px "Manrope"', sample),
          document.fonts.load('400 16px "Manrope"', sample),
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
      applyAppContent(appData);
      switchView(currentView, false);
      revealShell();
      if (bootState.refreshPromise) {
        bootState.refreshPromise.then(function (freshData) {
          if (freshData) {
            applyAppContent(freshData);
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
