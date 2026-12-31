const savedTheme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
document.documentElement.dataset.theme = savedTheme;

document.addEventListener("DOMContentLoaded", function() {
    const themeToggles = document.querySelectorAll(".theme-toggle");

    const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 13.4A9 9 0 0 1 10.6 3.2 9 9 0 1 0 20.8 13.4Z"/></svg>`;
    const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>`;

    function updateIcons() {
        const isDark = document.documentElement.dataset.theme === "dark";

        themeToggles.forEach(button => {
            button.innerHTML = isDark ? sunIcon : moonIcon;
            button.setAttribute("aria-pressed", String(isDark));
            button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
            button.title = button.getAttribute("aria-label");
        });
    }

    themeToggles.forEach(button => {
        button.addEventListener("click", function() {
            const currentTheme = document.documentElement.dataset.theme;
            const newTheme = currentTheme === "dark" ? "light" : "dark";

            document.documentElement.dataset.theme = newTheme;
            localStorage.setItem("theme", newTheme);
            updateIcons();
        });
    });

    updateIcons();
});
