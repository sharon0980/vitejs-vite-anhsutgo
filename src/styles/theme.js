/**
 * theme.js
 * ────────
 * Maps the `color` field in eventTypes.js to actual CSS values.
 * To add a new color theme, add one entry here.
 */

export const EVENT_THEMES = {
  pink: {
    bg: "#FBEAF0",
    border: "#F4C0D1",
    accent: "#993556",
    accentLight: "#ED93B1",
    text: "#4B1528",
    badge: "#72243E",
  },
  blue: {
    bg: "#E6F1FB",
    border: "#B5D4F4",
    accent: "#185FA5",
    accentLight: "#85B7EB",
    text: "#042C53",
    badge: "#0C447C",
  },
  amber: {
    bg: "#FAEEDA",
    border: "#FAC775",
    accent: "#854F0B",
    accentLight: "#EF9F27",
    text: "#412402",
    badge: "#633806",
  },
  teal: {
    bg: "#E1F5EE",
    border: "#9FE1CB",
    accent: "#0F6E56",
    accentLight: "#5DCAA5",
    text: "#04342C",
    badge: "#085041",
  },
  purple: {
    bg: "#EEEDFE",
    border: "#CECBF6",
    accent: "#534AB7",
    accentLight: "#AFA9EC",
    text: "#26215C",
    badge: "#3C3489",
  },
  coral: {
    bg: "#FAECE7",
    border: "#F5C4B3",
    accent: "#993C1D",
    accentLight: "#F0997B",
    text: "#4A1B0C",
    badge: "#712B13",
  },
};

export const getTheme = (color) => EVENT_THEMES[color] ?? EVENT_THEMES.blue;
