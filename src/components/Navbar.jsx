import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `rounded-2xl px-4 py-2 text-sm font-bold transition ${
      isActive
        ? 'bg-cyan-400/15 text-cyan-200'
        : 'text-slate-300 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 px-5 py-4 text-white shadow-xl shadow-slate-950/20 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link
          to="/dashboard"
          className="group flex items-center gap-3 text-white hover:no-underline"
        >
          <div className="flex h-11 w-11 items-center p-7 justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-600 shadow-lg shadow-cyan-500/20 transition group-hover:scale-105">
            <span className="text-xl font-black">.link</span>
          </div>

          <div>
            <p className="text-xl font-black tracking-tight sm:text-4xl">ShortLink</p>
            <p className="-mt-1 text-s text-slate-400">Secure URL Manager</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          {user ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>

              <span className="hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-slate-300 sm:inline">
                {user.username}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-2xl bg-white px-4 py-2 text-sm font-black text-slate-950 shadow-lg shadow-white/10 transition hover:scale-[1.03] hover:bg-cyan-100 active:scale-[0.98]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}