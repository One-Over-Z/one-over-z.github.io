// Apply saved settings before the first paint, even when navigating to a new chapter.
(() => {
  const root = document.documentElement;
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const desktop = matchMedia('(min-width: 992px)');
  const key = 'one-over-z.reader';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const sizes = [85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140];
  let size = sizes.includes(saved.size) ? saved.size : 100;
  let theme = ['light', 'dark'].includes(saved.theme) ? saved.theme : null;
  let collapsed = saved.collapsed === true;
  let searching = false;

  function apply() {
    root.dataset.theme = theme || (systemDark.matches ? 'dark' : 'light');
    root.dataset.sidebar = collapsed && !searching ? 'closed' : 'open';
    root.style.setProperty('--book-size', size / 100 + 'rem');
  }
  apply();

  document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main.content');
    const header = document.querySelector('.quarto-secondary-nav .quarto-search-button');
    if (!main || !header) return;
    const controls = document.createElement('div');
    controls.className = 'reader-tools';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Reading settings');
    controls.innerHTML = `
      <button type="button" class="reader-sidebar" aria-controls="quarto-sidebar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M9 4v16M15 9.5l-2.5 2.5 2.5 2.5"/></svg>
        <span>Contents</span>
      </button>
      <div class="reader-size" role="group" aria-label="Text size">
        <button type="button" aria-label="Decrease text size" title="Decrease text size">A−</button>
        <button type="button" aria-label="Reset text size" title="Reset text size"><span aria-live="polite"></span></button>
        <button type="button" aria-label="Increase text size" title="Increase text size">A+</button>
      </div>
      <button type="button" class="reader-theme">
        <svg class="reader-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 14.1A9.2 9.2 0 0 1 9.9 3.1a9.2 9.2 0 1 0 11 11Z"/></svg>
        <svg class="reader-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>
      </button>`;
    const [sidebar, minus, reset, plus, mode] = controls.querySelectorAll('button');
    const label = (button, title) => {
      button.title = title;
      button.setAttribute('aria-label', title);
    };
    function render() {
      apply();
      const expanded = root.dataset.sidebar === 'open';
      label(sidebar, expanded ? 'Hide sidebar' : 'Show sidebar');
      sidebar.setAttribute('aria-expanded', String(expanded));
      label(mode, root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      reset.firstElementChild.textContent = size + '%';
      label(reset, 'Reset text size (currently ' + size + '%)');
      minus.disabled = size === sizes[0];
      plus.disabled = size === sizes[sizes.length - 1];
    }
    function save() {
      render();
      try { localStorage.setItem(key, JSON.stringify({size, theme, collapsed})); } catch {}
    }
    function place() {
      if (desktop.matches) main.prepend(controls);
      else header.before(controls);
    }
    sidebar.onclick = () => {
      collapsed = root.dataset.sidebar === 'open';
      searching = false;
      save();
    };
    // Quarto focuses an inline input on desktop. Reveal it without saving a new preference.
    const openSearch = window.quartoOpenSearch;
    if (openSearch) {
      window.quartoOpenSearch = () => {
        if (desktop.matches && collapsed) {
          searching = true;
          render();
        }
        openSearch();
      };
      // Quarto ignores shortcuts while the toggle still has focus after a click.
      sidebar.addEventListener('keyup', e => {
        if (e.key === '/' && desktop.matches) window.quartoOpenSearch();
      });
      function dismissSearch() {
        if (!searching) return;
        searching = false;
        render();
      }
      document.addEventListener('keyup', e => {
        if (e.key === 'Escape') dismissSearch();
      });
      document.addEventListener('click', e => {
        if (searching && !e.target.closest('#quarto-sidebar, #quarto-search-results')) dismissSearch();
      });
      desktop.addEventListener('change', dismissSearch);
    }
    minus.onclick = () => { size -= 5; save(); };
    plus.onclick = () => { size += 5; save(); };
    reset.onclick = () => { size = 100; save(); };
    mode.onclick = () => { theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; save(); };
    systemDark.addEventListener('change', render);
    desktop.addEventListener('change', place);
    window.addEventListener('storage', e => {
      if (e.key !== key) return;
      let value;
      try { value = JSON.parse(e.newValue) || {}; } catch { return; }
      if (sizes.includes(value.size)) size = value.size;
      theme = ['light', 'dark'].includes(value.theme) ? value.theme : null;
      collapsed = value.collapsed === true;
      render();
    });
    place();
    render();
  });
})();
