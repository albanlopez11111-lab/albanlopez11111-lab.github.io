/* ==========================================================================
   Portfolio d'Alban Lopez : petits scripts
   (menu, apparition, carrousels, filtres, formulaire, lien LinkedIn)
   ========================================================================== */
(function () {
  "use strict";

  // Active les effets d'apparition seulement si le JavaScript fonctionne
  document.documentElement.classList.add("js");

  // --- Menu ---------------------------------------------------------------
  // Toujours visible. Sur téléphone, on fait défiler la barre pour que
  // l'onglet de la page actuelle soit visible.
  var nav = document.getElementById("site-nav");
  var current = nav && nav.querySelector('[aria-current="page"]');
  if (nav && current && nav.scrollWidth > nav.clientWidth) {
    nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }

  // --- Lien LinkedIn -------------------------------------------------------
  // Tant que l'adresse contient encore « TON-PROFIL », le bouton est masqué
  // pour ne pas afficher un lien cassé. Remplace TON-PROFIL dans les pages.
  document.querySelectorAll("[data-linkedin]").forEach(function (a) {
    if (a.getAttribute("href").indexOf("TON-PROFIL") !== -1) a.hidden = true;
  });

  // --- Apparition au défilement -------------------------------------------
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // --- Carrousels --------------------------------------------------------
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var track = root.querySelector(".carousel-track");
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    if (!track) return;
    var smooth = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    function step() { return Math.max(track.clientWidth * 0.8, 280); }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      var controls = root.querySelector(".carousel-controls");
      if (controls) controls.hidden = max <= 0;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: smooth }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: smooth }); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  // --- Filtres de la page Réalisations -----------------------------------
  var filters = document.querySelectorAll("[data-filter]");
  var works = document.querySelectorAll("[data-tags]");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wanted = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      works.forEach(function (w) {
        var tags = w.getAttribute("data-tags").split(" ");
        w.hidden = !(wanted === "all" || tags.indexOf(wanted) !== -1);
      });
    });
  });

  // --- Formulaire de contact ----------------------------------------------
  // Sans serveur : le bouton ouvre la messagerie du visiteur avec le message
  // déjà rédigé, adressé à l'e-mail indiqué dans data-to (contact.html).
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var message = form.elements["message"].value.trim();
      var subject = "Message depuis votre portfolio : " + name;
      var body = message + "\n\n" + name + "\n" + email;
      window.location.href = "mailto:" + form.getAttribute("data-to") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      var note = document.getElementById("form-status");
      if (note) note.textContent = "Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne s’affiche, écrivez-moi directement à l’adresse indiquée.";
    });
  }
})();
