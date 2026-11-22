// OpenMinded — site interactions
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");

  // Header scroll state
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Dropdown accordions — on mobile, tapping a parent toggles its submenu
  // (on desktop, hover opens the menu and a click follows the link)
  document.querySelectorAll(".nav-list > li > a[data-dropdown]").forEach(function (link) {
    link.setAttribute("aria-expanded", "false");
    link.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 960px)").matches) {
        e.preventDefault();
        var li = link.parentElement;
        var open = li.classList.toggle("open");
        link.setAttribute("aria-expanded", open ? "true" : "false");
      }
    });
  });

  // Close mobile menu when a link is chosen
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!a.hasAttribute("data-dropdown")) {
        document.body.classList.remove("menu-open");
      }
    });
  });

  // Escape closes menus
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.body.classList.remove("menu-open");
      document.querySelectorAll(".nav-list > li.open").forEach(function (li) {
        li.classList.remove("open");
      });
    }
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Contact form → mailto composer (no backend required)
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var pathway = data.get("pathway") || "General";
      var interest = data.get("interest") || "";
      var name = data.get("name") || "";
      var email = data.get("email") || "";
      var message = data.get("message") || "";

      var subject = "OpenMinded inquiry — " + pathway + (interest ? " · " + interest : "");
      var body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Pathway: " + pathway + (interest ? " (" + interest + ")" : "") + "\n\n" +
        message;

      var to = form.getAttribute("data-email") || "";
      window.location.href =
        "mailto:" + to +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      var status = document.getElementById("form-status");
      if (status) {
        status.textContent = "Your email app should now open with a drafted message. If it doesn't, please write to " + to + " directly.";
      }
    });
  }
})();
