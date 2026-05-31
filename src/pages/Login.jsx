import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-white">

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* Left content */}
        <div className="hidden lg:block">
          <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2 text-sm text-cyan-100 shadow-lg shadow-cyan-500/10 backdrop-blur">
            Secure URL Shortener Platform
          </div>

          <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight xl:text-6xl">
            Manage your links with{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              speed, security & style.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Login to create short URLs, track visits, manage analytics, and control your
            dashboard with secure JWT authentication.
          </p>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-2xl font-bold text-cyan-300">JWT</p>
              <p className="mt-1 text-sm text-slate-300">Secure auth</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-2xl font-bold text-violet-300">15m</p>
              <p className="mt-1 text-sm text-slate-300">Access token</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-2xl font-bold text-blue-300">7d</p>
              <p className="mt-1 text-sm text-slate-300">Refresh token</p>
            </div>
          </div>
        </div>

        {/* Login card */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-md rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl shadow-cyan-950/40 backdrop-blur-2xl transition duration-500 hover:border-cyan-300/30 hover:bg-white/[0.13] sm:p-10"
        >
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-lg shadow-cyan-500/30">
              <span className="text-3xl font-black">↗</span>
            </div>

            <h2 className="text-4xl font-black tracking-tight">Welcome back</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Login to continue to your private dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 shadow-lg shadow-red-900/20">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">
                Email address
              </span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan-300/70 focus:bg-slate-900 focus:ring-4 focus:ring-cyan-400/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">
                Password
              </span>

              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 pr-20 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-violet-300/70 focus:bg-slate-900 focus:ring-4 focus:ring-violet-400/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl px-3 py-1 text-xs font-bold text-cyan-200 transition hover:bg-white/10 hover:text-white"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>
          </div>

          <button
            disabled={loading}
            className="group relative mt-8 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-cyan-500/25 transition duration-300 hover:scale-[1.02] hover:shadow-cyan-400/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="relative">
              {loading ? 'Logging in...' : 'Login to Dashboard'}
            </span>
          </button>

          <div className="mt-7 text-center text-sm text-slate-300">
            New user?{' '}
            <Link
              to="/register"
              className="font-bold text-cyan-300 transition hover:text-cyan-100 hover:underline"
            >
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}