document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const data = window.PORTFOLIO_DATA || { publishedApps: [], projects: [] };

  /* ------------------------------------------------------------------------
     1. Render Published Apps & Projects from js/data.js
  ------------------------------------------------------------------------ */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderBadges(items) {
    const list = createEl("div", "badge-list");
    items.forEach((item) => {
      list.appendChild(createEl("span", "badge", item));
    });
    return list;
  }

  const appsGrid = document.getElementById("published-apps-grid");
  if (appsGrid) {
    data.publishedApps.forEach((app) => {
      const card = createEl("article", "card app-card reveal");

      const top = createEl("div", "app-card-top");
      const pill = createEl("span", "live-pill");
      pill.appendChild(createEl("span", "live-dot"));
      pill.appendChild(document.createTextNode("Live on Google Play"));
      top.appendChild(pill);
      top.appendChild(createEl("span", "meta-period", app.period));

      const title = createEl("h3", "", app.title);
      const company = createEl("p", "app-company", app.company);
      const desc = createEl("p", "app-desc", app.description);
      const stack = renderBadges(app.stack);

      const actions = createEl("div", "card-actions");
      const link = createEl("a", "btn btn-primary btn-sm", "View on Google Play");
      link.href = app.playStoreUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);

      card.append(top, title, company, desc, stack, actions);
      appsGrid.appendChild(card);
    });
  }

  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    data.projects.forEach((project) => {
      const card = createEl("article", "card project-card reveal");

      const media = createEl("div", "project-media");
      if (project.image) {
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = `${project.title} screenshot`;
        img.loading = "lazy";
        media.appendChild(img);
      } else {
        const placeholder = createEl("div", "project-placeholder");
        placeholder.appendChild(createEl("span", "", project.tag));
        placeholder.appendChild(createEl("strong", "", project.title));
        media.appendChild(placeholder);
      }

      const body = createEl("div", "project-body");
      body.appendChild(createEl("span", "project-tag", project.tag));
      body.appendChild(createEl("h3", "", project.title));
      body.appendChild(createEl("p", "", project.description));
      body.appendChild(renderBadges(project.stack));

      const actions = createEl("div", "card-actions");
      if (project.live) {
        const liveBtn = createEl("a", "btn btn-primary btn-sm", "Live Demo");
        liveBtn.href = project.live;
        liveBtn.target = "_blank";
        liveBtn.rel = "noopener noreferrer";
        actions.appendChild(liveBtn);
      }
      if (project.github) {
        const ghBtn = createEl("a", "btn btn-secondary btn-sm", "GitHub");
        ghBtn.href = project.github;
        ghBtn.target = "_blank";
        ghBtn.rel = "noopener noreferrer";
        actions.appendChild(ghBtn);
      }
      body.appendChild(actions);

      card.append(media, body);
      projectsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Light by default, remembers user choice)
  ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage errors
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Hamburger Menu & Active Nav Highlight
  ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (e) => {
      if (
        navLinks.classList.contains("open") &&
        !e.target.closest("#nav-links") &&
        !e.target.closest("#menu-toggle")
      ) {
        closeMenu();
      }
    });
  }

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
  sections.forEach((section) => navObserver.observe(section));

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal (respects prefers-reduced-motion)
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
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
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Award Certificate Lightbox Modal
  ------------------------------------------------------------------------ */
  const modal = document.getElementById("award-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const awardThumb = document.getElementById("award-thumb");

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
  }

  awardThumb?.addEventListener("click", openModal);
  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeModal();
    }
  });
});
