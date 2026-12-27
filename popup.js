// ========================================================
// READINGFILTERYT - POPUP CONTROLLER (PRESETS & SLIDERS)
// ========================================================

// One-click preset definitions
const PRESETS = {
  study: { warmth: 40, brightness: 90, contrast: 95, saturation: 90 },
  night: { warmth: 65, brightness: 60, contrast: 92, saturation: 80 },
  paper: { warmth: 85, brightness: 85, contrast: 105, saturation: 60 },
};

const DEFAULTS = {
  filterEnabled: false,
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

// Tracks current toggle state inside the popup
let filterEnabled = DEFAULTS.filterEnabled;

// Update the toggle btn text and M3 popup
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

// Updates all 4 slider positions and percentage labels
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

// Highlights a preset chip only if all 4 sliders match that preset exactly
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

// Reads current slider values as numbers
function getCurrentSliderValues() {
  return {
    warmth: Number(warmthSlider.value),
    brightness: Number(brightnessSlider.value),
    contrast: Number(contrastSlider.value),
    saturation: Number(saturationSlider.value),
  };
}

// 1. Load saved settings when the popup opens
chrome.storage.sync.get(Object.keys(DEFAULTS), (result) => {
  filterEnabled =
    typeof result.filterEnabled === "boolean"
      ? result.filterEnabled
      : DEFAULTS.filterEnabled;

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

  updateToggleUI();
  updateSliderUI(settings);
});

// 2. Toggle ON / OFF button
toggleBtn.addEventListener("click", () => {
  filterEnabled = !filterEnabled;
  updateToggleUI();
  chrome.storage.sync.set({ filterEnabled });
});

// 3. Preset chip click handlers (applies values & turns filter ON automatically)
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

// 4. Individual slider input handlers (live preview + instant sync)
[warmthSlider, brightnessSlider, contrastSlider, saturationSlider].forEach(
  (slider) => {
    slider.addEventListener("input", () => {
      const values = getCurrentSliderValues();
      updateSliderUI(values);
      chrome.storage.sync.set(values);
    });
  },
);
