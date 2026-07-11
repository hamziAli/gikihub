// Theme Toggle System - Light/Dark Mode
// =======================================

const THEME_KEY = 'gikihub-theme';
const DARK_THEME = 'dark';
const LIGHT_THEME = 'light';

function initTheme() {
    // Check localStorage for saved theme preference
    let savedTheme = localStorage.getItem(THEME_KEY);
    
    // If no saved theme, use system preference
    if (!savedTheme) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        savedTheme = prefersDark ? DARK_THEME : LIGHT_THEME;
    }
    
    setTheme(savedTheme);
    updateToggleButton(savedTheme);
}

function setTheme(theme) {
    const html = document.documentElement;
    
    if (theme === DARK_THEME) {
        html.setAttribute('data-theme', DARK_THEME);
        localStorage.setItem(THEME_KEY, DARK_THEME);
    } else {
        html.removeAttribute('data-theme');
        localStorage.setItem(THEME_KEY, LIGHT_THEME);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
    setTheme(newTheme);
    updateToggleButton(newTheme);
}

function updateToggleButton(theme) {
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        if (theme === DARK_THEME) {
            toggleBtn.textContent = '☀️';
            toggleBtn.setAttribute('aria-label', 'Switch to light mode');
            toggleBtn.title = 'Light Mode';
        } else {
            toggleBtn.textContent = '🌙';
            toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
            toggleBtn.title = 'Dark Mode';
        }
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initTheme);

// Also initialize immediately in case DOM is already loaded
if (document.readyState !== 'loading') {
    initTheme();
}
