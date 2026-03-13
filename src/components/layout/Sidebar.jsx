import { useProfile } from "../../context/ProfileContext";
import { useWindowWidth } from "../../hooks/useThemeStyles";
import { NAV } from "../../data/navigation";

/**
 * NavItem component
 * Renders a single navigation link inside the sidebar.
 * Highlights itself when its label matches the currently active page.
 *
 * @param {{ label: string, icon: Component, section: string }} item - Nav entry from NAV data
 * @param {string}   active    - Label of the currently active page
 * @param {Function} setActive - Callback to change the active page when clicked
 */
function NavItem({ item, active, setActive }) {
    const isActive = active === item.label;
    const Icon = item.icon;

    return (
        <div
            onClick={() => setActive(item.label)}
            // Append "is-active" class for the currently selected page
            className={`nav-item ${isActive ? "is-active" : ""}`}
        >
            <Icon size={18} strokeWidth={1.5} />
            <span>{item.label}</span>
        </div>
    );
}

/**
 * SidebarInner component
 * The actual content of the sidebar: brand name, user profile block,
 * and the grouped navigation links.
 * Extracted into its own component so the same content can be used
 * in both the desktop sidebar and the mobile overlay sidebar.
 *
 * @param {string}   active    - Currently active page label
 * @param {Function} setActive - Callback to change the active page
 */
function SidebarInner({ active, setActive }) {
    const { profile } = useProfile();

    // Build display values from the profile context
    const initials = `${profile.firstName[0]}${profile.lastName[0]}`;
    const fullName = `${profile.firstName} ${profile.lastName}`;

    return (
        <>
            {/* ── Top: brand name + user avatar block ───────────────────── */}
            <div className="sidebar__top">
                {/* Application brand / logo text */}
                <div className="sidebar__brand">ADMIN</div>

                {/* User profile summary card */}
                <div className="sidebar__profile">
                    <div className="sidebar__avatar">{initials}</div>
                    <div className="sidebar__name">{fullName}</div>
                    <div className="sidebar__title">{profile.title}</div>
                </div>
            </div>

            {/* ── Nav sections: Dashboard, Data, Pages, Charts ──────────── */}
            <nav className="sidebar__nav">
                {["Dashboard", "Data", "Pages", "Charts"].map(sec => (
                    <div key={sec}>
                        {/* Section group label (uppercase, muted) */}
                        <div className="nav-section__label">{sec}</div>

                        {/* Render only the nav items that belong to this section */}
                        {NAV.filter(i => i.section === sec).map(item => (
                            <NavItem key={item.label} item={item} active={active} setActive={setActive} />
                        ))}
                    </div>
                ))}
            </nav>
        </>
    );
}

/**
 * Sidebar component
 * Adaptive sidebar — renders as a fixed overlay on mobile,
 * and as an inline collapsible panel on desktop.
 *
 * On mobile (< 768 px):
 *  - When collapsed: returns null (hidden entirely)
 *  - When open: renders a dark backdrop + fixed side panel
 *
 * On desktop:
 *  - Width animates to 0 when collapsed (via CSS transition + "is-collapsed" class)
 *
 * @param {boolean}  collapsed  - Whether the sidebar is in its hidden/closed state
 * @param {string}   active     - Currently active page label
 * @param {Function} setActive  - Callback to change the active page
 * @param {Function} onClose    - Callback to close the sidebar (used by mobile overlay)
 */
export default function Sidebar({ collapsed, active, setActive, onClose }) {
    const w = useWindowWidth();
    const isMobile = w < 768;

    // ── Mobile layout ──────────────────────────────────────────────────────────
    if (isMobile) {
        // Hide completely when collapsed on mobile
        if (collapsed) return null;

        return (
            <>
                {/* Dark backdrop — clicking it closes the sidebar */}
                <div onClick={onClose} className="sidebar-overlay" />

                {/* Fixed side panel that slides in from the left */}
                <aside className="sidebar--mobile">
                    {/* After selecting a page on mobile, also close the sidebar */}
                    <SidebarInner
                        active={active}
                        setActive={p => { setActive(p); onClose(); }}
                    />
                </aside>
            </>
        );
    }

    // ── Desktop layout ─────────────────────────────────────────────────────────
    return (
        // "is-collapsed" triggers CSS width transition to 0
        <aside className={`sidebar ${collapsed ? "is-collapsed" : ""}`}>
            <SidebarInner active={active} setActive={setActive} />
        </aside>
    );
}
