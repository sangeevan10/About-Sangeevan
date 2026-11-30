const root = document.documentElement;
const themeSelect = document.getElementById("themeSelect");
const savedTheme = localStorage.getItem("sangeevan-theme") || "dark";

function setTheme(theme) {
  root.dataset.theme = theme;
  if (themeSelect) themeSelect.value = theme;
  localStorage.setItem("sangeevan-theme", theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = theme === "light" ? "#ffffff" : "#15111d";
}

setTheme(savedTheme);
if (themeSelect) {
  themeSelect.addEventListener("change", (event) => setTheme(event.target.value));
}

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();