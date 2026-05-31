import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();

  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    setMessage('');

    try {
      const data = await register(form);
      setMessage(data.message);
      setForm({ username: '', email: '', password: '' });
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-white">

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] opacity-20" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* Left side content */}
        <div className="hidden lg:block">
          <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2 text-sm text-cyan-100 shadow-lg shadow-cyan-500/10 backdrop-blur">
            Join ShortLink Platform
          </div>

          <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight xl:text-6xl">
            Create your account and start{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              shortening smarter.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Register, verify your email, and access your secure dashboard to manage URLs,
            expiry dates, and analytics.
          </p>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-2xl font-bold text-cyan-300">01</p>
              <p className="mt-1 text-sm text-slate-300">Register</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-2xl font-bold text-blue-300">02</p>
              <p className="mt-1 text-sm text-slate-300">Verify email</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-2xl font-bold text-violet-300">03</p>
              <p className="mt-1 text-sm text-slate-300">Login</p>
            </div>
          </div>
        </div>

        {/* Register card */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-md rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl shadow-cyan-950/40 backdrop-blur-2xl transition duration-500 hover:border-cyan-300/30 hover:bg-white/[0.13] sm:p-10"
        >
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-lg shadow-cyan-500/30">
              <span className="text-3xl font-black">+</span>
            </div>

            <h2 className="text-4xl font-black tracking-tight">Create account</h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Register first, then verify your email before logging in.
            </p>
          </div>

          {message && (
            <div className="mb-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-200 shadow-lg shadow-emerald-900/20">
              {message}
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200 shadow-lg shadow-red-900/20">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">
                Username
              </span>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                required
                minLength={3}
                placeholder="Your username"
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan-300/70 focus:bg-slate-900 focus:ring-4 focus:ring-cyan-400/10"
              />
            </label>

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
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-blue-300/70 focus:bg-slate-900 focus:ring-4 focus:ring-blue-400/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">
                Password
              </span>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={8}
                placeholder="Minimum 8 characters"
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-violet-300/70 focus:bg-slate-900 focus:ring-4 focus:ring-violet-400/10"
              />
            </label>
          </div>

          <button
            disabled={loading}
            className="group relative mt-8 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-cyan-500/25 transition duration-300 hover:scale-[1.02] hover:shadow-cyan-400/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="relative">
              {loading ? 'Creating account...' : 'Create Account'}
            </span>
          </button>

          <div className="mt-7 text-center text-sm text-slate-300">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-cyan-300 transition hover:text-cyan-100 hover:underline"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}