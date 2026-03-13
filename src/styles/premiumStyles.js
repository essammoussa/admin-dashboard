// Global premium styling — theme-adaptive
export const getPremiumStyles = (T, darkMode) => `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(124, 77, 255, 0); }
    50%       { box-shadow: 0 0 18px 4px rgba(124, 77, 255, 0.18); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(20px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .dash-card {
    animation: fadeSlideUp 0.45s cubic-bezier(.22,1,.36,1) both;
    transition: all 0.2s ease;
    will-change: transform;
  }
  .dash-card:hover {
    transform: translateY(-2px);
  }

  /* stagger stat cards */
  .dash-grid-4 > *:nth-child(1) .dash-card { animation-delay: 0.05s; }
  .dash-grid-4 > *:nth-child(2) .dash-card { animation-delay: 0.12s; }
  .dash-grid-4 > *:nth-child(3) .dash-card { animation-delay: 0.19s; }
  .dash-grid-4 > *:nth-child(4) .dash-card { animation-delay: 0.26s; }

  /* Shimmer adapts to dark/light */
  .stat-value-shimmer {
    color: ${T.text};
    animation: none;
  }

  .premium-badge {
    background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%);
    box-shadow: 0 2px 8px rgba(76, 175, 80, 0.28);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .premium-badge:hover {
    transform: scale(1.06);
    box-shadow: 0 4px 14px rgba(76, 175, 80, 0.42);
  }

  .geo-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: 8px;
  }

  /* Section title gradient adapts to mode */
  .section-title-gradient {
    color: ${T.text};
    letter-spacing: 3px;
    font-weight: 800;
  }

  input::placeholder, textarea::placeholder { color: ${T.muted}; }
  select option { background: ${T.card}; color: ${T.text}; }
  input[type="date"], input[type="time"] { color-scheme: ${darkMode ? "dark" : "light"}; }

  @media(max-width:1200px) {
    .dash-bottom { grid-template-columns: 1fr 1fr !important; }
  }
  @media(max-width:900px) {
    .dash-grid-4  { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
    .dash-bottom  { grid-template-columns: 1fr !important; }
    .revenue-row  { grid-template-columns: 1fr !important; }
    .profile-grid { grid-template-columns: 1fr !important; }
    .calendar-grid{ grid-template-columns: 1fr !important; }
    .settings-flex{ flex-direction: column !important; }
  }
  @media(max-width:600px) {
    .dash-grid-4 { grid-template-columns: 1fr !important; }
  }
`;
