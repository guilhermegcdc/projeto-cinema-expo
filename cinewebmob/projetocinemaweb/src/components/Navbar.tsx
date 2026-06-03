import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home', icon: 'bi-house' },
  { path: '/generos', label: 'Gêneros', icon: 'bi-tags' },
  { path: '/filmes', label: 'Filmes', icon: 'bi-camera-reels' },
  { path: '/salas', label: 'Salas', icon: 'bi-door-open' },
  { path: '/sessoes', label: 'Sessões', icon: 'bi-calendar-event' },
  { path: '/lanches', label: 'Lanches', icon: 'bi-cup-straw' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setMobileOpen((prev) => !prev);
  const closeSidebar = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="sidebar-toggle-btn"
        onClick={toggleSidebar}
        aria-label="Toggle navigation"
      >
        <i className={`bi ${mobileOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
      </button>

      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'show' : ''}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside className={`cine-sidebar ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" className="sidebar-brand" onClick={closeSidebar}>
          <i className="bi bi-film brand-icon"></i>
          <span className="brand-text">CINEWEB</span>
        </Link>

        <nav className="mt-3 flex-grow-1">
          <ul className="list-unstyled mb-0">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={closeSidebar}
                  >
                    <i className={`bi ${item.icon}`}></i>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-3 border-top mt-auto">
          <small className="text-muted d-block text-center">
            © 2026 CineWeb
          </small>
        </div>
      </aside>
    </>
  );
}