import { useEffect, useState } from "react";
import { ThemeCtx } from "./context/ThemeContext";
import { ProfileProvider } from "./context/ProfileContext";
import { DARK, LIGHT } from "./data/theme";
import { SOURCE, INIT_NOTIFS } from "./data/dashboardData";
import { useToast } from "./hooks/useThemeStyles";

import "./ui.css";

// ─── Page components ───────────────────────────────────────────────────────────
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Toast from "./components/shared/Toast";

import DashboardPage from "./pages/DashboardPage";
import ManageTeamPage from "./pages/ManageTeamPage";
import ContactsPage from "./pages/ContactsPage";
import InvoicesPage from "./pages/InvoicesPage";
import ProfileFormPage from "./pages/ProfileFormPage";
import CalendarPage from "./pages/CalendarPage";
import BarChartPage from "./pages/BarChartPage";
import LineChartPage from "./pages/LineChartPage";
import PieChartPage from "./pages/PieChartPage";
import { GeographyPage } from "./pages/GeographyPage";
import SettingsPage from "./pages/SettingsPage";

/**
 * App — Root component
 *
 * Acts as the single source of truth for:
 *  - active page name  (drives which page component renders)
 *  - sidebar open/closed state
 *  - dark / light mode  (persisted in localStorage via theme key)
 *  - accent colour  (user-chosen, persisted in localStorage)
 *  - global notifications list
 *
 * Provides:
 *  - ThemeCtx.Provider   → all components can call useTheme()
 *  - ProfileProvider     → all components can call useProfile()
 */
export default function App() {
  // Whether the sidebar panel is expanded (true) or collapsed (false)
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // The label of the currently active page — used by renderPage() switch
  const [page, setPage] = useState("Dashboard");

  // Dark mode flag — true = dark, false = light
  const [darkMode, setDarkMode] = useState(true);

  // Global notification list — seeded with mock data from dashboardData.js
  const [notifs, setNotifs] = useState(INIT_NOTIFS);

  // Accent colour — loaded from localStorage so it survives page refresh
  const [accentColor, setAccentColor] = useState(
    () => localStorage.getItem("admin_accent") || "#4fc3f7"
  );

  // Toast manager — exposes add() and remove() helpers used throughout pages
  const toast = useToast();

  // Build the theme token object from the active theme + current accent colour
  const T = { ...(darkMode ? DARK : LIGHT), accent: accentColor };

  // Sync the accent CSS variable whenever the user picks a new colour
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accentColor);
  }, [accentColor]);

  /**
   * handleSetAccent — updates accent colour in state AND persists it to localStorage
   * @param {string} color - Hex colour string (e.g. "#4fc3f7")
   */
  const handleSetAccent = (color) => {
    setAccentColor(color);
    localStorage.setItem("admin_accent", color);
  };

  /**
   * handleDownload — exports all dashboard data as a JSON file.
   * Also adds a success notification to the notification list.
   */
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(SOURCE, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dashboard-report.json";
    a.click();
    URL.revokeObjectURL(url); // free the object URL immediately after triggering download

    // Show a success toast
    toast.add("Report downloaded");

    // Push a notification entry to the bell dropdown
    setNotifs(p => [
      { id: Date.now(), type: "success", title: "Report Downloaded", body: "dashboard-report.json saved.", time: "just now", read: false },
      ...p,
    ]);
  };

  /**
   * renderPage — returns the JSX for the currently active page.
   * All pages receive the toast helper so they can show user feedback.
   */
  const renderPage = () => {
    switch (page) {
      case "Dashboard": return <DashboardPage data={SOURCE} />;
      case "Manage Team": return <ManageTeamPage toast={toast} setNotifs={setNotifs} />;
      case "Contacts Information": return <ContactsPage toast={toast} setNotifs={setNotifs} />;
      case "Invoices Balances": return <InvoicesPage toast={toast} setNotifs={setNotifs} />;
      case "Profile Form": return <ProfileFormPage toast={toast} />;
      case "Calendar": return <CalendarPage toast={toast} />;
      case "Bar Chart": return <BarChartPage data={SOURCE.barChart} />;
      case "Line Chart": return <LineChartPage data={SOURCE.revenueChart} />;
      case "Pie Chart": return <PieChartPage data={SOURCE.pieData} />;
      case "Geography Chart": return <GeographyPage data={SOURCE.geographyTraffic} />;
      case "Settings": return (
        <SettingsPage
          toast={toast}
          darkMode={darkMode}
          toggleDark={() => setDarkMode(p => !p)}
          accentColor={accentColor}
          setAccentColor={handleSetAccent}
        />
      );
      default: return <DashboardPage data={SOURCE} />;
    }
  };

  return (
    // Provide theme tokens to the whole tree
    <ThemeCtx.Provider value={T}>
      {/* Provide profile data to the whole tree */}
      <ProfileProvider>
        {/* Root shell — applies theme class for CSS variable scoping */}
        <div className={`app-shell ${darkMode ? "theme-dark" : "theme-light"}`}>
          {/* Left sidebar — collapses/hides based on sidebarOpen state */}
          <Sidebar
            collapsed={!sidebarOpen}
            active={page}
            setActive={setPage}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Right content column */}
          <div className="app-content">
            {/* Top navigation bar */}
            <Header
              toggleSidebar={() => setSidebarOpen(p => !p)}
              setPage={setPage}
              darkMode={darkMode}
              toggleDark={() => setDarkMode(p => !p)}
              notifs={notifs}
              setNotifs={setNotifs}
              onDownload={handleDownload}
            />

            {/* Scrollable page content area */}
            <main className="app-main">
              {renderPage()}
            </main>
          </div>

          {/* Global toast notification stack (fixed bottom-right) */}
          <Toast toasts={toast.toasts} remove={toast.remove} />
        </div>
      </ProfileProvider>
    </ThemeCtx.Provider>
  );
}