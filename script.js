/* Красиво в доме — интерактив */
(function () {
  "use strict";

  /* ---------- header ---------- */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  var closeNav = function () {
    if (!nav || !burger) return;
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
    document.body.classList.remove("is-locked");
  };

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      if (open) {
        closeNav();
      } else {
        nav.classList.add("is-open");
        burger.setAttribute("aria-expanded", "true");
        burger.setAttribute("aria-label", "Закрыть меню");
        document.body.classList.add("is-locked");
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- gallery lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lastFocused = null;

  var openLightbox = function (figure) {
    if (!lightbox || !lightboxImg) return;
    var full = figure.getAttribute("data-full");
    var img = figure.querySelector("img");
    lightboxImg.src = full || (img ? img.src : "");
    lightboxImg.alt = img ? img.alt : "";
    if (lightboxCaption) {
      lightboxCaption.textContent = figure.getAttribute("data-caption") || "";
    }
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add("is-locked");
    if (lightboxClose) lightboxClose.focus();
  };

  var closeLightbox = function () {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("is-locked");
    if (lightboxImg) lightboxImg.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll(".g-item").forEach(function (figure) {
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    var caption = figure.getAttribute("data-caption");
    if (caption) figure.setAttribute("aria-label", "Открыть фото: " + caption);

    figure.addEventListener("click", function () {
      openLightbox(figure);
    });

    figure.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(figure);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ---------- lead form ---------- */
  var form = document.getElementById("lead-form");
  var hint = document.getElementById("form-hint");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.querySelector("#name");
      var phone = form.querySelector("#phone");
      var message = form.querySelector("#message");

      if (!name.value.trim() || !phone.value.trim()) {
        if (hint) {
          hint.textContent = "Заполните имя и телефон — так мы сможем ответить.";
          hint.classList.add("is-error");
          hint.classList.remove("is-success");
        }
        (!name.value.trim() ? name : phone).focus();
        return;
      }

      var subject = "Заявка с сайта: " + name.value.trim();
      var body =
        "Имя: " + name.value.trim() +
        "\nТелефон или почта: " + phone.value.trim() +
        "\n\nЗадача:\n" + (message.value.trim() || "—");

      window.location.href =
        "mailto:krasivo-v-dome@mail.ru" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (hint) {
        hint.textContent =
          "Открываем почтовую программу. Если ничего не произошло — позвоните: 8 985 120-80-44.";
        hint.classList.remove("is-error");
        hint.classList.add("is-success");
      }
    });
  }

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
