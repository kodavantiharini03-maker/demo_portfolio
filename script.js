const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Theme settings
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

function updateThemeIcon() {
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const currentTheme =
        document.body.classList.contains("dark") ? "dark" : "light";

    localStorage.setItem("portfolio-theme", currentTheme);

    updateThemeIcon();
});

// Mobile navigation
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// Footer year
document.getElementById("year").textContent =
    new Date().getFullYear();