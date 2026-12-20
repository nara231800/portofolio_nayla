// =========================================
// MAIN.JS — INTERAKTIVITAS PORTOFOLIO
// Setiap fitur dipecah ke dalam fungsi terpisah
// agar mudah dibaca, diuji, dan diperbaiki.
// =========================================

// Menyimpan elemen pemicu pop-up agar fokus keyboard bisa dikembalikan saat ditutup
let lastFocusedElement = null;
let toastTimerId = null;

// -----------------------------------------
// 1. Membuat bintang berkedip di latar galaxy
// -----------------------------------------
function generateStars(count = 75) {
  const starsLayer = document.getElementById("starsLayer");
  if (!starsLayer) return;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    const size = (1 + Math.random() * 2.2).toFixed(1);

    star.className = "star";
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.setProperty("--duration", `${(2.6 + Math.random() * 4.2).toFixed(2)}s`);
    star.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;

    fragment.appendChild(star);
  }

  starsLayer.appendChild(fragment);
}

// -----------------------------------------
// 2. Navigasi: sticky shadow, menu mobile & active link
// -----------------------------------------
function initNavbar() {
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll('a[href^="#"]')) : [];
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;
    menuToggle.classList.remove("is-open");
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Tutup menu otomatis saat pengguna memilih salah satu link navigasi
    navAnchors.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Tutup menu jika pengguna mengklik di luar navbar pada layar mobile
    document.addEventListener("click", (event) => {
      if (
        navLinks.classList.contains("is-open") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  function updateHeaderAndActiveLink() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }

    const scrollPosition = window.scrollY + 140;
    let activeId = "";

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        activeId = section.id;
      }
    });

    navAnchors.forEach((anchor) => {
      const targetId = anchor.getAttribute("href").slice(1);
      anchor.classList.toggle("active", targetId === activeId);
    });
  }

  window.addEventListener("scroll", updateHeaderAndActiveLink, { passive: true });
  updateHeaderAndActiveLink();
}

// -----------------------------------------
// 3. Render kartu proyek & filter kategori
// -----------------------------------------
function createProjectCard(project, onOpenDetail) {
  const card = document.createElement("article");
  card.className = "glass-card project-card";

  // Bagian banner atas kartu
  const banner = document.createElement("div");
  banner.className = "project-banner";

  const category = document.createElement("span");
  category.className = "project-category";
  category.textContent = project.categoryLabel;

  const year = document.createElement("span");
  year.className = "project-year";
  year.textContent = project.year;

  banner.append(category, year);

  // Bagian isi kartu
  const body = document.createElement("div");
  body.className = "project-body";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.shortDescription;

  const techList = document.createElement("ul");
  techList.className = "tag-list";
  project.tech.slice(0, 3).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    techList.appendChild(li);
  });

  // Bagian bawah kartu dengan tombol aksesibel untuk keyboard
  const footer = document.createElement("div");
  footer.className = "project-footer";

  const actionBtn = document.createElement("button");
  actionBtn.type = "button";
  actionBtn.className = "project-action";
  actionBtn.textContent = "Lihat Detail →";

  footer.appendChild(actionBtn);

  if (project.repoUrl) {
    const repoHint = document.createElement("span");
    repoHint.style.fontSize = "0.8rem";
    repoHint.style.color = "var(--text-dim)";
    repoHint.textContent = "GitHub tersedia";
    footer.appendChild(repoHint);
  }

  body.append(title, description, techList, footer);
  card.append(banner, body);

  // Klik di mana saja pada kartu (atau tekan Enter pada tombol) membuka modal
  card.addEventListener("click", () => onOpenDetail(project, actionBtn));

  return card;
}

function renderProjects(filter, onOpenDetail) {
  const grid = document.getElementById("projectsGrid");
  if (!grid || typeof PROJECTS_DATA === "undefined") return;

  grid.textContent = "";

  const filteredProjects =
    filter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.categories.includes(filter));

  if (filteredProjects.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "glass-card";
    emptyMessage.textContent = "Belum ada proyek pada kategori ini.";
    grid.appendChild(emptyMessage);
    return;
  }

  const fragment = document.createDocumentFragment();
  filteredProjects.forEach((project) => {
    fragment.appendChild(createProjectCard(project, onOpenDetail));
  });

  grid.appendChild(fragment);
}

