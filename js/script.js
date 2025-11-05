// Theme Switcher
document.getElementById("themeSwitcher").addEventListener("click", function () {
  const html = document.documentElement;
  const themeIcon = this.querySelector("i");

  if (html.getAttribute("data-bs-theme") === "dark") {
    html.removeAttribute("data-bs-theme");
    themeIcon.className = "bi bi-sun-fill";
  } else {
    html.setAttribute("data-bs-theme", "dark");
    themeIcon.className = "bi bi-moon-fill";
  }
});

// Show Welcome Modal on page load
document.addEventListener("DOMContentLoaded", function () {
  const welcomeModal = new bootstrap.Modal(
    document.getElementById("welcomeModal")
  );
  welcomeModal.show();
});

// Initialize carousel
const carousel = new bootstrap.Carousel(
  document.getElementById("mainCarousel"),
  {
    interval: 5000,
    wrap: true,
  }
);
