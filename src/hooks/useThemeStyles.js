import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { MailCheck, ShoppingBag, UserRoundPlus, Zap } from "lucide-react";

// ─── ICON MAP ─────────────────────────────────────────────────────────────────
/**
 * Maps icon string keys (used in dashboardData.js stats) to Lucide icon components.
 * This avoids switching on the icon name inside every component.
 * Usage: const Icon = statIcons[stat.icon];
 */
export const statIcons = {
    mail: MailCheck,
    cart: ShoppingBag,
    users: UserRoundPlus,
    activity: Zap,
};

// ─── FORMATTING HELPERS ───────────────────────────────────────────────────────
/**
 * Formats a number with readable shorthand:
 *  - ≥1,000,000 → "1.2M"
 *  - ≥1,000     → "1,234" (locale-formatted with commas)
 *  - <1,000     → plain string
 * @param {number} v
 */
export const fmtNum = v =>
    v >= 1e6 ? (v / 1e6).toFixed(1) + "M"
        : v >= 1000 ? v.toLocaleString()
            : String(v);

/**
 * Formats a number as a USD dollar string with 2 decimal places.
 * Example: 4200 → "$4,200.00"
 * @param {number} v
 */
export const fmtMoney = v =>
    "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * Left-pads a number with a leading zero so it is always at least 2 digits.
 * Example: 9 → "09"
 * @param {number} n
 */
export const pad = n => String(n).padStart(2, "0");

// ─── HOOKS ────────────────────────────────────────────────────────────────────
/**
 * useThemeStyles
 * Returns two style-object factory functions pre-loaded with the current theme colours.
 * Used in components that need occasional inline styles alongside class-based styles.
 *
 * @returns {{ btn: Function, inp: Function, T: object }}
 *   btn(overrides) — returns a base button style object merged with overrides
 *   inp(overrides) — returns a base input style object merged with overrides
 *   T              — the raw theme token object from ThemeContext
 */
export function useThemeStyles() {
    const T = useTheme();

    // Base button style factory — call with overrides to customise
    const btn = (x = {}) => ({
        border: "none", cursor: "pointer", borderRadius: 6,
        display: "flex", alignItems: "center", gap: 6,
        fontSize: 13, fontWeight: 600, transition: "all 0.15s",
        ...x,
    });

    // Base input style factory — call with overrides to customise
    const inp = (x = {}) => ({
        background: T.inputBg, border: `1px solid ${T.border}`,
        borderRadius: 6, color: T.text, padding: "8px 12px",
        fontSize: 13, outline: "none", width: "100%",
        ...x,
    });

    return { btn, inp, T };
}

/**
 * useToast
 * Manages a list of in-app toast notification messages.
 * Each toast auto-dismisses after 3.2 seconds.
 *
 * @returns {{ toasts: Array, add: Function, remove: Function }}
 *   toasts          — current list of active toast objects
 *   add(msg, type)  — push a new toast ("success" | "error" | "info")
 *   remove(id)      — immediately remove a toast by its id
 */
export function useToast() {
    const [toasts, setToasts] = useState([]);

    const add = (message, type = "success") => {
        const id = Date.now();
        // Add the new toast to the stack
        setToasts(p => [...p, { id, message, type }]);
        // Schedule auto-removal after 3.2 s
        setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3200);
    };

    // Manual remove — triggered by clicking the X on a toast
    const remove = id => setToasts(p => p.filter(t => t.id !== id));

    return { toasts, add, remove };
}

/**
 * useWindowWidth
 * Returns the current viewport width and updates on every window resize.
 * Defaults to 1280 if called in an SSR/non-browser environment.
 *
 * @returns {number} Current window.innerWidth
 */
export function useWindowWidth() {
    const [w, setW] = useState(
        typeof window !== "undefined" ? window.innerWidth : 1280
    );

    useEffect(() => {
        const handleResize = () => setW(window.innerWidth);
        window.addEventListener("resize", handleResize);
        // Cleanup: remove listener when the component unmounts
        return () => window.removeEventListener("resize", handleResize);
    }, []); // empty deps → only register once on mount

    return w;
}
