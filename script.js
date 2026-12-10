// Mobile hamburger menu toggle
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  const closeNav = () => {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu navigasi");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeNav();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      primaryNav.classList.contains("is-open") &&
      !primaryNav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });
}

// Unified MSIB 7 certificate carousel in SERTIFIKASI & PENDIDIKAN
const certImg = document.getElementById("active-cert-img");
const certCounter = document.getElementById("cert-counter");
const prevBtn = document.getElementById("cert-prev");
const nextBtn = document.getElementById("cert-next");

const msibDocs = [
  {
    src: "assets/images/cert-msib.jpg",
    alt: "Sertifikat Kepesertaan MSIB Angkatan 7 (Kampus Merdeka)",
  },
  {
    src: "assets/images/cert-orbit.jpg",
    alt: "Sertifikat Program AI 4 Jobs di PT Orbit Ventura Indonesia (MSIB 7)",
  },
  {
    src: "assets/images/cert-dhs.jpg",
    alt: "Daftar Hasil Studi (DHS) Program AI 4 Jobs (IP 4,00)",
  },
];

let certIndex = 0;

function renderCert() {
  if (!certImg || !certCounter) return;
  const item = msibDocs[certIndex];
  certImg.src = item.src;
  certImg.alt = item.alt;
  certCounter.textContent = `MSIB 7 (${certIndex + 1} / ${msibDocs.length})`;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    certIndex = (certIndex - 1 + msibDocs.length) % msibDocs.length;
    renderCert();
  });

  nextBtn.addEventListener("click", () => {
    certIndex = (certIndex + 1) % msibDocs.length;
    renderCert();
  });
}

// Accessible image lightbox popup (click, Enter/Space, Escape, backdrop)
const lightbox = document.getElementById("image-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const zoomableImages = document.querySelectorAll(
  ".work-thumb img, #active-cert-img, .mock-screenshot"
);

let lastFocusedEl = null;

function openLightbox(imgEl) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lastFocusedEl = imgEl;
  lightboxImg.src = imgEl.currentSrc || imgEl.src;
  lightboxImg.alt = imgEl.alt || "Pratinjau gambar";
  lightboxCaption.textContent = imgEl.alt || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedEl) {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

if (lightbox && zoomableImages.length) {
  zoomableImages.forEach((imgEl) => {
    imgEl.classList.add("zoomable-img");
    imgEl.setAttribute("tabindex", "0");
    imgEl.setAttribute("role", "button");
    imgEl.setAttribute(
      "aria-label",
      `Perbesar gambar: ${imgEl.alt || "Portofolio Sabella"}`
    );

    imgEl.addEventListener("click", () => openLightbox(imgEl));
    imgEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(imgEl);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });
}

// Floating Back-to-Top popup button
const backToTopBtn = document.getElementById("back-to-top");

if (backToTopBtn) {
  const toggleBackToTop = () => {
    backToTopBtn.hidden = window.scrollY < 320;
  };

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopBtn.addEventListener("click", () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });
}
