// Apply a site link or saved choice before the stylesheet paints the page.
const themeURL = new URL(location.href);
const requestedTheme = themeURL.searchParams.get('theme');
const themeKey = 'marcos-theme';
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(mode, save = false) {
  document.documentElement.dataset.theme = mode;
  themeColor.content = mode === 'dark' ? '#0d1d33' : '#fffdf6';
  const toggle = document.querySelector('.theme');
  if (toggle) toggle.setAttribute('aria-checked', String(mode === 'dark'));
  if (save) {
    try { localStorage.setItem(themeKey, mode); } catch { /* Private browsing */ }
  }
}

if (requestedTheme === 'light' || requestedTheme === 'dark') {
  applyTheme(requestedTheme, true);
  // Reloading after flipping the switch should keep the new choice.
  themeURL.searchParams.delete('theme');
  try { history.replaceState(null, '', themeURL); } catch { /* Local file */ }
} else {
  let saved;
  try { saved = localStorage.getItem(themeKey); } catch { /* Storage disabled */ }
  applyTheme(saved === 'dark' ? 'dark' : 'light');
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme');
  toggle.setAttribute('aria-checked', String(document.documentElement.dataset.theme === 'dark'));
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    applyTheme(toggle.getAttribute('aria-checked') === 'true' ? 'light' : 'dark', true);
  });
  window.addEventListener('storage', event => {
    if (event.key === themeKey || event.key === null)
      applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
  });
});
