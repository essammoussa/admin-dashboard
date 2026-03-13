import { createContext, useContext } from "react";

/** React context that holds the current theme token object */
export const ThemeCtx = createContext(null);

/** Custom hook — shorthand for useContext(ThemeCtx) */
export const useTheme = () => useContext(ThemeCtx);
