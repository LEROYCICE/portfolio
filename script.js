const modals = document.querySelectorAll(".modal");
const openButtons = document.querySelectorAll("[data-modal-open]");
const closeButtons = document.querySelectorAll("[data-modal-close]");
const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector(".topbar__nav");
const navLinks = document.querySelectorAll(".topbar__nav a");

function closeMenu() {
  if (!menuToggle || !siteMenu) {
    return;
  }

  menuToggle.classList.remove("is-open");
  siteMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

function openMenu() {
  if (!menuToggle || !siteMenu) {
    return;
  }

  menuToggle.classList.add("is-open");
  siteMenu.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
}

function openModal(id) {
  const modal = document.getElementById(id);

  if (!modal) {
    return;
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".modal.is-open")) {
    document.body.classList.remove("modal-open");
  }
}

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.modalOpen);
  });
});

if (menuToggle && siteMenu) {
  menuToggle.addEventListener("click", () => {
    if (siteMenu.classList.contains("is-open")) {
      closeMenu();
      return;
    }

    openMenu();
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) {
      closeMenu();
    }
  });
}

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const modal = button.closest(".modal");

    if (modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  closeMenu();

  modals.forEach((modal) => {
    if (modal.classList.contains("is-open")) {
      closeModal(modal);
    }
  });
});
