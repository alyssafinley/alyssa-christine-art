(function () {
  function createLightbox(options) {
    const links = Array.from(document.querySelectorAll(options.selector));
    if (!links.length) return { destroy: function () {} };

    const dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Artwork viewer");
    dialog.innerHTML =
      '<div class="lightbox-controls">' +
      '<button class="lightbox-close" type="button" aria-label="Close image viewer">×</button>' +
      "</div>" +
      '<button class="lightbox-previous" type="button" aria-label="Previous image">‹</button>' +
      '<button class="lightbox-next" type="button" aria-label="Next image">›</button>' +
      '<div class="lightbox-content"><img class="lightbox-image" alt=""><p class="lightbox-caption"></p></div>';
    document.body.appendChild(dialog);

    const image = dialog.querySelector(".lightbox-image");
    const caption = dialog.querySelector(".lightbox-caption");
    const closeButton = dialog.querySelector(".lightbox-close");
    const previousButton = dialog.querySelector(".lightbox-previous");
    const nextButton = dialog.querySelector(".lightbox-next");
    let activeIndex = 0;

    function show(index) {
      activeIndex = (index + links.length) % links.length;
      const link = links[activeIndex];
      const thumbnail = link.querySelector("img");
      image.src = link.href;
      image.alt = thumbnail ? thumbnail.alt : "";
      caption.textContent = image.alt;
      image.classList.remove("is-zoomed");
      dialog.classList.toggle("lightbox-zoom", Boolean(options.zoomable));
      previousButton.hidden = !options.loop && activeIndex === 0;
      nextButton.hidden = !options.loop && activeIndex === links.length - 1;
    }

    function open(index) {
      show(index);
      if (!dialog.open) dialog.showModal();
      if (typeof options.onOpen === "function") options.onOpen();
    }

    function close() {
      if (dialog.open) dialog.close();
    }

    function onKeydown(event) {
      if (event.key === "ArrowRight" && options.keyboardNavigation) {
        event.preventDefault();
        show(activeIndex + 1);
      } else if (event.key === "ArrowLeft" && options.keyboardNavigation) {
        event.preventDefault();
        show(activeIndex - 1);
      }
    }

    function onBackdropClick(event) {
      if (event.target === dialog) close();
    }

    const onLinkClick = links.map(function (link, index) {
      const handler = function (event) {
        event.preventDefault();
        open(index);
      };
      link.addEventListener("click", handler);
      return function () {
        link.removeEventListener("click", handler);
      };
    });

    previousButton.addEventListener("click", function () {
      show(activeIndex - 1);
    });
    nextButton.addEventListener("click", function () {
      show(activeIndex + 1);
    });
    closeButton.addEventListener("click", close);
    dialog.addEventListener("keydown", onKeydown);
    dialog.addEventListener("click", onBackdropClick);
    dialog.addEventListener("close", function () {
      if (typeof options.onClose === "function") options.onClose();
    });
    image.addEventListener("click", function () {
      if (options.zoomable) image.classList.toggle("is-zoomed");
    });

    let touchStartX = 0;
    dialog.addEventListener(
      "touchstart",
      function (event) {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    dialog.addEventListener(
      "touchend",
      function (event) {
        if (!options.touchNavigation) return;
        const distance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(distance) > 50) show(activeIndex + (distance < 0 ? 1 : -1));
      },
      { passive: true }
    );

    return {
      destroy: function () {
        onLinkClick.forEach(function (remove) {
          remove();
        });
        close();
        dialog.remove();
      },
    };
  }

  window.GLightbox = createLightbox;
})();
