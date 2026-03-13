import { createContext, useContext } from "react";

/**
 * ThemeContext
 * Provides the active theme token object (DARK or LIGHT) to the component tree.
 * The value is the full theme object from src/data/theme.js, extended with the
 * user's chosen accent colour at runtime (set in App.jsx via handleSetAccent).

/** React context that holds the current theme token object */
export const ThemeCtx = createContext(null);

/** Custom hook — shorthand for useContext(ThemeCtx) */
export const useTheme = () => useContext(ThemeCtx);
