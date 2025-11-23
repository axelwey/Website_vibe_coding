// Mobiele navigatie
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

// Hero slider (simpel automatisch)
const slides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;

if (slides.length > 0) {
  slides[0].classList.add("is-active");

  setInterval(() => {
    slides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("is-active");
  }, 6000);
}

// Lightbox voor fotogalerij op projecten
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
const galleryItems = document.querySelectorAll(".gallery-item img");

if (lightbox && lightboxImg && lightboxClose && galleryItems.length > 0) {
  galleryItems.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.getAttribute("src");
      lightboxImg.alt = img.alt || "";
      lightbox.classList.add("is-visible");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("is-visible");
    lightbox.setAttribute("aria-hidden", "true");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("is-visible");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-visible")) {
      lightbox.classList.remove("is-visible");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });
}
