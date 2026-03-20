(function() {
  // Minimum 5 items for the dynamic list
  const COLOR_ITEMS = [
    { id: 1, name: "Red", hex: "#e11d48", emoji: "🍎" },
    { id: 2, name: "Blue", hex: "#3b82f6", emoji: "💙" },
    { id: 3, name: "Green", hex: "#22c55e", emoji: "🌿" },
    { id: 4, name: "Orange", hex: "#f97316", emoji: "🍊" },
    { id: 5, name: "Purple", hex: "#a855f7", emoji: "🍇" },
    { id: 6, name: "Teal", hex: "#14b8a6", emoji: "🧩" }
  ];
  
  const THEMES = ['light', 'dark', 'forest'];
  const LIST_STYLES = ['expanded', 'compact', 'badges'];
  
  const listContainer = document.getElementById('dynamicList');
  const themeSelect = document.getElementById('themeSelect');
  const listStyleSelect = document.getElementById('listStyleSelect');
  const resetBtn = document.getElementById('resetBtn');
  const bodyEl = document.body;
  
  function renderListItems() {
    if (!listContainer) return;
    listContainer.innerHTML = '';
    COLOR_ITEMS.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.emoji}  ${item.name}`;
      li.setAttribute('data-color', item.hex);
      listContainer.appendChild(li);
    });
  }
  
  function applyListStyle(styleValue) {
    LIST_STYLES.forEach(style => {
      bodyEl.classList.remove(`list-style-${style}`);
    });
    if (styleValue && LIST_STYLES.includes(styleValue)) {
      bodyEl.classList.add(`list-style-${styleValue}`);
    } else {
      bodyEl.classList.add('list-style-expanded');
    }
    if (listStyleSelect && listStyleSelect.value !== styleValue) {
      listStyleSelect.value = styleValue;
    }
  }
  
  function applyTheme(themeValue) {
    THEMES.forEach(theme => {
      bodyEl.classList.remove(`theme-${theme}`);
    });
    if (themeValue && THEMES.includes(themeValue)) {
      bodyEl.classList.add(`theme-${themeValue}`);
    } else {
      bodyEl.classList.add('theme-light');
    }
    if (themeSelect && themeSelect.value !== themeValue) {
      themeSelect.value = themeValue;
    }
  }
  
  function savePreferences(theme, listStyle) {
    const prefs = {
      theme: theme,
      listStyle: listStyle,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('app_preferences', JSON.stringify(prefs));
  }
  
  function loadAndApplyPreferences() {
    let savedPrefs = localStorage.getItem('app_preferences');
    let themeToApply = 'light';
    let listStyleToApply = 'expanded';
    
    if (savedPrefs) {
      try {
        const parsed = JSON.parse(savedPrefs);
        if (parsed.theme && THEMES.includes(parsed.theme)) {
          themeToApply = parsed.theme;
        }
        if (parsed.listStyle && LIST_STYLES.includes(parsed.listStyle)) {
          listStyleToApply = parsed.listStyle;
        }
      } catch (e) {
        console.warn("Invalid localStorage, using defaults");
      }
    }
    
    applyTheme(themeToApply);
    applyListStyle(listStyleToApply);
    if (themeSelect) themeSelect.value = themeToApply;
    if (listStyleSelect) listStyleSelect.value = listStyleToApply;
  }
  
  function onThemeChange(e) {
    const newTheme = e.target.value;
    applyTheme(newTheme);
    let currentListStyle = getCurrentListStyleFromBody();
    savePreferences(newTheme, currentListStyle);
  }
  
  function onListStyleChange(e) {
    const newStyle = e.target.value;
    applyListStyle(newStyle);
    let currentTheme = getCurrentThemeFromBody();
    savePreferences(currentTheme, newStyle);
  }
  
  function getCurrentThemeFromBody() {
    for (let theme of THEMES) {
      if (bodyEl.classList.contains(`theme-${theme}`)) {
        return theme;
      }
    }
    return 'light';
  }
  
  function getCurrentListStyleFromBody() {
    for (let style of LIST_STYLES) {
      if (bodyEl.classList.contains(`list-style-${style}`)) {
        return style;
      }
    }
    return 'expanded';
  }
  
  function resetToDefaults() {
    const defaultTheme = 'light';
    const defaultListStyle = 'expanded';
    applyTheme(defaultTheme);
    applyListStyle(defaultListStyle);
    savePreferences(defaultTheme, defaultListStyle);
    if (resetBtn) {
      resetBtn.textContent = '✓ Reset!';
      setTimeout(() => {
        if (resetBtn) resetBtn.textContent = '⟳ Reset to Defaults';
      }, 1000);
    }
  }
  
  function init() {
    renderListItems();
    loadAndApplyPreferences();
    
    if (themeSelect) {
      themeSelect.addEventListener('change', onThemeChange);
    }
    if (listStyleSelect) {
      listStyleSelect.addEventListener('change', onListStyleChange);
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', resetToDefaults);
    }
    
    window.addEventListener('storage', (e) => {
      if (e.key === 'app_preferences') {
        loadAndApplyPreferences();
      }
    });
    
    let hasStyle = LIST_STYLES.some(style => bodyEl.classList.contains(`list-style-${style}`));
    if (!hasStyle) {
      applyListStyle('expanded');
    }
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();