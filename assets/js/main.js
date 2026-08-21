/* ==========================================================================
   HUK FUSION JAZZ — Site-wide logic
   Vanilla JS, no dependencies, no backend. Handles the nav, the animated
   hero background and the footer/about bits shared by every page. The
   track player itself lives in assets/js/jazz.js.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------ *
   * 1) NAV — mobile menu + close-on-click
   * ------------------------------------------------------------------ */
  const nav = document.getElementById("nav");
  const navBurger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");

  navBurger?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navBurger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navBurger?.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    nav.style.background = window.scrollY > 40 ? "rgba(11,11,20,0.8)" : "rgba(11,11,20,0.55)";
  }, { passive: true });

  /* ------------------------------------------------------------------ *
   * 2) HERO — animated moving background (canvas blobs)
   * Lightweight stand-in for a background video: soft, slow-drifting
   * gradient blobs in the brand colors (gold / purple / amber). Swap for
   * a <video> element in the markup if you'd rather use real footage —
   * this keeps working either way without any asset dependency.
   * ------------------------------------------------------------------ */
  (() => {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w, h, dpr;
    const blobs = [
      { color: "232,161,60", r: 0.42, x: 0.28, y: 0.35, vx: 0.00018, vy: 0.00014, t: 0 },
      { color: "123,47,247", r: 0.38, x: 0.7, y: 0.55, vx: -0.00015, vy: 0.0002, t: 100 },
      { color: "255,209,138", r: 0.3, x: 0.5, y: 0.75, vx: 0.0002, vy: -0.00016, t: 200 },
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#0b0b14";
      ctx.fillRect(0, 0, w, h);

      blobs.forEach((b) => {
        const cx = (b.x + Math.sin(time * b.vx + b.t) * 0.12) * w;
        const cy = (b.y + Math.cos(time * b.vy + b.t) * 0.12) * h;
        const r = b.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `rgba(${b.color},0.55)`);
        grad.addColorStop(1, `rgba(${b.color},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      if (!prefersReducedMotion) requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
    if (prefersReducedMotion) draw(0); // paint one static frame
  })();

  /* ------------------------------------------------------------------ *
   * 3) ABOUT — animated stat counters
   * ------------------------------------------------------------------ */
  const stats = document.querySelectorAll(".stat strong[data-count]");
  if (stats.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 900;
          const start = performance.now();
          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    stats.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------ *
   * 4) FOOTER — current year
   * ------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
