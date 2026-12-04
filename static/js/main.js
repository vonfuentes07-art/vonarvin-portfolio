/**
 * VON ARVIN L. FUENTES — Portfolio Interactions
 * Pure Vanilla JavaScript (zero external dependencies)
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* -----------------------------------------------------------------------
     1. Refined Page Entrance Loader
  ----------------------------------------------------------------------- */
  const pageLoader = document.getElementById("pageLoader");
  const hideLoader = () => {
    if (!pageLoader) return;
    pageLoader.classList.add("is-done");
    window.setTimeout(() => pageLoader.remove(), 700);
  };

  if (document.readyState === "complete") {
    window.setTimeout(hideLoader, prefersReducedMotion ? 0 : 280);
  } else {
    window.addEventListener("load", () => {
      window.setTimeout(hideLoader, prefersReducedMotion ? 0 : 380);
    });
  }

  /* -----------------------------------------------------------------------
     2. Floating Navigation Scroll State & Active Section Spy
  ----------------------------------------------------------------------- */
  const siteHeader = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-link"));
  const observedSections = ["home", "about", "hobbies", "work", "toolkit", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateHeaderState = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 32);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === sectionId);
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === sectionId);
    });
  };

  if ("IntersectionObserver" in window && observedSections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    observedSections.forEach((sec) => spyObserver.observe(sec));
  }

  /* -----------------------------------------------------------------------
     3. Accessible Mobile Navigation Drawer
  ----------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileClose = document.getElementById("mobileClose");
  const mobileBackdrop = document.getElementById("mobileBackdrop");

  const openMobileMenu = () => {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeMobileMenu = () => {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (navToggle) navToggle.addEventListener("click", openMobileMenu);
  if (mobileClose) mobileClose.addEventListener("click", closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", closeMobileMenu);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      closeMobileMenu();
    }
  });

  /* -----------------------------------------------------------------------
     4. Scroll-Triggered Reveal Animations
  ----------------------------------------------------------------------- */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* -----------------------------------------------------------------------
     5. Subtle Desktop Cursor Lighting & Hero Parallax
  ----------------------------------------------------------------------- */
  const cursorGlow = document.getElementById("cursorGlow");
  const parallaxNodes = Array.from(document.querySelectorAll("[data-parallax]"));

  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let mouseX = 0;
    let mouseY = 0;
    let rafPending = false;

    window.addEventListener(
      "mousemove",
      (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        document.body.classList.add("has-pointer");

        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(() => {
            if (cursorGlow) {
              cursorGlow.style.left = `${mouseX}px`;
              cursorGlow.style.top = `${mouseY}px`;
            }
            rafPending = false;
          });
        }
      },
      { passive: true }
    );

    if (parallaxNodes.length) {
      let scrollRaf = false;
      window.addEventListener(
        "scroll",
        () => {
          if (scrollRaf) return;
          scrollRaf = true;
          window.requestAnimationFrame(() => {
            const offset = window.scrollY;
            if (offset < window.innerHeight * 1.3) {
              parallaxNodes.forEach((node) => {
                const factor = parseFloat(node.dataset.parallax || "0");
                node.style.transform = `translate3d(0, ${Math.round(offset * factor)}px, 0)`;
              });
            }
            scrollRaf = false;
          });
        },
        { passive: true }
      );
    }
  }

  /* -----------------------------------------------------------------------
     6. Interactive Responsive Preview Switcher (Project Overview)
  ----------------------------------------------------------------------- */
  const previewStage = document.getElementById("previewStage");
  const previewButtons = Array.from(document.querySelectorAll(".preview-mode-btn"));

  previewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.preview || "desktop";
      if (previewStage) {
        previewStage.dataset.mode = mode;
      }
      previewButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
    });
  });

  /* -----------------------------------------------------------------------
     7. Progressive-Enhancement AJAX Contact Form Submission
  ----------------------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const ajaxAlerts = document.getElementById("ajaxFormAlerts");
  const submitBtn = document.getElementById("contactSubmitBtn");

  const clearFieldErrors = () => {
    if (!contactForm) return;
    contactForm.querySelectorAll(".form-field").forEach((field) => {
      field.classList.remove("has-error");
    });
    contactForm.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
    });
  };

  const showAjaxAlert = (message, type) => {
    if (!ajaxAlerts) return;
    ajaxAlerts.hidden = false;
    ajaxAlerts.innerHTML = "";
    const box = document.createElement("div");
    box.className = `form-alert form-alert--${type}`;
    box.textContent = message;
    ajaxAlerts.appendChild(box);
  };

  if (contactForm && window.fetch) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearFieldErrors();
      if (ajaxAlerts) ajaxAlerts.hidden = true;

      const labelEl = submitBtn?.querySelector(".btn__label");
      const originalLabel = labelEl ? labelEl.textContent : "Send Message";

      if (submitBtn) submitBtn.disabled = true;
      if (labelEl) labelEl.textContent = "Sending...";

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action || window.location.pathname, {
          method: "POST",
          body: formData,
          headers: {
            "X-Requested-With": "XMLHttpRequest",
          },
          credentials: "same-origin",
        });

        const data = await response.json();

        if (response.ok && data.success) {
          showAjaxAlert(data.message, "success");
          contactForm.reset();
        } else {
          showAjaxAlert(
            data.message || "Please review the highlighted fields and try again.",
            "error"
          );
          if (data.errors) {
            Object.entries(data.errors).forEach(([fieldName, errors]) => {
              const errEl = contactForm.querySelector(
                `[data-error-for="${fieldName}"]`
              );
              if (errEl && errors.length) {
                errEl.textContent = errors[0];
                errEl.closest(".form-field")?.classList.add("has-error");
              }
            });
          }
        }
      } catch (_err) {
        showAjaxAlert(
          "A network error occurred while sending your message. Please try again.",
          "error"
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (labelEl) labelEl.textContent = originalLabel;
      }
    });
  }
})();
