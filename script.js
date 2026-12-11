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

// Certificate & document carousel in SERTIFIKASI & PENDIDIKAN (BNSP + MSIB 7)
const certImg = document.getElementById("active-cert-img");
const certCounter = document.getElementById("cert-counter");
const prevBtn = document.getElementById("cert-prev");
const nextBtn = document.getElementById("cert-next");
const certJumpBtns = document.querySelectorAll(".cert-pill-btn[data-doc-index]");

const certDocs = [
  {
    src: "assets/images/ACA1B42E56C16A4FFB335B8F6CA950BC-serkom_page-0003.jpg",
    alt: "Sertifikat Kompetensi BNSP Junior Programmer",
    label: "BNSP Programmer",
    groupIndex: 0,
  },
  {
    src: "assets/images/ACA1B42E56C16A4FFB335B8F6CA950BC-serkom_page-0004.jpg",
    alt: "Daftar Unit Kompetensi BNSP Junior Programmer",
    label: "Unit Programmer",
    groupIndex: 0,
  },
  {
    src: "assets/images/ACA1B42E56C16A4FFB335B8F6CA950BC-serkom_page-0001.jpg",
    alt: "Sertifikat Kompetensi BNSP Junior Network Administrator",
    label: "BNSP Network",
    groupIndex: 2,
  },
  {
    src: "assets/images/ACA1B42E56C16A4FFB335B8F6CA950BC-serkom_page-0002.jpg",
    alt: "Daftar Unit Kompetensi BNSP Junior Network Administrator",
    label: "Unit Network",
    groupIndex: 2,
  },
  {
    src: "assets/images/cert-msib.jpg",
    alt: "Sertifikat Kepesertaan MSIB Angkatan 7 (Kampus Merdeka)",
    label: "MSIB 7",
    groupIndex: 4,
  },
  {
    src: "assets/images/cert-orbit.jpg",
    alt: "Sertifikat Program AI 4 Jobs di PT Orbit Ventura Indonesia (MSIB 7)",
    label: "MSIB 7: AI 4 Jobs",
    groupIndex: 4,
  },
  {
    src: "assets/images/cert-dhs.jpg",
    alt: "Daftar Hasil Studi (DHS) Program AI 4 Jobs (IP 4,00)",
    label: "MSIB 7: DHS",
    groupIndex: 4,
  },
];

let certIndex = 0;

function renderCert() {
  if (!certImg || !certCounter) return;
  const item = certDocs[certIndex];
  certImg.src = item.src;
  certImg.alt = item.alt;
  certCounter.textContent = `${item.label} (${certIndex + 1} / ${certDocs.length})`;

  certJumpBtns.forEach((btn) => {
    const targetIdx = Number(btn.dataset.docIndex);
    btn.classList.toggle("active", targetIdx === item.groupIndex);
  });
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    certIndex = (certIndex - 1 + certDocs.length) % certDocs.length;
    renderCert();
  });

  nextBtn.addEventListener("click", () => {
    certIndex = (certIndex + 1) % certDocs.length;
    renderCert();
  });
}

certJumpBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.docIndex);
    if (!Number.isNaN(idx) && certDocs[idx]) {
      certIndex = idx;
      renderCert();
    }
  });
});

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
