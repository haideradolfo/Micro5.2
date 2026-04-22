import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useState } from 'react';

const navLinks = [
  { to: '/client', label: 'Accueil', end: true },
  { to: '/client/menu', label: 'Menu' },
  { to: '/client/commander', label: 'Commander' },
  { to: '/client/reserver', label: 'Réserver' },
  { to: '/client/mes-commandes', label: 'Mes commandes' },
  { to: '/client/mes-reservations', label: 'Mes réservations' },
];

export default function ClientLayout() {
  const { fullName, logout, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-cream-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/client" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-terracotta-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
              R
            </div>
            <span className="font-semibold text-mahogany-900 hidden sm:block">Restaurant Dar Zitoun</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-terracotta-50 text-terracotta-600'
                      : 'text-mahogany-800 hover:bg-cream-100'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <Link to="/admin/dashboard" className="btn-secondary text-xs py-1.5">
                Admin
              </Link>
            )}
            <Link
              to="/client/profile"
              className="w-8 h-8 rounded-full bg-terracotta-100 text-terracotta-700 flex items-center justify-center text-sm font-semibold hover:bg-terracotta-200 transition-colors"
            >
              {fullName?.[0]?.toUpperCase() ?? 'U'}
            </Link>
            <button
              onClick={logout}
              className="btn-ghost text-xs py-1.5 hidden sm:inline-flex"
            >
              Déconnexion
            </button>
            {/* Mobile hamburger */}
            <button
              className="lg:hidden btn-ghost p-1.5"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="lg:hidden border-t border-cream-200 bg-white px-4 py-2 flex flex-col gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-terracotta-50 text-terracotta-600'
                      : 'text-mahogany-800 hover:bg-cream-100'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={logout}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              Déconnexion
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-mahogany-900 text-white/60 text-center text-xs py-4">
        © {new Date().getFullYear()} Dar Zitoun — Cuisine tunisienne authentique
      </footer>
    </div>
  );
}
