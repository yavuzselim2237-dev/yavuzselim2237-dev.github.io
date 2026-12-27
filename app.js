(() => {
  "use strict";

  // 1. Dark / Light Theme Persistence
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("ys_portfolio_theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      const icon = themeBtn.querySelector(".theme-icon");
      if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
      themeBtn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    }
  }

  applyTheme(savedTheme || (prefersLight ? "light" : "dark"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("ys_portfolio_theme", next);
      } catch (_) {
        // Ignore storage errors in restricted browsing contexts
      }
    });
  }

  // 2. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Productized Services Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      serviceCards.forEach((card) => {
        const cat = card.getAttribute("data-cat");
        card.classList.toggle("hidden", target !== "all" && cat !== target);
      });
    });
  });

  // 4. Client-Side Copyable Markdown Project Brief Builder
  const briefForm = document.getElementById("briefForm");
  const briefStatus = document.getElementById("briefStatus");
  if (briefForm && briefStatus) {
    briefForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const svc = document.getElementById("briefService")?.value || "Automation Project";
      const systems = document.getElementById("briefSystems")?.value.trim() || "[List APIs / tools]";
      const goal = document.getElementById("briefGoal")?.value.trim() || "[Describe workflow bottleneck and target outcome]";

      const md = [
        "### Automation Project Brief",
        `- **Service Area:** ${svc}`,
        `- **Systems / APIs:** ${systems}`,
        `- **Problem & Target Outcome:** ${goal}`,
        "- **Preferred Mode:** Asynchronous written specification & fixed milestones",
      ].join("\n");

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(md);
          briefStatus.textContent = "Copied Markdown brief to clipboard.";
        } else {
          briefStatus.textContent = "Clipboard unavailable — copy manually from prompt.";
          window.prompt("Copy your Markdown project brief:", md);
        }
      } catch (_) {
        briefStatus.textContent = "Prepared brief — copy from dialog.";
        window.prompt("Copy your Markdown project brief:", md);
      }
    });
  }
})();
