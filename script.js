// Minimal JS for menu toggle, theme toggle, and a small enhancement.
document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const themeToggle = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');

  // Fill current year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  menuToggle && menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.style.display = expanded ? '' : 'block';
    // Update a11y label
    menuToggle.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
  });

  // Theme toggle: toggles data-theme attribute on the documentElement
  themeToggle && themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const isLight = html.getAttribute('data-theme') === 'light';
    html.setAttribute('data-theme', isLight ? '': 'light');
    themeToggle.setAttribute('aria-pressed', String(!isLight));
  });

  // Close mobile nav when any nav link is clicked (small enhancement)
  document.querySelectorAll('#primary-nav a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 900 && nav.style.display === 'block') {
        nav.style.display = '';
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
});