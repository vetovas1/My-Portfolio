const year = document.getElementById("year");
const themeButton = document.getElementById("theme-toggle");
const siteHeader = document.getElementById("site-header");

year.textContent = new Date().getFullYear();

function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-mode");
    themeButton.textContent = isDarkMode ? "☀️" : "🌙";
    themeButton.setAttribute(
        "aria-label",
        isDarkMode ? "切换到白天模式" : "切换到夜间模式"
    );
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
    updateThemeButton();
});

window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 18);
});