function initProjectFilters(onOpenDetail) {
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  if (filterButtons.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      renderProjects(selectedFilter, onOpenDetail);
    });
  });

  renderProjects("all", onOpenDetail);
}

// -----------------------------------------
// 4. Pop-up (Modal) detail proyek
// -----------------------------------------
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalRole = document.getElementById("modalRole");
  const modalTech = document.getElementById("modalTech");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLinks = document.getElementById("modalLinks");

  if (!modal) {
    return { openModal: () => {} };
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function openModal(project, triggerElement) {
    lastFocusedElement = triggerElement || document.activeElement;

    modalCategory.textContent = `${project.categoryLabel} · ${project.year}`;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.fullDescription;
    modalRole.textContent = project.role;

    // Mengisi daftar teknologi secara aman dengan textContent
    modalTech.textContent = "";
    project.tech.forEach((techItem) => {
      const li = document.createElement("li");
      li.textContent = techItem;
      modalTech.appendChild(li);
    });

    // Mengisi poin utama proyek
    modalHighlights.textContent = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    // Mengisi tombol aksi (link GitHub jika ada)
    modalLinks.textContent = "";
    if (project.repoUrl) {
      const repoLink = document.createElement("a");
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.className = "btn btn-primary btn-small";
      repoLink.textContent = project.repoLabel || "Lihat Repository ↗";
      modalLinks.appendChild(repoLink);
    } else if (project.statusNote) {
      const note = document.createElement("p");
      note.style.fontSize = "0.88rem";
      note.style.color = "var(--text-dim)";
      note.style.alignSelf = "center";
      note.textContent = project.statusNote;
      modalLinks.appendChild(note);
    }

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn btn-secondary btn-small";
    doneBtn.textContent = "Tutup";
    doneBtn.addEventListener("click", closeModal);
    modalLinks.appendChild(doneBtn);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  return { openModal };
}

// -----------------------------------------
// 5. Notifikasi toast & tombol salin email
// -----------------------------------------
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimerId) {
    clearTimeout(toastTimerId);
  }

  toastTimerId = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function fallbackCopyText(text) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  tempInput.setAttribute("readonly", "");
  tempInput.style.position = "fixed";
  tempInput.style.left = "-9999px";
  document.body.appendChild(tempInput);
  tempInput.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(tempInput);
  return copied;
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  if (!copyBtn || !emailText) return;

  copyBtn.addEventListener("click", async () => {
    const email = emailText.textContent.trim();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else if (!fallbackCopyText(email)) {
        throw new Error("Copy tidak didukung");
      }
      showToast("Email berhasil disalin!");
    } catch {
      showToast("Salin manual: " + email);
    }
  });
}

// -----------------------------------------
// 6. Validasi form kontak -> membuka draf email
// -----------------------------------------
function initContactForm() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("senderName");
  const emailInput = document.getElementById("senderEmail");
  const messageInput = document.getElementById("senderMessage");
  const feedback = document.getElementById("formFeedback");
  const ownerEmail = document.getElementById("emailText")?.textContent.trim() || "09021282631075@student.unsri.ac.id";

  if (!form || !nameInput || !emailInput || !messageInput || !feedback) return;

  function setFeedback(text, type) {
    feedback.textContent = text;
    feedback.classList.remove("is-error", "is-success");
    if (type) {
      feedback.classList.add(type);
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setFeedback("Mohon isi nama kamu terlebih dahulu.", "is-error");
      nameInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      setFeedback("Mohon masukkan alamat email yang valid.", "is-error");
      emailInput.focus();
      return;
    }

    if (message.length < 5) {
      setFeedback("Pesan terlalu singkat (minimal 5 karakter).", "is-error");
      messageInput.focus();
      return;
    }

    const subject = encodeURIComponent(`Halo Nayla — Pesan dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
    window.location.href = `mailto:${ownerEmail}?subject=${subject}&body=${body}`;

    setFeedback("Draf email disiapkan di aplikasi emailmu. Terima kasih!", "is-success");
    form.reset();
  });
}

// -----------------------------------------
// 7. Tahun otomatis di footer
// -----------------------------------------
function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

// Jalankan seluruh modul setelah dokumen selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  generateStars(75);
  initNavbar();
  const { openModal } = initProjectModal();
  initProjectFilters(openModal);
  initCopyEmail();
  initContactForm();
  initFooterYear();
});
