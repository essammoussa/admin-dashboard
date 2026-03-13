/**
 * dashboardData.js
 * All application mock / seed data used across pages.
 * Centralising data here means page components never hard-code values —
 * they import from this file so that updating a single entry propagates everywhere.
 *
 * Exports:
 *  SOURCE        — dashboard KPI stats, chart series, transactions, pie/bar/geo data
 *  INIT_CONTACTS — starting list of contacts for the Contacts page
 *  INIT_TEAM     — starting list of team members for the Manage Team page
 *  INIT_INVOICES — starting list of invoices for the Invoices page
 *  INIT_NOTIFS   — starting notification list used by the bell in the Header
 *  INIT_EVENTS   — starting calendar events for the Calendar page
 *  EMPTY_MEMBER / EMPTY_CONTACT / EMPTY_INV / EMPTY_EVENT
 *                — blank form defaults used when opening "add new" forms
 */

// ─── DASHBOARD / CHART DATA ───────────────────────────────────────────────────
export const SOURCE = {

    // Top-row KPI stat cards shown on the Dashboard
    stats: [
        { title: "Emails Sent", value: 12361, change: 14, progress: 72, icon: "mail" },
        { title: "Sales Obtained", value: 431225, change: 21, progress: 63, icon: "cart" },
        { title: "New Clients", value: 32441, change: 5, progress: 45, icon: "users" },
        { title: "Traffic Received", value: 1325134, change: 43, progress: 91, icon: "activity" },
    ],

    // Total revenue figure shown in the revenue widget header
    revenueGenerated: 59342.32,

    // Monthly revenue by country — drives the multi-line Revenue chart
    revenueChart: [
        { month: "Jan", usa: 4200, france: 2400, japan: 2100 }, { month: "Feb", usa: 3800, france: 2600, japan: 2000 },
        { month: "Mar", usa: 4500, france: 3100, japan: 2400 }, { month: "Apr", usa: 4700, france: 3300, japan: 2600 },
        { month: "May", usa: 5200, france: 3500, japan: 2800 }, { month: "Jun", usa: 5600, france: 3700, japan: 3000 },
        { month: "Jul", usa: 6000, france: 3900, japan: 3300 }, { month: "Aug", usa: 6200, france: 4100, japan: 3500 },
        { month: "Sep", usa: 6500, france: 4300, japan: 3600 }, { month: "Oct", usa: 6900, france: 4600, japan: 3900 },
        { month: "Nov", usa: 7200, france: 4800, japan: 4100 }, { month: "Dec", usa: 7600, france: 5200, japan: 4500 },
    ],

    // Recent transactions shown in the transactions list widget
    transactions: [
        { id: "TXN1001", user: "john_doe", date: "2025-01-03", amount: 54.21 },
        { id: "TXN1002", user: "sarah_smith", date: "2025-01-04", amount: 134.99 },
        { id: "TXN1003", user: "alex_walker", date: "2025-01-05", amount: 43.95 },
        { id: "TXN1004", user: "jane_doe", date: "2025-01-06", amount: 210.50 },
        { id: "TXN1005", user: "michael_brown", date: "2025-01-07", amount: 76.10 },
        { id: "TXN1006", user: "emma_johnson", date: "2025-01-08", amount: 88.45 },
        { id: "TXN1007", user: "liam_martin", date: "2025-01-09", amount: 132.00 },
        { id: "TXN1008", user: "olivia_clark", date: "2025-01-10", amount: 65.75 },
        { id: "TXN1009", user: "noah_thomas", date: "2025-01-11", amount: 44.20 },
        { id: "TXN1010", user: "ava_wilson", date: "2025-01-12", amount: 199.99 },
    ],

    // Traffic source breakdown — drives the Pie Chart page
    pieData: [
        { id: "Direct", label: "Direct", value: 35, color: "#4fc3f7" },
        { id: "Email", label: "Email", value: 25, color: "#7c4dff" },
        { id: "Social", label: "Social", value: 20, color: "#26a69a" },
        { id: "Referral", label: "Referral", value: 12, color: "#ffb74d" },
        { id: "Organic", label: "Organic", value: 8, color: "#ef5350" },
    ],

    // Monthly sales totals — drives the Bar Chart page
    barChart: [
        { month: "Jan", sales: 4200 }, { month: "Feb", sales: 3800 }, { month: "Mar", sales: 4500 },
        { month: "Apr", sales: 4700 }, { month: "May", sales: 5200 }, { month: "Jun", sales: 5600 },
        { month: "Jul", sales: 6000 }, { month: "Aug", sales: 6200 }, { month: "Sep", sales: 6500 },
        { month: "Oct", sales: 6900 }, { month: "Nov", sales: 7200 }, { month: "Dec", sales: 7600 },
    ],

    // Food-category sales by country — drives the stacked bar on the Bar Chart page
    salesQuantity: [
        { country: "AD", burger: 400, fries: 240, kebab: 240 }, { country: "AE", burger: 300, fries: 139, kebab: 221 },
        { country: "AF", burger: 200, fries: 980, kebab: 229 }, { country: "AG", burger: 278, fries: 390, kebab: 200 },
        { country: "AI", burger: 189, fries: 480, kebab: 218 }, { country: "AL", burger: 239, fries: 380, kebab: 250 },
        { country: "AM", burger: 349, fries: 430, kebab: 210 },
    ],

    // Geographic traffic data — drives the Geography Chart (world map) page
    geographyTraffic: [
        { id: "USA", country: "United States", code: "US", value: 350 },
        { id: "CAN", country: "Canada", code: "CA", value: 120 },
        { id: "BRA", country: "Brazil", code: "BR", value: 210 },
        { id: "GBR", country: "United Kingdom", code: "GB", value: 190 },
        { id: "FRA", country: "France", code: "FR", value: 170 },
        { id: "DEU", country: "Germany", code: "DE", value: 160 },
        { id: "IND", country: "India", code: "IN", value: 300 },
        { id: "CHN", country: "China", code: "CN", value: 280 },
        { id: "JPN", country: "Japan", code: "JP", value: 220 },
        { id: "AUS", country: "Australia", code: "AU", value: 140 },
        { id: "MEX", country: "Mexico", code: "MX", value: 95 },
        { id: "ARG", country: "Argentina", code: "AR", value: 78 },
        { id: "ZAF", country: "South Africa", code: "ZA", value: 85 },
        { id: "NGA", country: "Nigeria", code: "NG", value: 62 },
        { id: "EGY", country: "Egypt", code: "EG", value: 70 },
        { id: "RUS", country: "Russia", code: "RU", value: 195 },
        { id: "TUR", country: "Turkey", code: "TR", value: 88 },
        { id: "SAU", country: "Saudi Arabia", code: "SA", value: 105 },
        { id: "KOR", country: "South Korea", code: "KR", value: 165 },
        { id: "IDN", country: "Indonesia", code: "ID", value: 130 },
        { id: "ESP", country: "Spain", code: "ES", value: 112 },
        { id: "ITA", country: "Italy", code: "IT", value: 122 },
        { id: "NLD", country: "Netherlands", code: "NL", value: 98 },
        { id: "SWE", country: "Sweden", code: "SE", value: 74 },
        { id: "CHE", country: "Switzerland", code: "CH", value: 66 },
        { id: "POL", country: "Poland", code: "PL", value: 59 },
        { id: "THA", country: "Thailand", code: "TH", value: 88 },
        { id: "VNM", country: "Vietnam", code: "VN", value: 76 },
        { id: "PHL", country: "Philippines", code: "PH", value: 82 },
        { id: "MYS", country: "Malaysia", code: "MY", value: 71 },
    ],
};

