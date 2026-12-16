/**
 * Theme Controller (Light-First)
 * Always opens in light mode by default unless the user explicitly toggled dark mode.
 */

const STORAGE_KEY = "soham_theme";
const LIGHT_THEME_COLOR = "#F8F6F1";
const DARK_THEME_COLOR = "#121622";

const SUN_SVG = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
`;

const MOON_SVG = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
`;

function getSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function applyTheme(theme, toggleBtn, iconSlot) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", isDark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
  }

  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    toggleBtn.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  }

  if (iconSlot) {
    iconSlot.innerHTML = isDark ? SUN_SVG : MOON_SVG;
  }
}

export function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const iconSlot = document.getElementById("themeToggleIcon");

  let currentTheme = getSavedTheme();
  applyTheme(currentTheme, toggleBtn, iconSlot);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      saveTheme(currentTheme);
      applyTheme(currentTheme, toggleBtn, iconSlot);
    });
  }
}
