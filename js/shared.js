(function (global) {
  "use strict";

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
      width: 860,
      height: 148,
      maxDist: 415,
      ruWide: false,
      d: "M210.19 66.38L235.81 66.38L235.81 172.56L214.03 172.56L171.77 111.28L171.10 111.28L171.10 172.56L145.44 172.56L145.44 66.38L167.52 66.38L209.31 127.56L210.19 127.56L210.19 66.38Z M351.91 172.56L277.88 172.56L277.88 66.38L351.91 66.38L351.91 87.22L303.54 87.22L303.54 109.00L348.13 109.00L348.13 129.89L303.54 129.89L303.54 151.72L351.91 151.72L351.91 172.56Z M441.63 172.56L393.99 172.56L393.99 66.38L438.26 66.38Q450.19 66.38 458.25 69.75Q466.31 73.12 470.38 79.18Q474.45 85.25 474.45 93.23L474.45 93.23Q474.45 99.30 471.91 104.04Q469.37 108.79 464.91 111.90Q460.45 115.01 454.60 116.25L454.60 116.25L454.60 117.29Q461.02 117.60 466.49 120.77Q471.96 123.93 475.28 129.55Q478.60 135.18 478.60 142.85L478.60 142.85Q478.60 151.41 474.25 158.12Q469.89 164.83 461.65 168.70Q453.40 172.56 441.63 172.56L441.63 172.56ZM419.65 126.57L419.65 151.87L435.52 151.87Q443.86 151.87 447.83 148.71Q451.80 145.55 451.80 139.90L451.80 139.90Q451.80 135.80 449.88 132.82Q447.96 129.84 444.43 128.21Q440.91 126.57 435.98 126.57L435.98 126.57L419.65 126.57ZM419.65 86.75L419.65 110.03L433.86 110.03Q438.06 110.03 441.32 108.63Q444.59 107.23 446.43 104.59Q448.27 101.94 448.27 98.21L448.27 98.21Q448.27 92.87 444.49 89.81Q440.70 86.75 434.27 86.75L434.27 86.75L419.65 86.75Z M581.18 132.64L581.18 66.38L606.79 66.38L606.79 134.87Q606.79 146.74 601.14 155.53Q595.49 164.32 585.38 169.11Q575.27 173.91 561.89 173.91L561.89 173.91Q548.36 173.91 538.25 169.11Q528.14 164.32 522.54 155.53Q516.94 146.74 516.94 134.87L516.94 134.87L516.94 66.38L542.60 66.38L542.60 132.64Q542.60 138.13 545.02 142.44Q547.43 146.74 551.78 149.18Q556.14 151.61 561.89 151.61L561.89 151.61Q567.65 151.61 571.98 149.18Q576.30 146.74 578.74 142.44Q581.18 138.13 581.18 132.64L581.18 132.64Z M718.70 172.56L648.86 172.56L648.86 66.38L674.53 66.38L674.53 151.72L718.70 151.72L718.70 172.56Z M787.94 150.27L780.94 172.56L753.36 172.56L789.18 66.38L823.35 66.38L859.18 172.56L831.60 172.56L824.60 150.27L787.94 150.27ZM794.06 130.77L818.48 130.77L806.66 93.13L805.83 93.13L794.06 130.77Z"
    },
    "ТУМАННОСТЬ": {
      viewBox: "30 46 940 148",
      width: 940,
      height: 148,
      maxDist: 435,
      ruWide: true,
      d: "M129.81 98.45L108.60 98.45L108.60 84.74L167.61 84.74L167.61 98.45L146.44 98.45L146.44 154.56L129.81 154.56L129.81 98.45Z M198.18 155.51L192.73 155.51L192.73 142.15L196.31 142.15Q199.20 142.15 200.96 141.55Q202.72 140.96 203.72 139.63Q204.73 138.30 205.41 136.08L205.41 136.08L206.19 133.94L180.42 84.74L197.74 84.74L213.25 116.11L225.73 84.74L242.77 84.74L218.77 140.07Q216.90 144.16 214.34 147.69Q211.78 151.22 207.91 153.37Q204.05 155.51 198.18 155.51L198.18 155.51Z M257.86 154.56L257.86 84.74L278.76 84.74L296.49 127.97L297.31 127.97L315.03 84.74L335.93 84.74L335.93 154.56L319.50 154.56L319.50 111.67L318.92 111.67L302.15 154.12L291.65 154.12L274.88 111.44L274.30 111.44L274.30 154.56L257.86 154.56Z M374.20 139.90L369.60 154.56L351.47 154.56L375.02 84.74L397.49 84.74L421.05 154.56L402.91 154.56L398.31 139.90L374.20 139.90ZM378.23 127.08L394.28 127.08L386.51 102.33L385.97 102.33L378.23 127.08Z M453.45 154.56L436.58 154.56L436.58 84.74L453.45 84.74L453.45 112.76L480.97 112.76L480.97 84.74L497.81 84.74L497.81 154.56L480.97 154.56L480.97 126.50L453.45 126.50L453.45 154.56Z M533.25 154.56L516.38 154.56L516.38 84.74L533.25 84.74L533.25 112.76L560.76 112.76L560.76 84.74L577.60 84.74L577.60 154.56L560.76 154.56L560.76 126.50L533.25 126.50L533.25 154.56Z M662.07 119.65L662.07 119.65Q662.07 131.17 657.64 139.19Q653.20 147.20 645.65 151.36Q638.10 155.51 628.73 155.51L628.73 155.51Q619.32 155.51 611.78 151.32Q604.25 147.13 599.84 139.13Q595.42 131.14 595.42 119.65L595.42 119.65Q595.42 108.13 599.84 100.12Q604.25 92.11 611.78 87.95Q619.32 83.79 628.73 83.79L628.73 83.79Q638.10 83.79 645.65 87.95Q653.20 92.11 657.64 100.12Q662.07 108.13 662.07 119.65ZM644.82 119.65L644.82 119.65Q644.82 112.83 642.89 108.13Q640.97 103.42 637.37 101.00Q633.77 98.58 628.73 98.58L628.73 98.58Q623.72 98.58 620.10 101.00Q616.49 103.42 614.56 108.13Q612.64 112.83 612.64 119.65L612.64 119.65Q612.64 126.47 614.56 131.17Q616.49 135.88 620.10 138.30Q623.72 140.72 628.73 140.72L628.73 140.72Q633.77 140.72 637.37 138.30Q640.97 135.88 642.89 131.17Q644.82 126.47 644.82 119.65Z M743.26 110.04L743.26 110.04L726.22 110.04Q725.88 107.41 724.82 105.30Q723.76 103.19 722.02 101.69Q720.28 100.19 717.91 99.38Q715.55 98.58 712.68 98.58L712.68 98.58Q707.60 98.58 703.94 101.07Q700.27 103.56 698.31 108.26Q696.35 112.97 696.35 119.65L696.35 119.65Q696.35 126.61 698.35 131.29Q700.34 135.98 703.97 138.35Q707.60 140.72 712.58 140.72L712.58 140.72Q715.38 140.72 717.68 140.00Q719.98 139.29 721.73 137.91Q723.49 136.53 724.63 134.53Q725.77 132.54 726.22 130.01L726.22 130.01L743.26 130.12Q742.82 134.75 740.59 139.25Q738.35 143.75 734.47 147.45Q730.58 151.15 725.01 153.33Q719.43 155.51 712.24 155.51L712.24 155.51Q702.76 155.51 695.28 151.34Q687.80 147.16 683.47 139.15Q679.14 131.14 679.14 119.65L679.14 119.65Q679.14 108.13 683.53 100.12Q687.93 92.11 695.43 87.95Q702.93 83.79 712.24 83.79L712.24 83.79Q718.58 83.79 723.97 85.54Q729.35 87.30 733.44 90.66Q737.53 94.01 740.09 98.89Q742.65 103.76 743.26 110.04Z M779.80 98.45L758.59 98.45L758.59 84.74L817.60 84.74L817.60 98.45L796.43 98.45L796.43 154.56L779.80 154.56L779.80 98.45Z M851.07 84.74L851.07 109.36L860.31 109.36Q868.86 109.36 875.17 112.12Q881.48 114.88 884.94 119.89Q888.40 124.90 888.40 131.69Q888.40 138.47 884.94 143.62Q881.48 148.76 875.17 151.66Q868.86 154.56 860.31 154.56L860.31 154.56L834.23 154.56L834.23 84.74L851.07 84.74ZM860.31 122.45L851.07 122.45L851.07 141.20L860.31 141.20Q863.99 141.20 866.53 139.92Q869.07 138.64 870.38 136.44Q871.69 134.24 871.66 131.55L871.66 131.55Q871.69 127.66 868.76 125.05Q865.83 122.45 860.31 122.45L860.31 122.45Z"
    }
  };

  function getHeroVectorPreset(key) {
    var k = String(key || "").trim().toUpperCase();
    if (k === "RU" || k === "ТУМАННОСТЬ") {
      return HERO_VECTOR_PATHS["ТУМАННОСТЬ"];
    }
    if (HERO_VECTOR_PATHS[k]) {
      return HERO_VECTOR_PATHS[k];
    }
    return null;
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
    if (trimmed.indexOf("//") === 0 || trimmed.indexOf("\\") !== -1) return "";
    if (trimmed[0] === "#" || trimmed.indexOf("./") === 0 || (trimmed[0] === "/" && trimmed[1] !== "/")) {
      return trimmed.indexOf("..") === -1 ? trimmed : "";
    }
    if (trimmed.indexOf("assets/") === 0 && trimmed.indexOf("..") === -1) {
      return trimmed;
    }
    try {
      var parsed = new URL(trimmed, global.location.origin);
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
    if (!url || typeof url !== "string") return "";
    var trimmed = url.trim();
    if (!trimmed || /[\u0000-\u001f\u007f]/.test(trimmed)) return "";
    if (trimmed.indexOf("//") === 0 || trimmed.indexOf("\\") !== -1 || trimmed.indexOf("..") !== -1) return "";
    if (trimmed.indexOf("./") === 0 || (trimmed[0] === "/" && trimmed[1] !== "/") || trimmed.indexOf("assets/") === 0) {
      return trimmed;
    }
    try {
      var parsed = new URL(trimmed, global.location.origin);
      // Matches CSP img-src/media-src ('self' https:) so insecure http: media never silently fails
      if (parsed.protocol === "https:") {
        return parsed.href;
      }
    } catch (e) {
      return "";
    }
    return "";
  }

  function initCustomTooltips(opts) {
    var cfg = opts || {};
    var flagKey = cfg.flagKey || "_nebulaTooltipsInit";
    var delayMsDefault = typeof cfg.delayMs === "number" ? cfg.delayMs : 110;
    var stripNativeTitle = !!cfg.stripNativeTitle;

    if (global[flagKey]) return;
    global[flagKey] = true;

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
      if (!target || !document.body.contains(target)) {
        hideTooltip();
        return;
      }
      var text = target.getAttribute("data-tooltip");
      if (!text) {
        hideTooltip();
        return;
      }

      var tipEl = ensureTooltipEl();
      var wasVisible = tipEl.classList.contains("is-visible");
      tipEl.classList.remove("is-visible", "is-below");
      tipEl.textContent = text;

      // Measure at (0, 0) so right-edge buttons never shrink-wrap the tooltip box
      tipEl.style.left = "0px";
      tipEl.style.top = "0px";
      var rect = target.getBoundingClientRect();
      var tipW = tipEl.offsetWidth;
      var tipH = tipEl.offsetHeight;

      var minTop = 8;
      var pvBar = document.getElementById("preview-studio-bar");
      if (pvBar && !pvBar.contains(target)) {
        minTop = Math.max(minTop, Math.ceil(pvBar.getBoundingClientRect().bottom) + 8);
      }

      var top = rect.top - tipH - 8;
      var below = false;
      if (top < minTop) {
        top = rect.bottom + 8;
        below = true;
      }
      var maxTop = Math.max(8, global.innerHeight - tipH - 8);
      top = Math.max(8, Math.min(maxTop, top));

      var left = rect.left + (rect.width - tipW) / 2;
      var maxLeft = Math.max(10, global.innerWidth - tipW - 10);
      left = Math.max(10, Math.min(maxLeft, left));

      tipEl.style.left = Math.round(left) + "px";
      tipEl.style.top = Math.round(top) + "px";
      tipEl.classList.toggle("is-below", below);
      if (!wasVisible) {
        void tipEl.offsetWidth;
      }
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
      if (stripNativeTitle && target.hasAttribute("title")) {
        target.removeAttribute("title");
      }
      scheduleShow(target, delayMsDefault);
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
    global.addEventListener("resize", hideTooltip);
    global.addEventListener("blur", hideTooltip);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") hideTooltip();
    });
  }

  var DEFAULT_CONTENT = {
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

  function isValidHexColor(hex) {
    return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(hex || "").trim());
  }

  function getHeroLogoColumns(preset) {
    var cfg = HERO_LOGO_CFG;
    var midIndex = Math.floor(cfg.STATES / 2);
    var baseSideOpacity = 1 / Math.pow(cfg.STATES, 0.72);
    var colW = cfg.W / cfg.COLS;
    var columns = [];
    var centerMinX = null;
    var centerMaxX = null;

    for (var c = 0; c < cfg.COLS; c++) {
      var x0 = c * colW;
      var xc = x0 + colW / 2;
      var dist = Math.abs(xc - cfg.CX);
      var tVal = dist <= cfg.DEAD_ZONE ? 0 : Math.min(1, (dist - cfg.DEAD_ZONE) / (preset.maxDist - cfg.DEAD_ZONE));
      var w = Math.pow(tVal, cfg.POWER);
      var dir = xc >= cfg.CX ? 1 : -1;

      if (w === 0) {
        if (centerMinX === null) centerMinX = x0;
        centerMaxX = x0 + colW;
        continue;
      }

      var slices = [];
      for (var s = 0; s < cfg.STATES; s++) {
        var norm = (s / (cfg.STATES - 1)) - 0.5;
        slices.push({
          dx: cfg.BASE_AMP * (norm * 1.8 + dir * Math.abs(norm) * 0.6) * w,
          dy: cfg.BASE_AMP * Math.sin(norm * Math.PI * 2 + cfg.SEED) * 0.22 * w,
          op: (s === midIndex)
            ? (1 - w * 0.65)
            : (baseSideOpacity * Math.min(1, w * 1.4))
        });
      }

      columns.push({ index: c, x0: x0, colW: colW, slices: slices });
    }

    return {
      columns: columns,
      centerMinX: centerMinX,
      centerMaxX: centerMaxX
    };
  }

  global.NebulaShared = {
    DEFAULT_CONTENT: DEFAULT_CONTENT,
    HERO_LOGO_CFG: HERO_LOGO_CFG,
    HERO_VECTOR_PATHS: HERO_VECTOR_PATHS,
    getHeroVectorPreset: getHeroVectorPreset,
    getHeroLogoColumns: getHeroLogoColumns,
    sanitizeParsedJson: sanitizeParsedJson,
    t: t,
    isValidEmail: isValidEmail,
    isValidHexColor: isValidHexColor,
    safeHref: safeHref,
    safeMediaSrc: safeMediaSrc,
    initCustomTooltips: initCustomTooltips
  };
})(window);
