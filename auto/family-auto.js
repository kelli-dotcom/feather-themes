// Feather Themes — Family Auto (browser only, zero dependencies)
// Use when a person picks one flagship and wants it to stay that family
// all day, changing only with the time of day.
//
//   import { startFamilyAuto } from "./auto/family-auto.js";
//   startFamilyAuto(heaven, applyTheme);
//
// What it does: it keeps the family you picked. It never switches to
// another flagship. At each window it makes a version of that same
// flagship for that time of day, from the flagship's own colours.
// Morning is the flagship as it is. Midday is brighter and clearer.
// Afternoon is softer. Evening is warmer. Late night is dark, with
// the same warm accent, and no glare. A light flagship after 9 at
// night is always dark. Text is checked against the surface every
// time, and if a version ever fails, the flagship as it is is used
// instead. One timer only, at the next window boundary, no polling.
// Windows (device local time): morning 5 to 11, midday 11 to 2,
// afternoon 2 to 5, evening 5 to 9, late night 9 to 5.
// Source: auto/feather-auto-time.js for the windows, src/engine.mjs
// for the colour math and the contrast check.

import { getWindowForHour, msUntilNextBoundary, FEATHER_THEME_KEY, FEATHER_MODE_KEY } from "./feather-auto-time.js";
import { hslToHex, contrastRatio } from "../src/engine.mjs";

export const FEATHER_FAMILY_KEY = "feather-theme-family";

export function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function shift(hex, dL, sMul) {
  const { h, s, l } = hexToHsl(hex);
  return hslToHex(h, Math.round(s * sMul), l + dL);
}

const WINDOW_WORDS = {
  morning: "Soft and gentle, for the morning.",
  midday: "Bright and clear, for the middle of the day.",
  afternoon: "Softer, for the afternoon.",
  evening: "Warmer and softer, for the evening.",
  "late night": "Dark and quiet, for late at night.",
};

export function getFamilyVariant(flagship, hour) {
  const win = getWindowForHour(hour);
  const t = flagship.tokens;
  const isLight = flagship.tokens.bg && hexToHsl(t.bg).l > 50;
  let tokens;
  if (win.name === "morning") {
    tokens = { ...t };
  } else if (win.name === "midday") {
    tokens = {
      bg: shift(t.bg, isLight ? 2 : 2, 1),
      surface: shift(t.surface, isLight ? 0 : 2, 1),
      surfaceSolid: shift(t.surfaceSolid || t.surface, isLight ? 0 : 2, 1),
      border: shift(t.border, 0, 1),
      text: shift(t.text, isLight ? -2 : 1, 1),
      muted: shift(t.muted, isLight ? -2 : 1, 1),
      accent: t.accent,
    };
  } else if (win.name === "afternoon") {
    tokens = {
      bg: shift(t.bg, 0, 0.7), surface: shift(t.surface, 0, 0.7),
      surfaceSolid: shift(t.surfaceSolid || t.surface, 0, 0.7),
      border: shift(t.border, 0, 0.7), text: shift(t.text, 0, 0.85),
      muted: shift(t.muted, 0, 0.85), accent: t.accent,
    };
  } else if (win.name === "evening") {
    tokens = {
      bg: shift(t.bg, isLight ? -6 : -2, 1), surface: shift(t.surface, isLight ? -4 : -2, 1),
      surfaceSolid: shift(t.surfaceSolid || t.surface, isLight ? -4 : -2, 1),
      border: shift(t.border, 0, 1), text: shift(t.text, 0, 1),
      muted: shift(t.muted, 0, 1), accent: t.accent,
    };
  } else {
    // Late night: a dark flagship is already dark, keep it as it is.
    // A light flagship is rebuilt dark, in its own accent colour.
    if (!isLight) {
      tokens = { ...t };
    } else {
      const a = hexToHsl(t.accent);
      tokens = {
        bg: hslToHex(a.h, 20, 6), surface: hslToHex(a.h, 20, 11),
        surfaceSolid: hslToHex(a.h, 20, 11), border: hslToHex(a.h, 20, 24),
        text: hslToHex(a.h, 14, 96), muted: hslToHex(a.h, 16, 72),
        accent: hslToHex(a.h, a.s, 62),
      };
    }
  }
  // Never ship a version people cannot read. Fall back to the flagship.
  const surface = tokens.surfaceSolid || tokens.surface;
  if (contrastRatio(tokens.text, surface) < 4.5 || contrastRatio(tokens.muted, surface) < 4.5) {
    tokens = { ...t };
  }
  return {
    id: `${flagship.id}-${win.name.replace(" ", "-")}`,
    label: `${flagship.label || flagship.id} ${win.name}`,
    state: win.name, mode: hexToHsl(tokens.bg).l > 50 ? "light" : "dark",
    tokens, purpose: WINDOW_WORDS[win.name],
  };
}

let timerId = null;

export function startFamilyAuto(flagship, apply) {
  if (!flagship || !flagship.tokens || typeof apply !== "function") return null;
  try {
    window.localStorage.setItem(FEATHER_FAMILY_KEY, flagship.id);
    window.localStorage.setItem(FEATHER_MODE_KEY, "family");
  } catch (_err) {}
  const run = () => {
    try {
      if (window.localStorage.getItem(FEATHER_MODE_KEY) !== "family") return null;
    } catch (_err) {}
    const variant = getFamilyVariant(flagship, new Date().getHours());
    apply(variant);
    try { window.localStorage.setItem(FEATHER_THEME_KEY, variant.id); } catch (_err) {}
    timerId = setTimeout(() => { const v = run(); if (v) startFamilyAuto(flagship, apply); }, msUntilNextBoundary(new Date()));
    return variant;
  };
  if (timerId !== null) { clearTimeout(timerId); timerId = null; }
  return run();
}

export function stopFamilyAuto() {
  if (timerId !== null) { clearTimeout(timerId); timerId = null; }
}

if (typeof window !== "undefined") {
  window.FeatherFamilyAuto = { startFamilyAuto, stopFamilyAuto, getFamilyVariant, hexToHsl };
}
