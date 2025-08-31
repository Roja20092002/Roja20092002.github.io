// script.js — cleaned & consolidated

(() => {
  // Helpers
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ================================
  // Theme Toggle
  // ================================
  const toggleBtn = $("#toggleTheme");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    });
  }

  // ================================
  // Navbar Active Link on Scroll (throttled)
  // ================================
  const sections = $$("section");
  const navLinks = $$(".nav-link");
  const nav = $(".navbar.fixed-top");
  const navHeight = nav ? nav.getBoundingClientRect().height : 0;

  const updateActiveLink = () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - navHeight - 100;
      if (window.scrollY >= top) current = section.id || "";
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveLink();
        toggleBackToTop(); // also throttled
        ticking = false;
      });
      ticking = true;
    }
  });
  // Run once on load
  updateActiveLink();

  // ================================
  // Easter Egg (safe-guarded)
  // ================================
  const eggBtn = $("#easterEgg");
  const eggMsg = $("#easterMessage");
  if (eggBtn && eggMsg) {
    eggBtn.addEventListener("click", () => {
      eggMsg.style.display = "block";
    });
  }

  // ================================
  // Back to Top Button
  // ================================
  const backToTop = $("#backToTop");
  const toggleBackToTop = () => {
    if (!backToTop) return;
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  };
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    toggleBackToTop();
  }

  // ================================
  // Reveal on Scroll (generic .reveal)
  // ================================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  // Footer reveal (if .footer exists)
  const footer = $(".footer");
  if (footer) revealObserver.observe(footer);

// ================================
// Projects: Flip + Reveal
// ================================
const projectCards = $$(".project-card");

// Reveal animation
projectCards.forEach((card) => revealObserver.observe(card));

// Prevent flip when clicking buttons/links inside a card
const stopFlipSelectors = [".btn-outline", "a", "button"];
stopFlipSelectors.forEach((sel) => {
  $$( `.project-card ${sel}` ).forEach((el) => {
    el.addEventListener("click", (e) => e.stopPropagation());
  });
});

// Flip toggle (card stays flipped until page reload)
projectCards.forEach((card) => {
  // Accessibility
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-expanded", "false");

  const toggleFlip = () => {
    card.classList.toggle("flipped");
    card.setAttribute(
      "aria-expanded",
      card.classList.contains("flipped") ? "true" : "false"
    );
  };

  // Mouse click
  card.addEventListener("click", toggleFlip);

  // Keyboard flip (Enter/Space)
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });
});

  // ================================
  // PDF Openers
  // ================================
  // Support: data-open-pdf attribute on any button/link inside cards
  $$("[data-open-pdf]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const url = el.getAttribute("data-open-pdf");
      if (url) window.open(url, "_blank", "noopener");
    });
  });

  // Backward compatibility for a single #viewPaperBtn (if present)
  const legacyBtn = $("#viewPaperBtn");
  if (legacyBtn) {
    legacyBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      window.open("https://example.com/your-research-paper.pdf", "_blank", "noopener");
    });
  }
})();
(function () {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;

      // Hide when scrolling down (past 50px), show when scrolling up
      if (y > lastY && y > 50) {
        nav.classList.add('navbar--hidden');
      } else {
        nav.classList.remove('navbar--hidden');
      }

      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  })();
