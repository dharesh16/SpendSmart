import { Link, useNavigate } from 'react-router-dom';
import { clearAuth, getAuth } from '../auth';

const LINKS = [
  { key: 'dashboard', to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { key: 'expenses', to: '/expenses', label: 'Expenses', icon: '📋' },
  { key: 'add', to: '/add-expense', label: 'Add Expense', shortLabel: 'Add', icon: '➕' },
];

/**
 * Desktop: top bar with logo, links, avatar + name + Logout.
 * Mobile: slim top bar + fixed bottom bar (Dashboard, Expenses, Add, Logout).
 * `active` is 'dashboard' | 'expenses' | 'add' - that link is highlighted in white.
 */
function Navbar({ active }) {
  const navigate = useNavigate();
  const user = getAuth();
  const firstName = (user?.name || 'there').split(' ')[0];
  const initial = firstName.charAt(0).toUpperCase();

  const handleLogout = () => {
    clearAuth();
    navigate('/');
  };

  return (
    <>
      <nav className="ss-nav">
        <Link to="/dashboard" className="ss-logo">💰 SpendSmart</Link>

        <div className="ss-nav-links">
          {LINKS.map((l) => (
            <Link key={l.key} to={l.to} className={active === l.key ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="ss-nav-user">
          <span className="ss-avatar" aria-hidden="true">{initial}</span>
          <span className="ss-welcome">Hi, {firstName}</span>
          <button type="button" className="ss-logout" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="ss-bottom-nav">
        {LINKS.map((l) => (
          <Link key={l.key} to={l.to} className={active === l.key ? 'active' : ''}>
            <span>{l.icon}</span>
            <small>{l.shortLabel || l.label}</small>
          </Link>
        ))}
        <button type="button" onClick={handleLogout}>
          <span>🚪</span>
          <small>Logout</small>
        </button>
      </div>
    </>
  );
}

export default Navbar;
