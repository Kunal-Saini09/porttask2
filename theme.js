document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.getElementById("theme-toggle");

    if (!themeButton) {
        return;
    }

    const applyTheme = (theme) => {
        const darkMode = theme === "dark";

        document.body.classList.toggle("dark-mode", darkMode);
        themeButton.textContent = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
        themeButton.setAttribute("aria-pressed", String(darkMode));
    };

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {
        applyTheme(savedTheme);
    } else {
        applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    }

    themeButton.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
        localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
    });
});