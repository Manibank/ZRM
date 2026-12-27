/**
 * Zeeshan Rice Mills (ZRM) — Cinematic GSAP, Canvas & EN/UR i18n Engine
 */
(function () {
  "use strict";

  const DATA = window.ZRM_DATA;
  const I18N = window.ZRM_I18N;
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.innerWidth < 680;
  const hasGSAP = () => typeof window.gsap !== "undefined";

  let currentLang = localStorage.getItem("zrm_lang") === "ur" ? "ur" : "en";
  const t = (path) => {
    const dict = I18N[currentLang] || I18N.en;
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), dict);
  };

  /* ========================================================================
     1. Reusable Grain Animation Engine + Extra Creativity Effects
     ======================================================================== */
  const trailParticles = [];

  const GrainEngine = {
    drawGrain(ctx, x, y, w, h, angle, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    resizeCanvas(canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { width: 0, height: 0 };
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { width: rect.width, height: rect.height };
    },

    /**
     * Sweeping rice-grain wave (used on page load & EN/UR language switch)
     */
    sweepWave() {
      const canvas = document.getElementById("grain-curtain-canvas");
      if (!canvas || prefersReducedMotion()) return;
      const ctx = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = isMobile() ? 95 : 210;
      const grains = Array.from({ length: count }, (_, i) => ({
        x: -Math.random() * 180,
        y: Math.random() * canvas.height,
        vx: 26 + Math.random() * 18,
        vy: (Math.random() - 0.5) * 4,
        w: 3 + Math.random() * 2,
        h: 7 + Math.random() * 3,
        angle: Math.random() * Math.PI,
        color: i % 3 === 0 ? "#E5BA53" : "#FAF8F3"
      }));

      let frame = 0;
      const step = () => {
        frame += 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const g of grains) {
          g.x += g.vx;
          g.y += g.vy;
          const alpha = Math.max(0, 1 - frame / 34);
          this.drawGrain(ctx, g.x, g.y, g.w, g.h, g.angle, g.color, alpha);
        }
        if (frame < 34) requestAnimationFrame(step);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
      };
      requestAnimationFrame(step);
    },

    curtainOpen() {
      const canvas = document.getElementById("grain-curtain-canvas");
      if (!canvas || prefersReducedMotion()) return;
      const ctx = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = isMobile() ? 80 : 180;
      const grains = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 4,
        vy: 11 + Math.random() * 14,
        w: 3 + Math.random() * 2,
        h: 7 + Math.random() * 3,
        angle: Math.random() * Math.PI,
        color: i % 3 === 0 ? "#E5BA53" : "#FAF8F3"
      }));

      let frame = 0;
      const step = () => {
        frame += 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = `rgba(11, 24, 17, ${Math.max(0, 0.78 - frame * 0.04)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (const g of grains) {
          g.x += g.vx;
          g.y += g.vy;
          this.drawGrain(ctx, g.x, g.y, g.w, g.h, g.angle, g.color, Math.max(0, 1 - frame / 24));
        }
        if (frame < 24) requestAnimationFrame(step);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
      };
      requestAnimationFrame(step);
    },

    curtainClose(targetUrl) {
      const canvas = document.getElementById("grain-curtain-canvas");
      if (!canvas || prefersReducedMotion()) {
        window.location.href = targetUrl;
        return;
      }
      const ctx = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = isMobile() ? 100 : 220;
      const grains = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height * 0.8,
        vy: 20 + Math.random() * 16,
        w: 3 + Math.random() * 2,
        h: 7 + Math.random() * 3,
        angle: Math.random() * Math.PI,
        color: i % 3 === 0 ? "#E5BA53" : "#FAF8F3"
      }));

      let frame = 0;
      const step = () => {
        frame += 1;
        ctx.fillStyle = `rgba(11, 24, 17, ${Math.min(0.92, frame * 0.06)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (const g of grains) {
          g.y += g.vy;
          this.drawGrain(ctx, g.x, g.y, g.w, g.h, g.angle, g.color, 0.95);
        }
        if (frame < 16) requestAnimationFrame(step);
        else window.location.href = targetUrl;
      };
      requestAnimationFrame(step);
    },

    /**
     * Global Grain Cursor Trail + Button Grain Ripple
     */
    initCursorTrailAndRipples() {
      if (prefersReducedMotion()) return;
      let canvas = document.getElementById("cursor-trail-canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "cursor-trail-canvas";
        canvas.setAttribute("aria-hidden", "true");
        document.body.appendChild(canvas);
      }
      const ctx = canvas.getContext("2d");
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      let lastSpawn = 0;
      window.addEventListener(
        "pointermove",
        (e) => {
          const now = performance.now();
          if (now - lastSpawn < (isMobile() ? 55 : 28)) return;
          lastSpawn = now;
          trailParticles.push({
            x: e.clientX,
            y: e.clientY,
            vx: (Math.random() - 0.5) * 1.2,
            vy: 0.6 + Math.random() * 1.1,
            w: 1.8,
            h: 4.2,
            angle: Math.random() * Math.PI,
            color: trailParticles.length % 2 === 0 ? "#E5BA53" : "#FAF8F3",
            life: 0.85
          });
          if (trailParticles.length > (isMobile() ? 25 : 55)) trailParticles.shift();
        },
        { passive: true }
      );

      document.addEventListener("click", (e) => {
        const btn = e.target.closest(".btn");
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;
        const count = isMobile() ? 12 : 20;
        for (let i = 0; i < count; i += 1) {
          const ang = (Math.PI * 2 * i) / count;
          const spd = 2.4 + Math.random() * 3.6;
          trailParticles.push({
            x: cx,
            y: cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            w: 2.2,
            h: 5,
            angle: ang,
            color: i % 2 === 0 ? "#E5BA53" : "#FFFFFF",
            life: 1
          });
        }
      });

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = trailParticles.length - 1; i >= 0; i -= 1) {
          const p = trailParticles[i];
          p.vy += 0.08;
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.032;
          if (p.life <= 0) trailParticles.splice(i, 1);
          else this.drawGrain(ctx, p.x, p.y, p.w, p.h, p.angle, p.color, p.life);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },

    /**
     * Drifting Husk & Birds across Hero Sky
     */
    initAmbientSky() {
      if (prefersReducedMotion()) return;
      const hero = document.querySelector(".cinematic-hero");
      if (!hero) return;
      let canvas = document.getElementById("ambient-sky-canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "ambient-sky-canvas";
        canvas.setAttribute("aria-hidden", "true");
        hero.appendChild(canvas);
      }
      const ctx = canvas.getContext("2d");
      let { width, height } = this.resizeCanvas(canvas);

      const husks = Array.from({ length: isMobile() ? 10 : 22 }, () => ({
        x: Math.random() * (width || 400),
        y: Math.random() * (height || 500),
        vx: 0.4 + Math.random() * 0.7,
        vy: -0.15 + Math.random() * 0.35,
        angle: Math.random() * Math.PI
      }));

      const birds = Array.from({ length: isMobile() ? 2 : 4 }, (_, i) => ({
        x: -40 - i * 110,
        y: 65 + i * 32,
        vx: 0.75 + i * 0.12,
        wing: i * 1.4
      }));

      window.addEventListener("resize", () => {
        const d = this.resizeCanvas(canvas);
        width = d.width;
        height = d.height;
      });

      const tick = () => {
        if (!width || !height) {
          requestAnimationFrame(tick);
          return;
        }
        ctx.clearRect(0, 0, width, height);

        for (const h of husks) {
          h.x += h.vx;
          h.y += h.vy;
          h.angle += 0.015;
          if (h.x > width + 10) h.x = -10;
          if (h.y < -10) h.y = height + 10;
          if (h.y > height + 10) h.y = -10;
          this.drawGrain(ctx, h.x, h.y, 1.4, 3.8, h.angle, "#F3DFAD", 0.42);
        }

        ctx.strokeStyle = "rgba(250, 248, 243, 0.55)";
        ctx.lineWidth = 1.5;
        for (const b of birds) {
          b.x += b.vx;
          b.wing += 0.09;
          if (b.x > width + 40) b.x = -40;
          const flap = Math.sin(b.wing) * 4;
          ctx.beginPath();
          ctx.moveTo(b.x - 9, b.y + flap);
          ctx.quadraticCurveTo(b.x - 4, b.y - 4, b.x, b.y);
          ctx.quadraticCurveTo(b.x + 4, b.y - 4, b.x + 9, b.y + flap);
          ctx.stroke();
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },

    initHeroStorm(canvas, host) {
      if (!canvas || !host || prefersReducedMotion()) return;
      const ctx = canvas.getContext("2d");
      let { width, height } = this.resizeCanvas(canvas);

      const count = isMobile() ? 85 : 220;
      const palette = ["#FFFFFF", "#FAF8F3", "#F3DFAD", "#E5BA53"];
      const grains = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * (width || 400),
        y: Math.random() * (height || 600),
        vx: (Math.random() - 0.5) * 0.6,
        vy: 1.1 + Math.random() * 1.9,
        w: 2.1 + Math.random() * 1.4,
        h: 5.2 + Math.random() * 2.6,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.04,
        color: palette[i % palette.length],
        alpha: 0.6 + Math.random() * 0.35
      }));

      const bursts = [];
      const pointer = { x: -9999, y: -9999, active: false };
      const setPointer = (cx, cy) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = cx - rect.left;
        pointer.y = cy - rect.top;
        pointer.active = true;
      };

      host.addEventListener("pointermove", (e) => setPointer(e.clientX, e.clientY), { passive: true });
      host.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      host.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });

      host.addEventListener("pointerdown", (e) => {
        if (e.target.closest("a, button")) return;
        const rect = canvas.getBoundingClientRect();
        const bx = e.clientX - rect.left;
        const by = e.clientY - rect.top;
        const burstCount = isMobile() ? 24 : 44;
        for (let i = 0; i < burstCount; i += 1) {
          const ang = (Math.PI * 2 * i) / burstCount + Math.random() * 0.25;
          const spd = 3.5 + Math.random() * 6.5;
          bursts.push({
            x: bx, y: by,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 1.5,
            w: 2.5, h: 6, angle: ang,
            color: i % 2 === 0 ? "#E5BA53" : "#FFFFFF",
            life: 1
          });
        }
      });

      window.addEventListener("resize", () => {
        const d = this.resizeCanvas(canvas);
        width = d.width;
        height = d.height;
      });

      const tick = () => {
        if (!width || !height) {
          requestAnimationFrame(tick);
          return;
        }
        ctx.clearRect(0, 0, width, height);
        const radius = isMobile() ? 95 : 135;

        for (const g of grains) {
          if (pointer.active) {
            const dx = g.x - pointer.x;
            const dy = g.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius && dist > 0.1) {
              const force = ((radius - dist) / radius) * 4.2;
              g.vx += (dx / dist) * force;
              g.vy += (dy / dist) * force * 0.8;
            }
          }
          g.vx *= 0.93;
          g.vy = g.vy * 0.96 + 0.08;
          g.x += g.vx;
          g.y += g.vy;
          g.angle += g.spin;

          if (g.y > height + 16) {
            g.y = -12;
            g.x = Math.random() * width;
            g.vy = 1.2 + Math.random() * 1.8;
          }
          if (g.x < -16) g.x = width + 12;
          if (g.x > width + 16) g.x = -12;

          this.drawGrain(ctx, g.x, g.y, g.w, g.h, g.angle, g.color, g.alpha);
        }

        for (let i = bursts.length - 1; i >= 0; i -= 1) {
          const b = bursts[i];
          b.vy += 0.18;
          b.x += b.vx;
          b.y += b.vy;
          b.life -= 0.022;
          if (b.life <= 0) bursts.splice(i, 1);
          else this.drawGrain(ctx, b.x, b.y, b.w, b.h, b.angle, b.color, b.life);
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },

    pourIntoPile(canvas, category) {
      if (!canvas || prefersReducedMotion()) return;
      const ctx = canvas.getContext("2d");
      const { width, height } = this.resizeCanvas(canvas);
      if (!width || !height) return;

      const colors =
        category === "coloured"
          ? ["#E5BA53", "#C9962B", "#F3DFAD"]
          : category === "byproduct"
          ? ["#D9C39E", "#BFA882", "#F3DFAD"]
          : ["#FFFFFF", "#FAF8F3", "#F3DFAD"];

      const count = isMobile() ? 50 : 80;
      const stream = Array.from({ length: count }, (_, i) => ({
        x: width * 0.44 + (Math.random() - 0.5) * 18,
        y: height * 0.34 - Math.random() * 45,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.5 + Math.random() * 3,
        angle: Math.random() * Math.PI,
        color: colors[i % colors.length],
        settled: false
      }));

      const pileHeights = new Array(Math.ceil(width / 6)).fill(0);
      if (canvas._pourAnim) cancelAnimationFrame(canvas._pourAnim);

      let frames = 0;
      const step = () => {
        frames += 1;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < pileHeights.length; i += 1) {
          if (pileHeights[i] > 0) {
            ctx.fillStyle = colors[i % colors.length];
            ctx.beginPath();
            ctx.arc(i * 6 + 3, height - pileHeights[i] * 0.5, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        for (const g of stream) {
          if (!g.settled) {
            g.vy += 0.28;
            g.x += g.vx;
            g.y += g.vy;
            g.angle += 0.1;
            const bin = Math.max(0, Math.min(pileHeights.length - 1, Math.floor(g.x / 6)));
            const floorY = height - 6 - pileHeights[bin];
            if (g.y >= floorY) {
              g.y = floorY;
              g.settled = true;
              pileHeights[bin] = Math.min(34, pileHeights[bin] + 2.4);
            }
          }
          this.drawGrain(ctx, g.x, g.y, 2.2, 4.8, g.angle, g.color, 0.95);
        }
        if (frames < 110) canvas._pourAnim = requestAnimationFrame(step);
      };
      canvas._pourAnim = requestAnimationFrame(step);
    },

    gatherText(canvas, text) {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const { width, height } = this.resizeCanvas(canvas);
      if (!width || !height) return;

      if (prefersReducedMotion()) {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "#FAF8F3";
        ctx.font = "700 32px Fraunces, Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, width / 2, height / 2);
        return;
      }

      const off = document.createElement("canvas");
      off.width = Math.round(width);
      off.height = Math.round(height);
      const octx = off.getContext("2d");
      const fontSize = Math.min(44, Math.max(26, Math.round(width / 8.5)));
      octx.fillStyle = "#FFFFFF";
      octx.font = `700 ${fontSize}px Fraunces, 'Noto Nastaliq Urdu', Georgia, serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(text, off.width / 2, off.height / 2);

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const step = isMobile() ? 5 : 4;
      const targets = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (img[(y * off.width + x) * 4 + 3] > 128) targets.push({ x, y });
        }
      }

      const maxP = isMobile() ? 150 : 280;
      const stride = Math.max(1, Math.floor(targets.length / maxP));
      const grains = [];
      for (let i = 0; i < targets.length; i += stride) {
        const pt = targets[i];
        grains.push({
          x: Math.random() * width,
          y: Math.random() * height,
          tx: pt.x,
          ty: pt.y,
          angle: Math.random() * Math.PI,
          color: i % 4 === 0 ? "#E5BA53" : "#FAF8F3"
        });
      }

      let frame = 0;
      const animate = () => {
        frame += 1;
        ctx.clearRect(0, 0, width, height);
        for (const g of grains) {
          g.x += (g.tx - g.x) * 0.13;
          g.y += (g.ty - g.y) * 0.13;
          g.angle += (0.15 - g.angle) * 0.1;
          this.drawGrain(ctx, g.x, g.y, 1.9, 3.3, g.angle, g.color, 0.96);
        }
        if (frame < 70) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  };

  window.GrainEngine = GrainEngine;

  /* ========================================================================
     2. i18n Application & Language Switcher ("EN | اردو")
     ======================================================================== */
  function animateWordReveals() {
    document.querySelectorAll("[data-word-reveal]").forEach((el) => {
      const raw = el.dataset.rawText || el.textContent.trim();
      el.dataset.rawText = raw;
      const words = raw.split(/\s+/);
      el.innerHTML = words
        .map((w) => `<span class="word-reveal"><span>${w}</span></span>`)
        .join(" ");

      if (hasGSAP() && !prefersReducedMotion()) {
        window.gsap.from(el.querySelectorAll(".word-reveal > span"), {
          yPercent: 110,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform"
        });
      }
    });
  }

  function applyLanguage(lang, withWave) {
    currentLang = lang === "ur" ? "ur" : "en";
    localStorage.setItem("zrm_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ur" ? "rtl" : "ltr";

    if (withWave) GrainEngine.sweepWave();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val !== null) {
        if (el.hasAttribute("data-word-reveal")) el.dataset.rawText = val;
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val !== null) el.placeholder = val;
    });

    document.querySelectorAll(".lang-toggle").forEach((btn) => {
      btn.innerHTML =
        currentLang === "ur"
          ? '<span>EN</span> | <span class="active-lang">اردو</span>'
          : '<span class="active-lang">EN</span> | <span>اردو</span>';
    });

    animateWordReveals();

    const page = document.body.dataset.page;
    if (page === "products" && window._zrmRenderProducts) window._zrmRenderProducts();
    if (page === "contact" && window._zrmRefreshContactI18n) window._zrmRefreshContactI18n();
    if (page === "mill-delivery" && window._zrmUpdateMillScroll) window._zrmUpdateMillScroll();

    if (window.ScrollTrigger) {
      setTimeout(() => window.ScrollTrigger.refresh(), 80);
    }
  }

  /* ========================================================================
     3. Shared Navigation, Page Transitions, 3D Tilt & GSAP Scroll Motion
     ======================================================================== */
  function initNavAndTransitions() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-site-nav]");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }

    document.querySelectorAll(".lang-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "ur" : "en", true);
      });
    });

    GrainEngine.curtainOpen();

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("tel:") ||
        link.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }
      e.preventDefault();
      GrainEngine.curtainClose(href);
    });
  }

  function initTiltCards() {
    if (prefersReducedMotion()) return;
    document.querySelectorAll(".tilt-card, .sack-card").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      const applyTilt = (clientX, clientY) => {
        const rect = card.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * 14;
        const rotX = (0.5 - y) * 14;
        card.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.02)`;
        card.classList.add("is-tilting");
      };
      const resetTilt = () => {
        card.style.transform = "";
        card.classList.remove("is-tilting");
      };
      card.addEventListener("pointermove", (e) => applyTilt(e.clientX, e.clientY), { passive: true });
      card.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) applyTilt(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      card.addEventListener("pointerleave", resetTilt);
      card.addEventListener("touchend", resetTilt);
    });
  }

  function initGSAPMotion() {
    if (!hasGSAP() || prefersReducedMotion()) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    document.querySelectorAll("[data-parallax]").forEach((layer) => {
      const speed = parseFloat(layer.dataset.parallax) || 0.22;
      if (!window.ScrollTrigger) return;
      gsap.to(layer, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: layer.parentElement,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    });

    if (window.ScrollTrigger) {
      document.querySelectorAll("[data-slide]").forEach((el) => {
        const dir = el.dataset.slide === "right" ? 70 : -70;
        gsap.fromTo(
          el,
          { x: dir, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      const flyCards = document.querySelectorAll("[data-fly-card]");
      if (flyCards.length) {
        gsap.fromTo(
          flyCards,
          { y: 70, scale: 0.9, rotation: -3, opacity: 0 },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: flyCards[0].parentElement,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      }

      // Fact-only counters (4,500 / 4,000 / 3,650)
      document.querySelectorAll("[data-count-target]").forEach((el) => {
        const target = parseInt(el.dataset.countTarget, 10);
        if (!target) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString("en-PK");
          }
        });
      });
    }
  }

  /* ========================================================================
     4. Page Initializers
     ======================================================================== */
  function initHome() {
    const canvas = document.getElementById("hero-grain-canvas");
    const hero = document.querySelector(".cinematic-hero");
    GrainEngine.initHeroStorm(canvas, hero);
  }

  function initAbout() {
    const stage = document.getElementById("about-layers-stage");
    const stalkRow = document.getElementById("paddy-foreground-stalks");
    if (!stage || !stalkRow) return;

    const count = isMobile() ? 18 : 34;
    const svg =
      '<svg viewBox="0 0 20 150" width="100%" height="100%" aria-hidden="true">' +
      '<path d="M10 150 Q11 80 9 14" stroke="#E5BA53" stroke-width="2.6" fill="none"/>' +
      '<path d="M10 105 Q2 80 1 60" stroke="#95D5B2" stroke-width="2" fill="none"/>' +
      '<path d="M10 85 Q18 65 19 44" stroke="#95D5B2" stroke-width="2" fill="none"/>' +
      '<ellipse cx="8" cy="14" rx="3" ry="6" transform="rotate(-18 8 14)" fill="#F3DFAD"/>' +
      '<ellipse cx="12" cy="22" rx="3" ry="5.5" transform="rotate(18 12 22)" fill="#E5BA53"/>' +
      "</svg>";

    stalkRow.innerHTML = Array.from({ length: count }, () => `<div class="bend-stalk">${svg}</div>`).join("");
    if (prefersReducedMotion()) return;

    const bendToward = (clientX) => {
      const stalks = stalkRow.children;
      for (let i = 0; i < stalks.length; i += 1) {
        const rect = stalks[i].getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const clamped = Math.max(-24, Math.min(24, (clientX - cx) * 0.12));
        stalks[i].style.setProperty("--bend", `${clamped.toFixed(1)}deg`);
      }
    };
    stage.addEventListener("pointermove", (e) => bendToward(e.clientX), { passive: true });
    stage.addEventListener("touchmove", (e) => {
      if (e.touches && e.touches[0]) bendToward(e.touches[0].clientX);
    }, { passive: true });
    stage.addEventListener("pointerleave", () => {
      for (const s of stalkRow.children) s.style.setProperty("--bend", "0deg");
    });
  }

  function initProducts() {
    const showcase = document.getElementById("products-showcase");
    const grid = document.getElementById("products-grid");
    if (!showcase || !grid || !DATA) return;

    let activeFilter = "all";

    const renderSacks = () => {
      const items =
        activeFilter === "all"
          ? DATA.products
          : DATA.products.filter((p) => p.category === activeFilter);

      grid.innerHTML = items
        .map((p) => {
          const isAsk = p.pricePer40Kg === null;
          const localized = (t("products.items") && t("products.items")[p.id]) || {};
          const name = localized.name || p.name;
          const desc = localized.desc || p.description;
          const priceDisp = localized.price || p.priceDisplay;
          const sampleLabel = t("common.sampleImage") || "Sample image";
          const tapHint = t("products.tapHint") || "Tap sack to pour grains & reveal price";
          const quoteBtnText = t("common.getAQuote") || "Get a Quote";
          const sackColor =
            p.category === "coloured" ? "#C99652" : p.category === "byproduct" ? "#BFA882" : "#E5D3B3";

          return `
          <article class="sack-card" data-id="${p.id}" data-category="${p.category}" tabindex="0" aria-label="${name}">
            <div class="sack-visual-stage">
              <canvas class="sack-pour-canvas" aria-hidden="true"></canvas>
              <div class="sack-bundle" aria-hidden="true">
                <svg viewBox="0 0 120 140" width="128" height="146">
                  <path d="M35 20 Q60 8 85 20 L78 36 L42 36 Z" fill="#B59B74"/>
                  <rect x="38" y="32" width="44" height="6" rx="3" fill="#A67416"/>
                  <path d="M25 40 Q14 90 24 128 Q60 138 96 128 Q106 90 95 40 Z" fill="${sackColor}" stroke="#8C7350" stroke-width="2"/>
                  <text x="60" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="#1B4332">ZRM</text>
                  <text x="60" y="105" text-anchor="middle" font-size="9" font-weight="700" fill="#4A5D52">40 KG</text>
                </svg>
              </div>
              <div class="sack-photo-thumb">
                <img src="${p.image}" alt="${name}" loading="lazy" width="140" height="105">
              </div>
              <span class="sample-badge" style="position:absolute;bottom:8px;left:8px;z-index:3;">${sampleLabel}</span>
            </div>

            <h3>${name}</h3>
            <p style="margin:0;opacity:0.85;font-size:0.92rem;">${desc}</p>
            <div style="font-size:0.82rem;color:var(--showcase-accent);font-weight:700;">${tapHint}</div>

            <div class="price-slide-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                <span class="price-tag ${isAsk ? "ask" : ""}"><span class="ltr-num">${priceDisp}</span></span>
                <a href="contact.html?product=${encodeURIComponent(p.id)}" class="btn btn-gold btn-sm" data-quote-link>${quoteBtnText}</a>
              </div>
            </div>
          </article>
        `;
        })
        .join("");

      initTiltCards();

      grid.querySelectorAll(".sack-card").forEach((card) => {
        const triggerPour = () => {
          card.classList.add("is-pouring");
          GrainEngine.pourIntoPile(card.querySelector(".sack-pour-canvas"), card.dataset.category);
        };
        card.addEventListener("click", (e) => {
          if (e.target.closest("[data-quote-link]")) return;
          triggerPour();
        });
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            if (e.target.closest("[data-quote-link]")) return;
            e.preventDefault();
            triggerPour();
          }
        });
      });
    };

    window._zrmRenderProducts = renderSacks;

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeFilter = btn.dataset.filter;
        showcase.classList.remove("theme-white", "theme-coloured", "theme-byproduct");
        if (activeFilter === "coloured") showcase.classList.add("theme-coloured");
        else if (activeFilter === "byproduct") showcase.classList.add("theme-byproduct");
        else showcase.classList.add("theme-white");

        renderSacks();
        if (hasGSAP() && !prefersReducedMotion()) {
          window.gsap.from(".sack-card", { scale: 0.92, opacity: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" });
        }
      });
    });

    renderSacks();
  }

  function initMillDelivery() {
    const pinSection = document.getElementById("mill-scroll-pin");
    const track = document.getElementById("mill-track");
    const progress = document.getElementById("mill-progress-fill");
    if (!pinSection || !track) return;

    const updateHorizontal = () => {
      if (prefersReducedMotion()) return;
      const rect = pinSection.getBoundingClientRect();
      const totalScrollable = pinSection.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const scrolled = Math.max(0, Math.min(totalScrollable, -rect.top));
      const ratio = scrolled / totalScrollable;
      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 40);
      track.style.transform = `translate3d(${-(ratio * maxTranslate)}px, 0, 0)`;
      if (progress) progress.style.width = `${(ratio * 100).toFixed(1)}%`;
    };

    window._zrmUpdateMillScroll = updateHorizontal;
    window.addEventListener("scroll", () => requestAnimationFrame(updateHorizontal), { passive: true });
    window.addEventListener("resize", updateHorizontal);
    updateHorizontal();
  }

  function initContact() {
    const form = document.getElementById("quote-form");
    const track = document.getElementById("quote-steps-track");
    const dots = document.querySelectorAll(".step-dot");
    const productSelect = document.getElementById("quote-product");
    const qtyInput = document.getElementById("quote-qty");
    const cityInput = document.getElementById("quote-city");
    const nameInput = document.getElementById("quote-name");
    const estimateAmountEl = document.getElementById("estimate-amount");
    const estimateNoteEl = document.getElementById("estimate-note");
    const thankyouStage = document.getElementById("thankyou-stage");
    const gatherCanvas = document.getElementById("gather-canvas");
    const thankyouInstr = document.getElementById("thankyou-instruction");

    let currentStep = 0;
    const goToStep = (step) => {
      currentStep = Math.max(0, Math.min(2, step));
      if (track) track.style.transform = `translateX(-${currentStep * 33.3333}%)`;
      dots.forEach((d, idx) => d.classList.toggle("is-active", idx <= currentStep));
    };

    document.querySelectorAll("[data-next-step]").forEach((b) =>
      b.addEventListener("click", () => goToStep(currentStep + 1))
    );
    document.querySelectorAll("[data-prev-step]").forEach((b) =>
      b.addEventListener("click", () => goToStep(currentStep - 1))
    );

    const populateProducts = () => {
      if (!productSelect || !DATA) return;
      const prev = productSelect.value;
      const itemsMap = t("products.items") || {};
      productSelect.innerHTML = DATA.products
        .map((p) => {
          const loc = itemsMap[p.id] || {};
          return `<option value="${p.id}">${loc.name || p.name} — ${loc.price || p.priceDisplay}</option>`;
        })
        .join("");

      const params = new URLSearchParams(window.location.search);
      const req = params.get("product");
      if (prev && DATA.products.some((p) => p.id === prev)) productSelect.value = prev;
      else if (req && DATA.products.some((p) => p.id === req)) productSelect.value = req;
    };

    const getSelected = () =>
      DATA.products.find((p) => p.id === productSelect.value) || DATA.products[0];

    let displayedAmount = 0;
    const animateEstimateCount = (target) => {
      if (!estimateAmountEl) return;
      if (prefersReducedMotion()) {
        displayedAmount = target;
        estimateAmountEl.textContent = `PKR ${target.toLocaleString("en-PK")}`;
        return;
      }
      const start = displayedAmount;
      const startTime = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - startTime) / 360);
        const val = Math.round(start + (target - start) * p);
        estimateAmountEl.textContent = `PKR ${val.toLocaleString("en-PK")}`;
        if (p < 1) requestAnimationFrame(tick);
        else displayedAmount = target;
      };
      requestAnimationFrame(tick);
    };

    const updateEstimate = () => {
      if (!productSelect || !qtyInput) return null;
      const product = getSelected();
      const qty = parseFloat(qtyInput.value);

      if (product.pricePer40Kg === null) {
        estimateAmountEl.textContent = t("common.askForPrice") || "Ask for price";
        estimateNoteEl.textContent = t("contact.estAskNote") || "Rate & truck delivery charges confirmed on WhatsApp.";
        return null;
      }
      if (!qty || qty <= 0) {
        estimateAmountEl.textContent = `PKR ${product.pricePer40Kg.toLocaleString("en-PK")} / 40 kg`;
        estimateNoteEl.textContent = t("contact.estEnterQty") || "Enter quantity in kg for estimate, delivery not included.";
        return null;
      }
      const est = Math.round((qty / 40) * product.pricePer40Kg);
      animateEstimateCount(est);
      estimateNoteEl.textContent = `${qty} kg / 40 × PKR ${product.pricePer40Kg.toLocaleString("en-PK")} — ${t("contact.estFormula") || "estimate, delivery not included."}`;
      return est;
    };

    window._zrmRefreshContactI18n = () => {
      populateProducts();
      updateEstimate();
    };

    populateProducts();
    if (productSelect && qtyInput) {
      productSelect.addEventListener("change", updateEstimate);
      qtyInput.addEventListener("input", updateEstimate);
      updateEstimate();
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const product = getSelected();
        const locProd = (t("products.items") && t("products.items")[product.id]) || {};
        const prodName = locProd.name || product.name;
        const qty = parseFloat(qtyInput.value) || 0;
        const city = (cityInput.value || "").trim();
        const name = (nameInput.value || "").trim();
        const est = updateEstimate();

        const priceLine =
          est !== null
            ? `${t("contact.waEst")}: PKR ${est.toLocaleString("en-PK")} (${t("contact.estFormula")})`
            : `${t("contact.waPrice")}: ${t("common.askForPrice")}`;

        const msg = [
          t("contact.waGreeting"),
          t("contact.waIntro"),
          `- ${t("contact.waProduct")}: ${prodName}`,
          `- ${t("contact.waQty")}: ${qty} kg`,
          `- ${priceLine}`,
          `- ${t("contact.waCity")}: ${city}`,
          `- ${t("contact.waName")}: ${name}`,
          t("contact.waFooter")
        ].join("\n");

        window.open(`${DATA.business.whatsappUrl}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");

        if (thankyouStage) {
          thankyouStage.classList.add("is-active");
          if (gatherCanvas) GrainEngine.gatherText(gatherCanvas, t("contact.thankYouCanvas") || "Thank you");
          if (thankyouInstr) {
            thankyouInstr.classList.remove("is-shown");
            setTimeout(() => thankyouInstr.classList.add("is-shown"), prefersReducedMotion() ? 10 : 850);
          }
        }
      });
    }

    const copyBtn = document.getElementById("copy-number-btn");
    if (copyBtn && DATA) {
      copyBtn.addEventListener("click", async () => {
        const num = DATA.business.phoneDisplay;
        try {
          await navigator.clipboard.writeText(num);
        } catch (_) {
          const tmp = document.createElement("input");
          tmp.value = num;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          tmp.remove();
        }
        copyBtn.textContent = t("contact.copiedBtn") || ("Copied: " + num);
        setTimeout(() => { copyBtn.textContent = t("contact.copyBtn") || "Copy Number"; }, 2200);
      });
    }

    const mapEl = document.getElementById("zrm-map");
    if (mapEl && typeof window.L !== "undefined" && DATA) {
      const { lat, lng } = DATA.business.coordinates;
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const map = window.L.map("zrm-map", {
        center: [lat, lng],
        zoom: 14,
        scrollWheelZoom: false,
        dragging: !isTouch,
        tap: false
      });

      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      const pinIcon = window.L.divIcon({
        className: "zrm-pin-wrapper",
        html: '<div class="zrm-pin-drop" style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:#1B4332;border:3px solid #E5BA53;box-shadow:0 4px 10px rgba(0,0,0,0.3);"></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 28]
      });

      window.L.marker([lat, lng], { icon: pinIcon })
        .addTo(map)
        .bindPopup(`<strong>${DATA.business.name}</strong><br>${DATA.business.address}`);

      const truckIcon = window.L.divIcon({
        className: "zrm-truck-marker",
        html: "🚚",
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const start = [lat - 0.0045, lng - 0.0065];
      const end = [lat - 0.0005, lng - 0.0008];
      const truck = window.L.marker(start, { icon: truckIcon, interactive: false }).addTo(map);

      if (!prefersReducedMotion()) {
        let stepT = 0;
        setInterval(() => {
          stepT = (stepT + 0.015) % 1;
          truck.setLatLng([start[0] + (end[0] - start[0]) * stepT, start[1] + (end[1] - start[1]) * stepT]);
        }, 80);
      }

      const panToggle = document.getElementById("map-pan-toggle");
      if (panToggle) {
        if (!isTouch) panToggle.style.display = "none";
        else {
          panToggle.addEventListener("click", () => {
            if (map.dragging.enabled()) {
              map.dragging.disable();
              panToggle.textContent = t("contact.unlockPan") || "Unlock Map Pan";
            } else {
              map.dragging.enable();
              panToggle.textContent = t("contact.lockPan") || "Lock Map Pan";
            }
          });
        }
      }
    }
  }

  /* ========================================================================
     5. Boot
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initNavAndTransitions();
    initTiltCards();
    initGSAPMotion();
    GrainEngine.initAmbientSky();
    GrainEngine.initCursorTrailAndRipples();

    const page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "about") initAbout();
    if (page === "products") initProducts();
    if (page === "mill-delivery") initMillDelivery();
    if (page === "contact") initContact();

    applyLanguage(currentLang, false);
  });
})();
