const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.dataset.theme = savedTheme;

document.addEventListener("DOMContentLoaded", function() {
    const themeToggle = document.getElementById("theme-toggle");

    function updateIcon() {
        const theme = document.documentElement.dataset.theme;
        themeToggle.textContent = theme === "dark" ? "☀" : "☾";
    }

    themeToggle.addEventListener("click", function() {
        const currentTheme = document.documentElement.dataset.theme;
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.dataset.theme = newTheme;

        localStorage.setItem("theme", newTheme);

        updateIcon();
    });

    updateIcon();
});