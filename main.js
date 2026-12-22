(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* -----------------------------------------------------------------------
     Hero görsel kaydırıcısı
     ----------------------------------------------------------------------- */
  var hero = document.querySelector(".hero");

  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll("[data-slide]"));
    var dots = Array.prototype.slice.call(hero.querySelectorAll("[data-slide-to]"));
    var prevBtn = hero.querySelector("[data-slide-prev]");
    var nextBtn = hero.querySelector("[data-slide-next]");
    var index = 0;
    var timer = null;
    var DELAY = 7000;

    var stop = function () {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    var show = function (nextIndex, userInitiated) {
      if (!slides.length) return;
      index = ((nextIndex % slides.length) + slides.length) % slides.length;

      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });

      dots.forEach(function (dot, i) {
        var active = i === index;
        dot.classList.toggle("is-active", active);
        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });

      if (userInitiated) restart();
    };

    var start = function () {
      if (reduceMotion.matches || slides.length < 2) return;
      stop();
      timer = window.setInterval(function () {
        show(index + 1);
      }, DELAY);
    };

    var restart = function () {
      stop();
      start();
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        show(index - 1, true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        show(index + 1, true);
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        show(i, true);
      });
    });

    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
    hero.addEventListener("focusin", stop);
    hero.addEventListener("focusout", function (event) {
      if (!hero.contains(event.relatedTarget)) start();
    });
    hero.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") show(index - 1, true);
      if (event.key === "ArrowRight") show(index + 1, true);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", function () {
        if (reduceMotion.matches) {
          stop();
        } else {
          start();
        }
      });
    }

    show(0);
    start();
  }

  /* -----------------------------------------------------------------------
     Lightbox (davetiye görselleri)
     ----------------------------------------------------------------------- */
  var dialog = document.getElementById("lightbox");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));

  if (dialog && typeof dialog.showModal === "function" && triggers.length) {
    var imgEl = dialog.querySelector("[data-lightbox-img]");
    var captionEl = dialog.querySelector("[data-lightbox-caption]");
    var lightboxPrev = dialog.querySelector("[data-lightbox-prev]");
    var lightboxNext = dialog.querySelector("[data-lightbox-next]");
    var current = 0;

    var render = function () {
      var trigger = triggers[current];
      var thumb = trigger.querySelector("img");
      imgEl.src = trigger.getAttribute("href");
      imgEl.alt = thumb ? thumb.alt : "";
      var caption = trigger.getAttribute("data-caption") || "";
      captionEl.textContent = caption;
      captionEl.hidden = !caption;
    };

    var step = function (delta) {
      current = (current + delta + triggers.length) % triggers.length;
      render();
    };

    triggers.forEach(function (trigger, i) {
      trigger.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        current = i;
        render();
        document.documentElement.classList.add("is-lightbox-open");
        dialog.showModal();
      });
    });

    var closeBtn = dialog.querySelector("[data-lightbox-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        step(-1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        step(1);
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog || event.target.classList.contains("lightbox__inner")) {
        dialog.close();
      }
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("is-lightbox-open");
    });
  }
})();
