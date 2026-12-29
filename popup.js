// ==============================================================
// RADINGFILTERYT - POPUP CONTROLLER (PRESETS, SLIDERS & THEMES)
// ==============================================================

// One click preset definitions
const PRESETS = {
  study: { warmth: 40, brightness: 90, contrast: 95, saturation: 90 },
  night: { warmth: 65, brightness: 60, contrast: 92, saturation: 80 },
  paper: { warmth: 85, brightness: 85, contrast: 105, saturation: 60 },
};

const DEFAULTS = {
  filterEnabled: false,
  selectedTheme: "default",
  ...PRESETS.study,
};

// Grab DOM elements
const toggleBtn = document.getElementById("toggleFilterBtn");
const warmthSlider = document.getElementById("warmthSlider");
const brightnessSlider = document.getElementById("brightnessSlider");
const contrastSlider = document.getElementById("contrastSlider");
const saturationSlider = document.getElementById("saturationSlider");

const warmthVal = document.getElementById("warmthVal");
const brightnessVal = document.getElementById("brightnessVal");
const contrastVal = document.getElementById("contrastVal");
const saturationVal = document.getElementById("saturationVal");

const presetChips = document.querySelectorAll(".preset-chip");

// Look & Feel dropdown elements
const lookFeelBtn = document.getElementById("lookFeelBtn");
const themeDropdown = document.getElementById("themeDropdown");

// Active popup state
let filterEnabled = DEFAULTS.filterEnabled;
let selectedTheme = DEFAULTS.selectedTheme;

// ---------------------------
// LOOK & FEEL THEME DROPDOWN
// ---------------------------

function triggerBounce(el) {
  el.classList.remove("m3-bounce");
  void el.offsetWidth;  // Force reflow so repeated clicks re-trigger animation
  el.classList.add("m3-bounce");
}

// Triggers the M3 spring bounce animation every time the button is clicked 
function setDropdownOpen(isOpen) {
  themeDropdown.classList.toggle("open", isOpen);
  lookFeelBtn.setAttribute("aria-expanded", String(isOpen));
}

// Builds the dropdown list dynamically from RFYT_THEMES is themes.js
function renderThemeDropdown() {
  themeDropdown.innerHTML = "";

  Object.entries(RFYT_THEMES).forEach(([key, theme]) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "theme-option";
    option.setAttribute("role", "menuitem");
    option.setAttribute("data-theme", key);

    if (key === selectedTheme) {
      option.classList.add("active");
    }

    option.innerHTML = `
    <span>${theme.name}</span>
      <span class="swatch-group" style="background: ${theme.bg};">
        <span class="swatch-dot" style="background: ${theme.main};"></span>
        <span class="swatch-dot" style="background: ${theme.sub};"></span>
        <span class="swatch-dot" style="background: ${theme.text};"></span>
      </span>
    `;

    option.addEventListener("click", () => {
      selectedTheme = key;
      applyRfytThemeVars(key);
      updateActiveThemeOption();
      chrome.storage.sync.set({ selectedTheme: key });
      triggerBounce(lookFeelBtn);
      setDropdownOpen(false);
    });

    themeDropdown.appendChild(option);
  });
}

function updateActiveThemeOption() {
  themeDropdown.querySelectorAll(".theme-option").forEach((btn) => {
    const isCurrent = btn.getAttribute("data-theme") === selectedTheme;
    btn.classList.toggle("active", isCurrent);
  });
}

// Toggle dropdown on "Look & Feel" btn click
lookFeelBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  triggerBounce(lookFeelBtn);
  const willOpen = !themeDropdown.classList.contains("open");
  setDropdownOpen(willOpen);
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!themeDropdown.contains(e.target) && e.target !== lookFeelBtn) {
    setDropdownOpen(false);
  }
});

// Close dropdown on Esc key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setDropdownOpen(false);
  }
});

// ----------------------------------
// FILTER TOGGLE, PERSETS & SLIDERS
// ----------------------------------

function updateToggleUI() {
  if (filterEnabled) {
    toggleBtn.innerText = "Filter: ON";
    toggleBtn.classList.add("on");
    toggleBtn.classList.remove("off");
  } else {
    toggleBtn.innerText = "Filter: OFF";
    toggleBtn.classList.add("off");
    toggleBtn.classList.remove("on");
  }
}

function updateSliderUI(settings) {
  warmthSlider.value = settings.warmth;
  brightnessSlider.value = settings.brightness;
  contrastSlider.value = settings.contrast;
  saturationSlider.value = settings.saturation;

  warmthVal.innerText = `${settings.warmth}%`;
  brightnessVal.innerText = `${settings.brightness}%`;
  contrastVal.innerText = `${settings.contrast}%`;
  saturationVal.innerText = `${settings.saturation}%`;

  highlightMatchingPreset(settings);
}

function highlightMatchingPreset(settings) {
  presetChips.forEach((chip) => {
    const presetKey = chip.getAttribute("data-preset");
    const p = PRESETS[presetKey];
    const isMatch =
      p &&
      Number(settings.warmth) === p.warmth &&
      Number(settings.brightness) === p.brightness &&
      Number(settings.contrast) === p.contrast &&
      Number(settings.saturation) === p.saturation;

    chip.classList.toggle("active", Boolean(isMatch));
  });
}

function getCurrentSliderValues() {
  return {
    warmth: Number(warmthSlider.value),
    brightness: Number(brightnessSlider.value),
    contrast: Number(contrastSlider.value),
    saturation: Number(saturationSlider.value),
  };
}

// 1. Load saved settings and theme popup opens 
chrome.storage.sync.get(Object.keys(DEFAULTS), (result) => {
  filterEnabled = 
    typeof result.filterEnabled === "boolean"
      ? result.filterEnabled
      : DEFAULTS.filterEnabled;

    selectedTheme = 
    typeof result.selectedTheme === "string" && RFYT_THEMES[result.selectedTheme]
      ? result.selectedTheme
      : DEFAULTS.selectedTheme;

    const settings = {
    warmth: typeof result.warmth === "number" ? result.warmth : DEFAULTS.warmth,
    brightness:
      typeof result.brightness === "number"
        ? result.brightness
        : DEFAULTS.brightness,
    contrast:
      typeof result.contrast === "number" ? result.contrast : DEFAULTS.contrast,
    saturation:
      typeof result.saturation === "number"
        ? result.saturation
        : DEFAULTS.saturation,
  };

  applyRfytThemeVars(selectedTheme);
  renderThemeDropdown();
  updateToggleUI();
  updateSliderUI(settings);
});

// 2. Toggle ON / OFF button
toggleBtn.addEventListener("click", () => {
  filterEnabled = !filterEnabled;
  updateToggleUI();
  chrome.storage.sync.set({ filterEnabled });
});

// 3. Preset chip click handlers
presetChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const presetKey = chip.getAttribute("data-preset");
    const preset = PRESETS[presetKey];
    if (!preset) return;

    filterEnabled = true;
    updateToggleUI();
    updateSliderUI(preset);

    chrome.storage.sync.set({
      filterEnabled: true,
      ...preset,
    });
  });
});

// 4. Individual slider input handlers
[warmthSlider, brightnessSlider, contrastSlider, saturationSlider].forEach(
  (slider) => {
    slider.addEventListener("input", () => {
      const values = getCurrentSliderValues();
      updateSliderUI(values);
      chrome.storage.sync.set(values);
    });
  }
);