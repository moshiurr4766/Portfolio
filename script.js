document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("theme-toggle");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Toast Notification Helper
  ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Default: System Preference)
  ------------------------------------------------------------------------ */
  const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#070b14" : "#1E3A8A");
    }
  }

  // Follow system changes if user hasn't manually picked a theme
  colorSchemeQuery.addEventListener("change", (e) => {
    try {
      if (!localStorage.getItem("portfolio-theme")) {
        applyTheme(e.matches ? "dark" : "light");
      }
    } catch {
      applyTheme(e.matches ? "dark" : "light");
    }
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove("active");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (
        navLinks.classList.contains("active") &&
        !e.target.closest("#nav-links") &&
        !e.target.closest("#menu-toggle")
      ) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar & Header Elevation
  ------------------------------------------------------------------------ */
  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    if (header) {
      header.classList.toggle("scrolled", scrollTop > 16);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Active Section Highlighting
  ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => navObserver.observe(sec));

  /* ------------------------------------------------------------------------
     Hero Typing / Rotating Role Effect
  ------------------------------------------------------------------------ */
  const typingEl = document.getElementById("typing-text");
  const roles = [
    "Flutter Developer",
    "Cross-Platform App Builder",
    "Clean Architecture Enthusiast"
  ];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typingEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tickRole() {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx -= 1;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickRole, 320);
          return;
        }
        setTimeout(tickRole, 40);
      } else {
        charIdx += 1;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tickRole, 2000);
          return;
        }
        setTimeout(tickRole, 65);
      }
    }

    setTimeout(tickRole, 2200);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Skills Domain Filter Tabs
  ------------------------------------------------------------------------ */
  const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("[data-skill-group]");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");

      skillFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const group = card.getAttribute("data-skill-group");
        card.classList.toggle("is-hidden", filter !== "all" && group !== filter);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Projects Tech-Stack Filter Tabs
  ------------------------------------------------------------------------ */
  const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll("[data-project-tags]");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-project-filter");

      projectFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const tags = (card.getAttribute("data-project-tags") || "").split(/\s+/);
        card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
      });
    });
  });

  /* ------------------------------------------------------------------------
     Award Certificate Lightbox Modal
  ------------------------------------------------------------------------ */
  const modal = document.getElementById("award-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const awardImg = document.getElementById("award-img");
  const previewAwardBtn = document.getElementById("preview-award-btn");

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    previewAwardBtn?.focus();
  }

  awardImg?.addEventListener("click", openModal);
  previewAwardBtn?.addEventListener("click", openModal);
  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     Copy-to-Clipboard Contact Buttons
  ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast("Clipboard permission unavailable");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form (Formspree with Mailto Fallback)
  ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = contactForm.querySelector("#name").value.trim();
      const email = contactForm.querySelector("#email").value.trim();
      const subject = contactForm.querySelector("#subject").value.trim();
      const message = contactForm.querySelector("#message").value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please complete all fields before sending.";
        return;
      }

      const action = contactForm.getAttribute("action") || "";

      // If Formspree endpoint hasn't been configured yet, fall back cleanly to mailto
      if (action.includes("YOUR_FORMSPREE_ID")) {
        const mailtoUrl = `mailto:moshiurr675@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          `Hi Moshiur,\n\n${message}\n\nFrom: ${name} (${email})`
        )}`;
        window.location.href = mailtoUrl;
        formStatus.className = "form-status success";
        formStatus.textContent = "Opening your email client to send directly to moshiurr675@gmail.com.";
        contactForm.reset();
        return;
      }

      submitBtn.disabled = true;
      const btnText = submitBtn.querySelector("span");
      const originalLabel = btnText ? btnText.textContent : "Send Message";
      if (btnText) btnText.textContent = "Sending...";

      try {
        const res = await fetch(action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm)
        });

        if (res.ok) {
          formStatus.className = "form-status success";
          formStatus.textContent = "Thanks! Your message has been sent. I will get back to you soon.";
          contactForm.reset();
        } else {
          throw new Error("Form submission failed");
        }
      } catch {
        formStatus.className = "form-status error";
        formStatus.textContent = "Could not send via form right now. Please email moshiurr675@gmail.com directly.";
      } finally {
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = originalLabel;
      }
    });
  }
});
