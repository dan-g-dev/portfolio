const themeToggle = document.querySelector("#theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
} else {
    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    if (systemPrefersDark) {
        document.documentElement.setAttribute("data-theme", "dark");
    }
}

function updateThemeButton() {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.textContent = "☀️ Light";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );
        themeToggle.setAttribute("aria-pressed", "true");
    } else {
        themeToggle.textContent = "🌙 Dark";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );
        themeToggle.setAttribute("aria-pressed", "false");
    }
}

themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    updateThemeButton();
});

updateThemeButton();