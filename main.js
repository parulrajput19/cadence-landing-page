/**
 * Cadence Landing Page — Vanilla JavaScript Interactivity
 *
 * All modules run after DOMContentLoaded and guard against missing nodes
 * so every enhancement degrades gracefully.
 */
(function () {
  "use strict";

  const DESKTOP_BREAKPOINT = 768;

  /**
   * 1. Mobile Navigation Drawer
   * Manages accessible toggle state, outside-click dismissal, Escape key
   * handling, and automatic cleanup if the viewport widens to desktop.
   */
  function initMobileNav() {
    const header = document.querySelector(".site-header");
    const toggleBtn = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-navigation");

    if (!header || !toggleBtn || !nav) return;

    function setMenuState(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      nav.classList.toggle("is-open", isOpen);
    }

    toggleBtn.addEventListener("click", function () {
      const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    // Close drawer automatically after selecting any navigation link or CTA
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < DESKTOP_BREAKPOINT) {
          setMenuState(false);
        }
      });
    });

    // Close drawer on Escape and restore focus to the toggle button
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    // Close drawer when clicking outside the header area
    document.addEventListener("click", function (event) {
      if (nav.classList.contains("is-open") && !header.contains(event.target)) {
        setMenuState(false);
      }
    });

    // Ensure mobile drawer state resets if user resizes up to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && nav.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /**
   * 2. Hero Interactive Workspace Tabs
   * Lets visitors switch between Board, Focus, and Timeline views inside the
   * wireframe preview window, including Left/Right arrow keyboard navigation.
   */
  function initPreviewTabs() {
    const tabButtons = Array.from(document.querySelectorAll("[data-preview-tab]"));
    const tabPanels = Array.from(document.querySelectorAll(".preview-panel"));

    if (tabButtons.length === 0 || tabPanels.length === 0) return;

    function activateTab(selectedBtn) {
      const targetPanelId = selectedBtn.getAttribute("aria-controls");

      tabButtons.forEach(function (btn) {
        const isSelected = btn === selectedBtn;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-selected", String(isSelected));
      });

      tabPanels.forEach(function (panel) {
        panel.hidden = panel.id !== targetPanelId;
      });
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        activateTab(btn);
      });

      btn.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + direction + tabButtons.length) % tabButtons.length;
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex]);
      });
    });
  }

  /**
   * 3. Feature Category Filter
   * Filters feature cards cleanly while keeping aria-pressed states synchronized.
   */
  function initFeatureFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".feature-card");

    if (filterButtons.length === 0 || cards.length === 0) return;

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const category = button.dataset.filter;

        filterButtons.forEach(function (btn) {
          const isActive = btn === button;
          btn.classList.toggle("is-active", isActive);
          btn.setAttribute("aria-pressed", String(isActive));
        });

        cards.forEach(function (card) {
          const matches = category === "all" || card.dataset.category === category;
          card.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  /**
   * 4. Monthly / Annual Pricing Toggle
   * Updates plan prices using data-monthly / data-annual attributes on each card.
   */
  function initBillingToggle() {
    const billingButtons = document.querySelectorAll(".billing-btn");
    const priceValues = document.querySelectorAll(".price-value");

    if (billingButtons.length === 0 || priceValues.length === 0) return;

    billingButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const cycle = button.dataset.billing;

        billingButtons.forEach(function (btn) {
          const isActive = btn === button;
          btn.classList.toggle("is-active", isActive);
          btn.setAttribute("aria-pressed", String(isActive));
        });

        priceValues.forEach(function (el) {
          const nextPrice = cycle === "monthly" ? el.dataset.monthly : el.dataset.annual;
          if (nextPrice !== undefined) {
            el.textContent = nextPrice;
          }
        });
      });
    });
  }

  /**
   * 5. Accessible FAQ Accordion
   * Expands or collapses FAQ answer regions via aria-expanded + hidden.
   */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll(".faq-trigger");

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!isExpanded));
        panel.hidden = isExpanded;
      });
    });
  }

  /**
   * 6. Early Access Form Validation
   * Provides clear inline feedback without page reloads or jarring alerts.
   */
  function initSignupForm() {
    const form = document.getElementById("signup-form");
    const emailInput = document.getElementById("work-email");
    const feedback = document.getElementById("form-feedback");

    if (!form || !emailInput || !feedback) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showFeedback(message, type) {
      feedback.textContent = message;
      feedback.classList.remove("is-error", "is-success");
      if (type) {
        feedback.classList.add(type);
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = emailInput.value.trim();

      if (!emailPattern.test(email)) {
        emailInput.classList.add("is-invalid");
        emailInput.setAttribute("aria-invalid", "true");
        showFeedback("Please enter a valid work email address (e.g., alex@company.com).", "is-error");
        emailInput.focus();
        return;
      }

      emailInput.classList.remove("is-invalid");
      emailInput.removeAttribute("aria-invalid");
      showFeedback("Thanks! Your invite request for " + email + " has been recorded.", "is-success");
      form.reset();
    });

    emailInput.addEventListener("input", function () {
      if (emailInput.classList.contains("is-invalid")) {
        emailInput.classList.remove("is-invalid");
        emailInput.removeAttribute("aria-invalid");
        showFeedback("", "");
      }
    });
  }

  /**
   * 7. Active Navigation Link Highlighting on Scroll
   * Uses IntersectionObserver when supported to reflect the visible section.
   */
  function initActiveNavObserver() {
    if (!("IntersectionObserver" in window)) return;

    const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
    const sections = navLinks
      .map(function (link) {
        const id = link.getAttribute("href").slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            const matches = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /**
   * 8. Dynamic Footer Copyright Year
   */
  function updateFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initPreviewTabs();
    initFeatureFilters();
    initBillingToggle();
    initFaqAccordion();
    initSignupForm();
    initActiveNavObserver();
    updateFooterYear();
  });
})();
