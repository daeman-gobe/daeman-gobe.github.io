/* Lucia's Korea — shared behaviour
   Mobile navigation, header shadow, sticky mobile CTA, placeholder form,
   and the footer year. No trackers, no external requests. */
(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var sticky = document.querySelector("[data-sticky-cta]");
  var toggleLabel = toggle ? toggle.querySelector(".nav-toggle-label") : null;

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (toggleLabel) toggleLabel.textContent = open ? "Close" : "Menu";
  }

  function closeNav() { setNav(false); }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    var desktop = window.matchMedia("(min-width: 900px)");
    var onChange = function (e) { if (e.matches) closeNav(); };
    if (desktop.addEventListener) desktop.addEventListener("change", onChange);
    else desktop.addListener(onChange);
  }

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 6);
    if (sticky) sticky.classList.toggle("is-visible", y > 380);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Placeholder forms: never submit or store anything. */
  document.querySelectorAll("form[data-placeholder]").forEach(function (form) {
    var showMessage = function () {
      var message = form.parentElement.querySelector("[data-form-message]");
      if (message) message.hidden = false;
    };
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      showMessage();
    });
    form.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          showMessage();
        }
      });
    });
  });
})();
