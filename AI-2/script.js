const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference or default to light
const currentTheme = localStorage.getItem('theme') || 'light';
body.classList.add(currentTheme);

// Update button text based on theme
function updateToggleButton(theme) {
  toggleBtn.innerHTML = theme === 'light' 
    ? '<span class="toggle-icon">🌙</span>' 
    : '<span class="toggle-icon">☀️</span>';
  toggleBtn.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
}

// Initialize button
updateToggleButton(currentTheme);

// Toggle theme with View Transitions API support
toggleBtn.addEventListener('click', () => {
  const newTheme = body.classList.contains('light') ? 'dark' : 'light';
  
  // Check if View Transitions API is supported
  if (document.startViewTransition) {
    document.startViewTransition(() => {
      body.classList.remove('light', 'dark');
      body.classList.add(newTheme);
      updateToggleButton(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  } else {
    // Fallback for browsers without View Transitions API
    body.classList.remove('light', 'dark');
    body.classList.add(newTheme);
    updateToggleButton(newTheme);
    localStorage.setItem('theme', newTheme);
  }
});

// Optional: Respect system theme preference on first visit
if (!localStorage.getItem('theme')) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const systemTheme = prefersDark ? 'dark' : 'light';
  body.classList.remove('light', 'dark');
  body.classList.add(systemTheme);
  updateToggleButton(systemTheme);
  localStorage.setItem('theme', systemTheme);
}