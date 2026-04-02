import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TOOLS = [
  { to: '/disease', label: '🌿 Disease' },
  { to: '/pest',    label: '🐛 Pest' },
  { to: '/soil',    label: '🌱 Soil' },
  { to: '/price',   label: '📈 Price' },
];

const NAV_LINKS = [
  { to: '/dashboard',  label: 'Dashboard' },
  { to: '/land',       label: 'Land' },
  { to: '/equipment',  label: 'Equipment' },
  { to: '/community',  label: 'Community' },
  { to: '/schemes',    label: 'Schemes' },
  { to: '/history',    label: 'History' },
];

function NavLink({ to, label, onClick }) {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
        active
          ? 'bg-white/20 text-white'
          : 'text-green-100 hover:bg-white/10 hover:text-white'
      }`}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [toolsOpen, setToolsOpen] = useState(false);
  const { pathname } = useLocation();
  const toolActive = TOOLS.some(t => pathname === t.to);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight shrink-0">
          <span className="text-2xl">🌾</span>
          <span>FarmCare</span>
        </Link>

        {user ? (
          <>
            {/* Main nav */}
            <div className="flex items-center gap-1 flex-wrap">
              {NAV_LINKS.map(l => (
                <NavLink key={l.to} to={l.to} label={l.label} />
              ))}

              {/* AI Tools dropdown */}
              <div className="relative">
                <button
                  onClick={() => setToolsOpen(o => !o)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    toolActive || toolsOpen
                      ? 'bg-white/20 text-white'
                      : 'text-green-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  🤖 AI Tools
                  <svg className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {toolsOpen && (
                  <div className="absolute top-full left-0 mt-1 w-40 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                    {TOOLS.map(t => (
                      <Link
                        key={t.to}
                        to={t.to}
                        onClick={() => setToolsOpen(false)}
                        className={`block px-4 py-2 text-sm transition-colors ${
                          pathname === t.to
                            ? 'bg-green-50 text-green-700 font-semibold'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                        }`}
                      >
                        {t.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* User area */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/profile"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === '/profile'
                    ? 'bg-white/20 text-white'
                    : 'text-green-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                  {user.name?.charAt(0)?.toUpperCase()}
                </span>
                <span className="hidden sm:block">{user.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-white text-green-700 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink to="/schemes" label="Schemes" />
            <NavLink to="/login" label="Login" />
            <Link
              to="/register"
              className="bg-white text-green-700 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-green-50 transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </div>

      {/* Close dropdown on outside click */}
      {toolsOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setToolsOpen(false)} />
      )}
    </nav>
  );
}
