// 1. Creative Media Filter Tabs
const filterButtons = document.querySelectorAll(".filter-btn");
const mediaCards = document.querySelectorAll(".media-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // 1. Move the active highlight to the clicked button
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // 2. Get the selected category (all, 3d, video, or design)
    const selectedCategory = button.dataset.filter;

    // 3. Show matching cards and hide the rest
    mediaCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 2. Bot-Safe Copy Email Button
const copyEmailBtn = document.getElementById("copy-email-btn");
let copyTimeout;

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", () => {
    const user = "the.nickgoff";
    const domain = "gmail.com";
    const email = `${user}@${domain}`;

    navigator.clipboard
      .writeText(email)
      .then(() => {
        copyEmailBtn.textContent = "Copied to Clipboard!";
        clearTimeout(copyTimeout);
        copyTimeout = setTimeout(() => {
          copyEmailBtn.textContent = "Copy Email Address";
        }, 2500);
      })
      .catch(() => {
        copyEmailBtn.textContent = email;
      });
  });
}

// 3. Mobile Hamburger Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close when a nav link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close when pressing Escape or clicking outside the header
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("header") && navLinks.classList.contains("open")) {
      closeMenu();
    }
  });
}

// 4. Creative Media Lightbox Modal (Supports YouTube + Multi-Image Galleries)
const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightbox-media");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxBadge = document.getElementById("lightbox-badge");
const lightboxDetails = document.getElementById("lightbox-details");
const lightboxClose = document.getElementById("lightbox-close");

if (lightbox && lightboxMedia) {
  let galleryItems = [];
  let currentIndex = 0;
  let currentAlt = "";

  const renderGallerySlide = () => {
    const src = galleryItems[currentIndex];
    const hasMultiple = galleryItems.length > 1;
    const isVideo = /\.(webm|mp4|mkv)$/i.test(src);

    const mediaElement = isVideo
      ? `<video src="${src}" autoplay loop muted playsinline></video>`
      : `<img src="${src}" alt="${currentAlt} (${currentIndex + 1} of ${galleryItems.length})" />`;

    lightboxMedia.innerHTML = `
      ${hasMultiple ? '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous item">&#8249;</button>' : ""}
      ${mediaElement}
      ${hasMultiple ? '<button type="button" class="lightbox-nav lightbox-next" aria-label="Next item">&#8250;</button>' : ""}
      ${hasMultiple ? `<span class="lightbox-counter">${currentIndex + 1} / ${galleryItems.length}</span>` : ""}
    `;

    if (hasMultiple) {
      lightboxMedia
        .querySelector(".lightbox-prev")
        .addEventListener("click", (e) => {
          e.stopPropagation();
          currentIndex =
            (currentIndex - 1 + galleryItems.length) % galleryItems.length;
          renderGallerySlide();
        });

      lightboxMedia
        .querySelector(".lightbox-next")
        .addEventListener("click", (e) => {
          e.stopPropagation();
          currentIndex = (currentIndex + 1) % galleryItems.length;
          renderGallerySlide();
        });
    }
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxMedia.innerHTML = "";
    galleryItems = [];
    document.body.style.overflow = "";
  };

  mediaCards.forEach((card) => {
    card.addEventListener("click", () => {
      const type = card.dataset.mediaType;
      const rawSrc = card.dataset.mediaSrc || "";

      lightboxTitle.textContent = card.dataset.title || "";
      lightboxBadge.textContent = card.dataset.badge || "";
      lightboxDetails.textContent = card.dataset.details || "";

      if (type === "youtube" && rawSrc) {
        galleryItems = [];
        lightboxMedia.innerHTML = `<iframe
          src="https://www.youtube-nocookie.com/embed/${rawSrc.trim()}?autoplay=1&rel=0"
          title="${card.dataset.title || "Video preview"}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>`;
      } else if (type === "image" && rawSrc) {
        galleryItems = rawSrc
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
        currentIndex = 0;
        currentAlt = card.dataset.title || "Project preview";
        renderGallerySlide();
      }

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowRight" && galleryItems.length > 1) {
      currentIndex = (currentIndex + 1) % galleryItems.length;
      renderGallerySlide();
    } else if (e.key === "ArrowLeft" && galleryItems.length > 1) {
      currentIndex =
        (currentIndex - 1 + galleryItems.length) % galleryItems.length;
      renderGallerySlide();
    }
  });
}
