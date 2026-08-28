import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useStore } from './store/useStore';
import { useEffect } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  FileText, 
  User, 
  Search, 
  Flame, 
  Sun, 
  Moon, 
  Sparkles,
  Compass
} from 'lucide-react';

import { Dashboard } from './pages/Dashboard';
import { Roadmap } from './pages/Roadmap';
import { Resources } from './pages/Resources';
import { Profile } from './pages/Profile';
import { Analytics } from './pages/Analytics';

// Temporary placeholder components
const Planner = () => <div className="p-8"><h1 className="text-xl">Planner (Coming Soon)</h1></div>;
const Notes = () => <div className="p-8"><h1 className="text-xl">Notes (Coming Soon)</h1></div>;

interface NavItemProps {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  badge?: string;
  badgeType?: 'accent' | 'warn' | 'default';
}

const NavItem = ({ to, label, icon: Icon, badge, badgeType = 'default' }: NavItemProps) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
      <Icon className="nav-item-icon" size={17} />
      <span>{label}</span>
      {badge && <span className={`nav-badge ${badgeType}`}>{badge}</span>}
    </Link>
  );
};

const Sidebar = () => {
  const theme = useStore((state) => state.profile.theme);
  const updateProfile = useStore((state) => state.updateProfile);
  const xp = useStore((state) => state.xp);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    updateProfile({ theme: nextTheme });
  };

  return (
    <aside className="sidebar-container">
      {/* Brand Header */}
      <div className="sidebar-header">
        <Link to="/" className="sidebar-brand">
          <div className="sidebar-logo-icon">
            <Compass size={18} />
          </div>
          <span className="sidebar-brand-text">RoadmapOS</span>
        </Link>
        <span className="sidebar-version-badge">v1.0</span>
      </div>

      {/* Interactive Quick Search Button */}
      <button 
        className="sidebar-search-btn"
        onClick={() => alert('Search feature: Press Ctrl+K to search roadmap topics and resources.')}
      >
        <Search size={14} />
        <span>Quick Search...</span>
        <kbd className="sidebar-search-kbd">Ctrl+K</kbd>
      </button>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="nav-section-label">NAVIGATE</div>
        <NavItem to="/" label="Dashboard" icon={LayoutDashboard} />
        <NavItem to="/roadmap/backend-v1" label="Roadmap" icon={Map} badge="10/10" badgeType="accent" />
        <NavItem to="/resources" label="Resources" icon={BookOpen} badge="24" />
        <NavItem to="/planner" label="Planner" icon={Calendar} badge="New" badgeType="warn" />

        <div className="nav-section-label">TOOLS</div>
        <NavItem to="/analytics" label="Analytics" icon={BarChart3} />
        <NavItem to="/notes" label="Notes" icon={FileText} />
      </nav>

      {/* Footer & Stats Bar */}
      <div className="sidebar-footer">
        <div className="sidebar-stats-bar">
          <div className="streak-pill" title="Daily Streak">
            <Flame size={14} />
            <span>14d</span>
          </div>
          <div className="xp-pill" title="Experience Points">
            <Sparkles size={13} />
            <span>{xp} XP</span>
          </div>
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>
        </div>

        <NavItem to="/profile" label="Profile" icon={User} />
      </div>
    </aside>
  );
};

const Header = () => {
  return (
    <header style={{ height: '48px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', padding: '0 32px', background: 'var(--color-void)', position: 'sticky', top: 0, zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span className="font-mono text-base">RoadmapOS</span>
        <span style={{ color: 'var(--color-border-2)' }}>/</span>
        <span className="text-sm" style={{ color: 'var(--color-text-secondary)', fontFamily: 'Geist' }}>Ultimate Backend Roadmap - 10/10</span>
      </div>
    </header>
  );
};

function App() {
  const theme = useStore((state) => state.profile.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, marginLeft: '230px', display: 'flex', flexDirection: 'column', background: 'var(--color-void)' }}>
          <Header />
          <main style={{ flex: 1, padding: '32px' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/roadmap/:id" element={<Roadmap />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
