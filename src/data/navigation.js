/**
 * navigation.js
 * Defines the sidebar navigation structure and shared calendar constants.
 *
 * NAV — array of nav entries consumed by Sidebar.jsx.
 *   Each entry has:
 *     section : groups items under a labelled heading (Dashboard / Data / Pages / Charts)
 *     label   : the display name AND the key used in App.jsx renderPage() switch
 *     icon    : Lucide icon component rendered next to the label
 *
 * WEEKDAYS    — short day-name array used by calendar headers (index 0 = Sunday)
 * MONTHS      — full month name array used by calendar navigation
 * EVENT_TYPES — valid values for a calendar event's type field
 * EVENT_COLORS — preset colour palette for calendar event colour picker
 */

import {
    LayoutDashboard, Users2, ContactRound, Receipt, UserCircle2,
    CalendarDays, CircleHelp, ChartBar, ChartLine, ChartPie, Globe,
} from "lucide-react";

/**
 * Main navigation entries.
 * The label must exactly match the case strings used in App.jsx's renderPage() switch.
 */
export const NAV = [
    // ── Dashboard section ──────────────────────────────────────────────────────
    { section: "Dashboard", label: "Dashboard", icon: LayoutDashboard },

    // ── Data section ───────────────────────────────────────────────────────────
    { section: "Data", label: "Manage Team", icon: Users2 },
    { section: "Data", label: "Contacts Information", icon: ContactRound },
    { section: "Data", label: "Invoices Balances", icon: Receipt },

    // ── Pages section ──────────────────────────────────────────────────────────
    { section: "Pages", label: "Profile Form", icon: UserCircle2 },
    { section: "Pages", label: "Calendar", icon: CalendarDays },

    // ── Charts section ─────────────────────────────────────────────────────────
    { section: "Charts", label: "Bar Chart", icon: ChartBar },
    { section: "Charts", label: "Line Chart", icon: ChartLine },
    { section: "Charts", label: "Pie Chart", icon: ChartPie },
    { section: "Charts", label: "Geography Chart", icon: Globe },
];

/** Short weekday names used as column headers in calendar views (Sunday-first) */
export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Full month names used for calendar month navigation labels */
export const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

/** Allowed values for a calendar event's type field (shown as a badge on each event) */
export const EVENT_TYPES = ["meeting", "call", "deadline", "review", "event", "reminder"];

/** Colour palette shown in the event colour picker on the Calendar page */
export const EVENT_COLORS = [
    "#4fc3f7", // sky blue
    "#7c4dff", // purple
    "#26a69a", // teal
    "#ef5350", // red
    "#ffb74d", // amber
    "#66bb6a", // green
    "#ff8a65", // orange
    "#ec407a", // pink
];
