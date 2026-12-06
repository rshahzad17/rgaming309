(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var navToggle = document.getElementById("navToggle");
    var navLinks = document.getElementById("navLinks");
    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ---------- Mobile menu ---------- */
    function isMenuOpen() {
      return !!(navLinks && navLinks.classList.contains("active"));
    }

    function openMenu() {
      if (!navLinks) return;
      navLinks.classList.add("active");
      if (navToggle) navToggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu(returnFocus) {
      if (!navLinks) return;
      navLinks.classList.remove("active");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
        if (returnFocus) navToggle.focus();
      }
    }

    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        isMenuOpen() ? closeMenu() : openMenu();
      });

      // Close after choosing a link
      navLinks.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeMenu();
      });

      // Close on outside click
      document.addEventListener("click", function (e) {
        if (!isMenuOpen()) return;
        if (navToggle.contains(e.target) || navLinks.contains(e.target)) return;
        closeMenu();
      });

      // Close on Escape
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && isMenuOpen()) closeMenu(true);
      });

      // Reset when resizing up to desktop
      var desktop = window.matchMedia("(min-width: 769px)");
      var handleDesktopChange = function (e) {
        if (e.matches) closeMenu();
      };
      if (desktop.addEventListener) {
        desktop.addEventListener("change", handleDesktopChange);
      } else if (desktop.addListener) {
        desktop.addListener(handleDesktopChange);
      }
    }

    /* ---------- Smooth scrolling for same-page anchors ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var hash = link.getAttribute("href");

        if (!hash || hash === "#") return; // let the browser handle it

        var target;
        try {
          target = document.querySelector(hash);
        } catch (err) {
          return; // invalid selector – fall back to default behaviour
        }
        if (!target) return;

        e.preventDefault();
        closeMenu();

        target.scrollIntoView({
          behavior: prefersReduced.matches ? "auto" : "smooth",
          block: "start"
        });

        try {
          history.pushState(null, "", hash);
        } catch (err) {
          window.location.hash = hash;
        }
      });
    });

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();
