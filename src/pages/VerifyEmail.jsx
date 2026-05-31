import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { verifyEmail } from '../api/authApi.js';

export default function VerifyEmail() {
  const { token } = useParams();

  const [status, setStatus] = useState('Verifying your email...');
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        const data = await verifyEmail(token);
        setStatus(data.message);
        setCompleted(true);
      } catch (err) {
        setError(err.message || 'Email verification failed');
        setCompleted(true);
      }
    };

    verify();
  }, [token]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-white">
      <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/10 bg-white/10 p-8 text-center shadow-2xl shadow-cyan-950/40 backdrop-blur-2xl sm:p-10">
        <div
          className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl shadow-lg ${
            error
              ? 'bg-gradient-to-br from-red-400 to-rose-600 shadow-red-500/30'
              : completed
                ? 'bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-emerald-500/30'
                : 'bg-gradient-to-br from-cyan-400 to-violet-500 shadow-cyan-500/30'
          }`}
        >
          <span className="text-4xl font-black">
            {error ? '!' : completed ? '✓' : '↻'}
          </span>
        </div>

        <h1 className="text-4xl font-black tracking-tight">Email verification</h1>

        <p className="mt-3 text-sm leading-6 text-slate-300">
          Your email confirmation status is shown below.
        </p>

        {error ? (
          <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-4 text-sm font-semibold text-red-200">
            {error}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-4 text-sm font-semibold text-emerald-200">
            {status}
          </div>
        )}

        <Link
          to="/login"
          className="group relative mt-8 inline-flex w-full justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-cyan-500/25 transition duration-300 hover:scale-[1.02] hover:no-underline hover:shadow-cyan-400/40 active:scale-[0.98]"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition duration-700 group-hover:translate-x-full" />
          <span className="relative">Go to Login</span>
        </Link>
      </div>
    </section>
  );
}