// ─── CONTACTS ─────────────────────────────────────────────────────────────────
/** Initial contact list — loaded into Contacts page local state on mount */
export const INIT_CONTACTS = [
    { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 555-0101", company: "TechCorp", website: "techcorp.com", role: "Manager" },
    { id: 2, name: "Sarah Smith", email: "sarah@example.com", phone: "+1 555-0102", company: "DesignHub", website: "designhub.io", role: "Designer" },
    { id: 3, name: "Alex Walker", email: "alex@example.com", phone: "+1 555-0103", company: "DevStudio", website: "devstudio.net", role: "Developer" },
    { id: 4, name: "Jane Doe", email: "jane@example.com", phone: "+1 555-0104", company: "MarketPro", website: "marketpro.co", role: "Analyst" },
    { id: 5, name: "Michael Brown", email: "michael@example.com", phone: "+1 555-0105", company: "CloudSys", website: "cloudsys.com", role: "Engineer" },
    { id: 6, name: "Emma Johnson", email: "emma@example.com", phone: "+1 555-0106", company: "DataLab", website: "datalab.ai", role: "Scientist" },
    { id: 7, name: "Liam Martin", email: "liam@example.com", phone: "+1 555-0107", company: "SalesTone", website: "salestone.com", role: "Sales" },
    { id: 8, name: "Olivia Clark", email: "olivia@example.com", phone: "+1 555-0108", company: "Fintech Inc", website: "fintech.io", role: "CFO" },
];

// ─── TEAM ─────────────────────────────────────────────────────────────────────
/**
 * Initial team member list — loaded into Manage Team page local state on mount.
 * level values control the coloured role badge: "admin" | "manager" | "user"
 */
export const INIT_TEAM = [
    { id: 1, name: "Essam moussa", email: "essam@admin.com", role: "VP Admin", dept: "Executive", status: "active", joined: "2020-01-15", level: "admin" },
    { id: 2, name: "John Doe", email: "john@admin.com", role: "Manager", dept: "Sales", status: "active", joined: "2021-03-10", level: "manager" },
    { id: 3, name: "Sarah Smith", email: "sarah@admin.com", role: "Designer", dept: "Creative", status: "active", joined: "2021-07-22", level: "user" },
    { id: 4, name: "Alex Walker", email: "alex@admin.com", role: "Developer", dept: "Engineering", status: "active", joined: "2022-01-05", level: "user" },
    { id: 5, name: "Jane Doe", email: "jane@admin.com", role: "Analyst", dept: "Finance", status: "inactive", joined: "2022-04-18", level: "user" },
    { id: 6, name: "Michael Brown", email: "michael@admin.com", role: "Engineer", dept: "Engineering", status: "active", joined: "2022-06-30", level: "user" },
    { id: 7, name: "Emma Johnson", email: "emma@admin.com", role: "Scientist", dept: "Research", status: "active", joined: "2023-02-14", level: "user" },
    { id: 8, name: "Liam Martin", email: "liam@admin.com", role: "Sales Lead", dept: "Sales", status: "active", joined: "2023-05-01", level: "manager" },
];

// ─── INVOICES ─────────────────────────────────────────────────────────────────
/** Initial invoice list — loaded into Invoices page local state on mount */
export const INIT_INVOICES = [
    { id: "INV-001", client: "TechCorp", amount: 4200.00, due: "2025-02-01", issued: "2025-01-01", status: "paid" },
    { id: "INV-002", client: "DesignHub", amount: 1800.50, due: "2025-02-15", issued: "2025-01-15", status: "pending" },
    { id: "INV-003", client: "DevStudio", amount: 9500.00, due: "2025-01-30", issued: "2025-01-01", status: "overdue" },
    { id: "INV-004", client: "MarketPro", amount: 3250.75, due: "2025-03-01", issued: "2025-02-01", status: "paid" },
    { id: "INV-005", client: "CloudSys", amount: 7100.00, due: "2025-02-28", issued: "2025-01-28", status: "pending" },
    { id: "INV-006", client: "DataLab", amount: 2400.00, due: "2025-01-15", issued: "2024-12-15", status: "overdue" },
    { id: "INV-007", client: "SalesTone", amount: 5600.25, due: "2025-03-15", issued: "2025-02-15", status: "draft" },
    { id: "INV-008", client: "Fintech Inc", amount: 12800.00, due: "2025-03-31", issued: "2025-02-28", status: "paid" },
];

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
/**
 * Initial notification list — seeded into App.jsx state.
 * type values: "success" | "info" | "warning" | "error"
 * read: false = unread (shows red dot on bell icon)
 */
export const INIT_NOTIFS = [
    { id: 101, type: "success", title: "New Team Member", body: "Alex Walker joined the team.", time: "just now", read: false },
    { id: 102, type: "success", title: "New Invoice", body: "Invoice INV-009 created for Acme Corp.", time: "1m ago", read: false },
    { id: 1, type: "success", title: "Report Downloaded", body: "Q4 report exported successfully.", time: "2m ago", read: false },
    { id: 2, type: "info", title: "New Contact Added", body: "Emma Johnson was added.", time: "15m ago", read: false },
    { id: 3, type: "warning", title: "Traffic Spike", body: "Traffic up 43% this hour.", time: "1h ago", read: false },
    { id: 4, type: "success", title: "Settings Saved", body: "Profile updated successfully.", time: "3h ago", read: true },
    { id: 5, type: "info", title: "New Transaction", body: "TXN1010 - $199.99 received.", time: "5h ago", read: true },
];

// ─── EVENTS ───────────────────────────────────────────────────────────────────
/** Initial calendar events — loaded into Calendar page local state on mount */
export const INIT_EVENTS = [
    { id: 1, date: "2025-03-03", title: "Team Standup", color: "#4fc3f7", time: "09:00", type: "meeting" },
    { id: 2, date: "2025-03-05", title: "Product Review", color: "#7c4dff", time: "14:00", type: "meeting" },
    { id: 3, date: "2025-03-10", title: "Client Call – TechCorp", color: "#26a69a", time: "11:00", type: "call" },
    { id: 4, date: "2025-03-14", title: "Sprint Planning", color: "#ffb74d", time: "10:00", type: "meeting" },
    { id: 5, date: "2025-03-17", title: "Design Handoff", color: "#ef5350", time: "15:30", type: "deadline" },
    { id: 6, date: "2025-03-20", title: "Investor Deck Due", color: "#ef5350", time: "17:00", type: "deadline" },
    { id: 7, date: "2025-03-21", title: "Weekly Sync", color: "#4fc3f7", time: "09:00", type: "meeting" },
    { id: 8, date: "2025-03-25", title: "Q1 Review", color: "#66bb6a", time: "13:00", type: "review" },
    { id: 9, date: "2025-03-28", title: "Hackathon Kickoff", color: "#ffb74d", time: "10:00", type: "event" },
    { id: 10, date: "2025-03-31", title: "Month-End Report", color: "#7c4dff", time: "16:00", type: "deadline" },
];

// ─── EMPTY FORM DEFAULTS ──────────────────────────────────────────────────────
/** Blank object used when opening the "Add Team Member" form */
export const EMPTY_MEMBER = { name: "", email: "", role: "", dept: "", status: "active", joined: "", level: "user" };

/** Blank object used when opening the "Add Contact" form */
export const EMPTY_CONTACT = { name: "", email: "", phone: "", company: "", website: "", role: "" };

/** Blank object used when opening the "Add Invoice" form */
export const EMPTY_INV = { client: "", amount: "", due: "", issued: "", status: "draft" };

/** Blank object used when opening the "Add Event" form on the Calendar page */
export const EMPTY_EVENT = { title: "", date: "", time: "09:00", color: "#4fc3f7", type: "meeting" };
