// theme.js
/* Persist theme selection and initialize from stored preference.
   Also create a fixed Home button, and add a sidebar hide/show helper. */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');
  const stored = localStorage.getItem('theme');

  // Default to light unless user explicitly chose dark
  if (stored === 'dark') {
    document.body.classList.add('dark');
  }

  const sunSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a1 1 0 011 1v1a1 1 0 11-2 0V5a1 1 0 011-1zM12 17a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM4 11a1 1 0 010 2H3a1 1 0 110-2h1zM21 11a1 1 0 010 2h-1a1 1 0 110-2h1zM5.22 5.22a1 1 0 011.41 0l.71.71a1 1 0 11-1.41 1.41l-.71-.71a1 1 0 010-1.41zM16.65 16.65a1 1 0 011.41 0l.71.71a1 1 0 11-1.41 1.41l-.71-.71a1 1 0 010-1.41zM5.22 18.78a1 1 0 010-1.41l.71-.71a1 1 0 111.41 1.41l-.71.71a1 1 0 01-1.41 0zM16.65 7.35a1 1 0 010-1.41l.71-.71a1 1 0 111.41 1.41l-.71.71a1 1 0 01-1.41 0zM12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>';
  const moonSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';

  function updateToggleUI() {
    if (!toggle) return;
    const isDark = document.body.classList.contains('dark');
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    toggle.innerHTML = isDark ? moonSvg : sunSvg;
    // ensure it remains visible and accessible
    toggle.classList.remove('hidden');
  }

  updateToggleUI();

  if (toggle) {
    toggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateToggleUI();
    });

    // Allow the user to intentionally hide/unhide the toggle with Alt+Click (accessible shortcut)
    toggle.addEventListener('click', (e) => {
      if (e.altKey) {
        toggle.classList.toggle('hidden');
      }
    });
  }

  // Create fixed Home button (glassy) using asset icons
  const existing = document.querySelector('.home-btn');
  const assetBase = location.pathname.includes('/html/') ? '../assets/icons/' : 'assets/icons/';
  if (!existing) {
    const homeBtn = document.createElement('button');
    homeBtn.className = 'home-btn';
    homeBtn.setAttribute('aria-label', 'Go to top');
    homeBtn.setAttribute('data-tooltip', 'Go to top');
    homeBtn.title = 'Go to top';
    homeBtn.innerHTML = `<img src="${assetBase}home.svg" alt="Home"/>`;
    document.body.appendChild(homeBtn);

    homeBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    homeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // Sidebar hide/show removed per user request — keep sidebar always visible.
  // (Previously we dynamically created `.sidebar-toggle` and `.sidebar-reveal` buttons; that behavior has been removed.)

});
