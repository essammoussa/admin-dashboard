import { useState } from "react";
import { Search, Bell, Settings, Moon, Sun, Menu, Download, X } from "lucide-react";

/**
 * Header component (Topbar)
 * Renders the fixed top navigation bar that sits above all page content.
 *
 * Responsibilities:
 *  - Hamburger button to collapse/expand the sidebar
 *  - Global search input (UI only — no backend search yet)
 *  - Dark/light theme toggle
 *  - Notification bell with unread count dot and dropdown list
 *  - Settings shortcut icon that navigates to the Settings page
 *  - "Download Reports" button that triggers a JSON export
 *
 * @param {Function} toggleSidebar  - Flips sidebar open/collapsed state in App
 * @param {Function} setPage        - Navigates to a named page (e.g. "Settings")
 * @param {boolean}  darkMode       - Whether dark mode is currently active
 * @param {Function} toggleDark     - Flips darkMode in App state
 * @param {Array}    notifs         - Array of notification objects
 * @param {Function} setNotifs      - Updates the notifications list in App state
 * @param {Function} onDownload     - Triggers the report JSON download + success toast
 */
export default function Header({ toggleSidebar, setPage, darkMode, toggleDark, notifs, setNotifs, onDownload }) {
    // Controls whether the notification dropdown is visible
    const [showNotifs, setShowNotifs] = useState(false);

    // Count how many notifications have not been read yet (used for the red dot)
    const unread = notifs.filter(n => !n.read).length;

    return (
        <header className="topbar">
            {/* ── Left side: hamburger + search ─────────────────────────── */}
            <div className="topbar__left">
                {/* Hamburger button — toggles sidebar collapse */}
                <button className="btn btn--icon-tight" onClick={toggleSidebar}>
                    <Menu size={22} strokeWidth={1.5} />
                </button>

                {/* Inline search bar (cosmetic — no live search wired up yet) */}
                <div className="topbar__search">
                    <Search size={15} strokeWidth={1.5} color="var(--muted)" />
                    <input className="input input--plain topbar__search-input" placeholder="Search" />
                </div>
            </div>

            {/* ── Right side: actions ────────────────────────────────────── */}
            <div className="topbar__actions">
                {/* Dark / light mode toggle — icon changes based on current mode */}
                <button className="btn btn--icon" onClick={toggleDark} title={darkMode ? "Light mode" : "Dark mode"}>
                    {darkMode ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
                </button>

                {/* Notification bell + dropdown panel */}
                <div className="notif">
                    <button className="btn btn--icon" onClick={() => setShowNotifs(p => !p)}>
                        <Bell size={20} strokeWidth={1.5} />
                        {/* Red dot only shown when there are unread notifications */}
                        {unread > 0 && <span className="notif__dot" />}
                    </button>

                    {/* Notification dropdown panel — rendered only when open */}
                    {showNotifs && (
                        <div className="notif-menu">
                            <div className="notif-menu__head">
                                <span className="notif-menu__title">
                                    Notifications
                                    {/* Badge showing unread count */}
                                    {unread > 0 && <span className="notif-menu__badge">{unread}</span>}
                                </span>
                                {/* Mark all as read — updates every notification's read flag */}
                                <button
                                    className="btn btn--link"
                                    onClick={() => setNotifs(ns => ns.map(n => ({ ...n, read: true })))}
                                >
                                    Mark all read
                                </button>
                            </div>

                            <div className="notif-menu__list">
                                {notifs.map(n => (
                                    <div
                                        key={n.id}
                                        // Highlight row if the notification hasn't been read
                                        className={`notif-item ${n.read ? "" : "notif-item--unread"}`}
                                    >
                                        {/* Coloured dot indicates the notification type (info/success/warning/error) */}
                                        <div className={`notif-item__dot notif-item__dot--${n.type}`} />

                                        {/* Text content */}
                                        <div className="flex-1">
                                            <div className="notif-item__title">{n.title}</div>
                                            <div className="notif-item__body">{n.body}</div>
                                            <div className="notif-item__time">{n.time}</div>
                                        </div>

                                        {/* Dismiss individual notification */}
                                        <button
                                            className="btn btn--icon-tight"
                                            onClick={() => setNotifs(ns => ns.filter(x => x.id !== n.id))}
                                        >
                                            <X size={14} strokeWidth={1.5} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Navigate directly to the Settings page */}
                <button className="btn btn--icon" onClick={() => setPage("Settings")}>
                    <Settings size={20} strokeWidth={1.5} />
                </button>

                {/* Download dashboard data as a JSON report file */}
                <button className="btn btn--download" onClick={onDownload}>
                    <Download size={14} strokeWidth={1.5} />
                    <span className="topbar__download-label">DOWNLOAD REPORTS</span>
                </button>
            </div>
        </header>
    );
}
