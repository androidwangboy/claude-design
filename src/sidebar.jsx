import React from 'react';

// Unique style token object
const sidebarStyles = {
  root: {
    width: 240,
    height: '100vh',
    backgroundColor: '#1a1d27',
    borderRight: '1px solid #2a2d3a',
    display: 'flex',
    flexDirection: 'column',
    color: '#e5e7eb',
    fontFamily: 'Inter, system-ui, Arial, sans-serif',
    boxSizing: 'border-box',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: '14px 16px',
    gap: 12,
  },
  logoBox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#2b3240',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#7dd3fc',
    fontSize: 12,
    fontWeight: 700,
  },
  logoText: {
    fontSize: 15,
    fontWeight: 700,
    letterSpacing: 0.2,
  },
  nav: {
    flex: 1,
    paddingTop: 4,
    paddingBottom: 4,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 12px',
    borderRadius: 6,
    cursor: 'default',
  },
  navIcon: {
    width: 20,
    height: 20,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#d1d5db',
    marginRight: 12,
  },
  navLabel: {
    fontSize: 14,
    color: '#e5e7eb',
  },
  navItemHover: {
    backgroundColor: '#252836',
  },
  active: {
    borderLeft: '3px solid #00C9A7',
    backgroundColor: '#2a2f3d',
  },
  footer: {
    padding: '14px 12px',
    borderTop: '1px solid #2a2d3a',
  },
  profile: {
    container: { display: 'flex', alignItems: 'center', gap: 10 },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      backgroundColor: '#2a2f3a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#c7d2fe',
      fontWeight: 700,
      fontSize: 14,
    },
    info: { display: 'flex', flexDirection: 'column' },
    name: { fontSize: 14, color: '#e5e7eb' },
    shift: { fontSize: 12, color: '#cbd5e1' },
  },
};

// Simple inline SVG icon placeholders
const IconDashboard = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
const IconPatients = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="7" r="4" />
    <path d="M5.5 20a6.5 6.5 0 0113 0" />
  </svg>
);
const IconDocumentation = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2h9l5 5v13H6z" />
    <path d="M13 2v6h6" />
  </svg>
);
const IconAI = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8" />
    <path d="M12 16v4" />
  </svg>
);
const IconHandoff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 12h4l-2-2-2 2z" />
    <path d="M14 12h4l-2-2-2 2z" />
  </svg>
);
const IconSettings = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 000-6l-1.3-.2a2 2 0 00-1.6-1l-.3-1.8a1.99 1.99 0 00-2-.9 2 2 0 00-2 .9l-.3 1.8a2 2 0 00-1.6 1l-1.3.2a1.65 1.65 0 000 6l1.3.2a2 2 0 001.6 1l.3 1.8a2 2 0 002 .9 2 2 0 002-.9l.3-1.8a2 2 0 001.6-1z" />
  </svg>
);
const IconFor = ({ name }) => {
  switch (name) {
    case 'dashboard': return <IconDashboard />;
    case 'patients': return <IconPatients />;
    case 'documentation': return <IconDocumentation />;
    case 'ai': return <IconAI />;
    case 'handoff': return <IconHandoff />;
    case 'settings': return <IconSettings />;
    default: return <span />;
  }
};

const NurseProfile = () => {
  return (
    <div style={sidebarStyles.profile.container}>
      <div style={sidebarStyles.profile.avatar}>ZXM</div>
      <div style={sidebarStyles.profile.info}>
        <span style={sidebarStyles.profile.name}>张晓明 RN</span>
        <span style={sidebarStyles.profile.shift}>白班 08:00-16:00</span>
      </div>
    </div>
  );
};

// Main Sidebar component
const Sidebar = () => {
  const items = [
    { key: 'dashboard', label: '工作台', en: 'Dashboard', iconName: 'dashboard', active: true },
    { key: 'patients', label: '患者列表', en: 'Patients', iconName: 'patients' },
    { key: 'documentation', label: '护理记录', en: 'Documentation', iconName: 'documentation' },
    { key: 'ai', label: 'AI 辅助', en: 'AI Assist', iconName: 'ai' },
    { key: 'handoff', label: '交接班', en: 'Handoff', iconName: 'handoff' },
    { key: 'settings', label: '设置', en: 'Settings', iconName: 'settings' },
  ];
  const [hovered, setHovered] = React.useState(null);

  return (
    <aside style={sidebarStyles.root}>
      {/* Top: Logo and Title */}
      <div style={sidebarStyles.header}>
        <div style={sidebarStyles.logoBox}>AI</div>
        <div style={sidebarStyles.logoText}>AI Nursing</div>
      </div>

      {/* Middle: Navigation items */}
      <nav style={sidebarStyles.nav} aria-label="Main Navigation">
        {items.map((it) => {
          const isActive = !!it.active;
          const isHover = hovered === it.key;
          const itemStyle = {
            ...sidebarStyles.navItem,
            ...(isActive ? sidebarStyles.active : {}),
            ...(isHover && !isActive ? sidebarStyles.navItemHover : {}),
          };
          return (
            <div
              key={it.key}
              style={itemStyle}
              onMouseEnter={() => setHovered(it.key)}
              onMouseLeave={() => setHovered(null)}
              title={it.label}
            >
              <span style={sidebarStyles.navIcon}>
                <IconFor name={it.iconName} />
              </span>
              <span style={sidebarStyles.navLabel}>
                {it.label} <span style={{ fontSize: 12, color: '#9ca3af' }}>({it.en})</span>
              </span>
            </div>
          );
        })}
      </nav>

      {/* Bottom: Nurse profile */}
      <div style={sidebarStyles.footer}>
        <NurseProfile />
      </div>
    </aside>
  );
};

export { Sidebar };
// Expose to global window for compatibility
Object.assign(window, { Sidebar, sidebarStyles });
