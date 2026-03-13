/**
 * theme.js
 * Defines the two theme token objects used by ThemeContext.
 * App.jsx merges the active token object with the user's chosen accent colour
 * and passes it as the ThemeCtx value so every component can read it via useTheme().
 *
 * Token keys:
 *  bg        - page / viewport background
 *  panel     - sidebar and topbar surface colour
 *  card      - widget / card background
 *  border    - subtle separator line colour
 *  accent    - primary brand colour (overridden at runtime by user choice)
 *  text      - primary body text
 *  subtext   - secondary descriptive text
 *  muted     - placeholder, label, and disabled text
 *  inputBg   - form field background
 *  rowHover  - table row hover highlight
 *  inv       - inverted surface (button text colour when bg is accent)
 */

/** Dark theme — high-contrast dark navy palette */
export const DARK = {
    bg: "#0f1724",
    panel: "#111827",
    card: "#1a2332",
    border: "rgba(255,255,255,0.07)",
    accent: "#4fc3f7",                        // default; overridden by user
    text: "#ffffff",
    subtext: "rgba(255,255,255,0.75)",
    muted: "rgba(255,255,255,0.42)",
    inputBg: "rgba(255,255,255,0.05)",
    rowHover: "rgba(255,255,255,0.025)",
    inv: "#0a1929",
};

/** Light theme — off-white / pale-blue palette */
export const LIGHT = {
    bg: "#eef2f7",
    panel: "#ffffff",
    card: "#f5f7fb",
    border: "rgba(0,0,0,0.09)",
    accent: "#0288d1",                        // slightly darker blue for readability on light
    text: "#0d1b2a",
    subtext: "rgba(0,0,0,0.72)",
    muted: "rgba(0,0,0,0.40)",
    inputBg: "rgba(0,0,0,0.04)",
    rowHover: "rgba(0,0,0,0.025)",
    inv: "#ffffff",
};
