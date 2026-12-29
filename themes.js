// =========================================================
// READINGFILTERYT - MOKNEYTYPE THEME DEFINITIONS
// Single source of truth used by both popup.js and notes.js
// =========================================================

const RFYT_THEMES = {
  default: {
    name: "Default (M3 Dark)",
    bg: "#141318",
    subAlt: "#201f25",
    surfaceHigh: "#2b2930",
    main: "#f8bd67",
    onMain: "#422b00",
    sub: "#cac4d0",
    text: "#e6e1e9",
    outline: "#49454f",
  },
  red_dragon: {
    name: "Red Dragon",
    bg: "#1a0b0c",
    subAlt: "#241011",
    surfaceHigh: "#331618",
    main: "#ff3a32",
    onMain: "#1a0b0c",
    sub: "#e2a528",
    text: "#f0e1e1",
    outline: "#4a1e21",
  },
  dracula: {
    name: "Dracula",
    bg: "#282a36",
    subAlt: "#21222c",
    surfaceHigh: "#383a59",
    main: "#bd93f9",
    onMain: "#1d1e26",
    sub: "#6272a4",
    text: "#f8f8f2",
    outline: "#4d5270",
  },
  red_samurai: {
    name: "Red Samurai",
    bg: "#84202c",
    subAlt: "#6f1a24",
    surfaceHigh: "#5a141c",
    main: "#c79e6e",
    onMain: "#2b0a0e",
    sub: "#d4a88c",
    text: "#e2dad0",
    outline: "#9e3541",
  },
  phantom: {
    name: "Phantom",
    bg: "#211333",
    subAlt: "#1a0f29",
    surfaceHigh: "#2d1a45",
    main: "#a882dd",
    onMain: "#180d26",
    sub: "#6f5396",
    text: "#e6dff0",
    outline: "#452b69",
  },
  shadow: {
    name: "Shadow",
    bg: "#000000",
    subAlt: "#121212",
    surfaceHigh: "#1e1e1e",
    main: "#eeeeee",
    onMain: "#000000",
    sub: "#555555",
    text: "#d4d4d4",
    outline: "#333333",
  },
  matrix: {
    name: "Matrix",
    bg: "#000000",
    subAlt: "#071406",
    surfaceHigh: "#0d240b",
    main: "#15ff00",
    onMain: "#001a00",
    sub: "#0a6b00",
    text: "#d1ffcd",
    outline: "#114d0c",
  },
  cyberspace: {
    name: "Cyberspace",
    bg: "#181c18",
    subAlt: "#131613",
    surfaceHigh: "#222922",
    main: "#00ce7c",
    onMain: "#091c14",
    sub: "#9578d3",
    text: "#c2fbe1",
    outline: "#2c3d32",
  },
  paper: {
    name: "Paper",
    bg: "#eeeeee",
    subAlt: "#dddddd",
    surfaceHigh: "#cfcfcf",
    main: "#444444",
    onMain: "#eeeeee",
    sub: "#5a5a5a",
    text: "#444444",
    outline: "#c4c4c4",
  },
  cheesecake: {
    name: "Cheesecake",
    bg: "#fdf0d5",
    subAlt: "#f3e2bf",
    surfaceHigh: "#e8d2a6",
    main: "#8e2949",
    onMain: "#fdf0d5",
    sub: "#d91c81",
    text: "#3a3335",
    outline: "#dfc79b",
  },
  taro: {
    name: "Taro",
    bg: "#b3baff",
    subAlt: "#a3abf2",
    surfaceHigh: "#939ce6",
    main: "#130f1a",
    onMain: "#e8e6f5",
    sub: "#6f6c91",
    text: "#130f1a",
    outline: "#828bd9",
  },
  retro: {
    name: "Retro",
    bg: "#dad3c1",
    subAlt: "#cbc3ae",
    surfaceHigh: "#bcb39b",
    main: "#1d1b17",
    onMain: "#dad3c1",
    sub: "#7c7566",
    text: "#1d1b17",
    outline: "#b0a68e",
  },
  passion_fruit: {
    name: "Passion Fruit",
    bg: "#7c2142",
    subAlt: "#661b36",
    surfaceHigh: "#52152b",
    main: "#f4a3b4",
    onMain: "#3d0f20",
    sub: "#c96e84",
    text: "#ffffff",
    outline: "#9c385a",
  },
};

// Returns the selected theme object, falling back safely to Default
function getRfytTheme(themeKey) {
  return RFYT_THEMES[themeKey] || RFYT_THEMES.default;
}

// Applies a theme's exact palette onto a root element's CSS variables
// Works for both popup.html (:root) and YT injected sidebar variables
function applyRfytThemeVars(themeKey, targetEl = document.documentElement) {
  const t = getRfytTheme(themeKey);

  // Popup CSS tokens
  targetEl.style.setProperty("--surface", t.bg);
  targetEl.style.setProperty("--surface-container", t.subAlt);
  targetEl.style.setProperty("--surface-container-high", t.surfaceHigh);
  targetEl.style.setProperty("--on-surface", t.text);
  targetEl.style.setProperty("--on-surface-variant", t.sub);
  targetEl.style.setProperty("--primary", t.main);
  targetEl.style.setProperty("--on-primary", t.onMain);
  targetEl.style.setProperty("--primary-container", t.surfaceHigh);
  targetEl.style.setProperty("--outline", t.outline);

  // Notes sidebar / M3 modal CSS tokens
  targetEl.style.setProperty("--md-sys-color-surface", t.bg);
  targetEl.style.setProperty("--md-sys-color-surface-container-low", t.bg);
  targetEl.style.setProperty("--md-sys-color-surface-container", t.subAlt);
  targetEl.style.setProperty(
    "--md-sys-color-surface-container-high",
    t.surfaceHigh,
  );
  targetEl.style.setProperty("--md-sys-color-on-surface", t.text);
  targetEl.style.setProperty("--md-sys-color-on-surface-variant", t.sub);
  targetEl.style.setProperty("--md-sys-color-primary", t.main);
  targetEl.style.setProperty("--md-sys-color-on-primary", t.onMain);
  targetEl.style.setProperty("--md-sys-color-primary-container", t.surfaceHigh);
  targetEl.style.setProperty("--md-sys-color-secondary-container", t.subAlt);
  targetEl.style.setProperty("--md-sys-color-on-secondary-container", t.text);
  targetEl.style.setProperty("--md-sys-color-outline", t.outline);
}
