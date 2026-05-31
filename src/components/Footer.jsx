import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 px-5 py-8 text-white shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        {/* Brand */}
        <div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-3 text-white hover:no-underline"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br p-7 from-cyan-400 to-violet-600 shadow-lg shadow-cyan-500/20">
              <span className="text-xl font-black">.link</span>
            </div>

            <div>
              <p className="text-xl font-black tracking-tight sm:text-4xl mb-1">ShortLink</p>
              <p className="-mt-1 text-s text-slate-400 ">Secure URL Manager</p>
            </div>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
            A full-stack URL shortening service application using NodeJS and ReactJS / VueJS.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-5">
          <Link
            to="/dashboard"
            className="font-semibold text-slate-300 transition hover:text-cyan-300 hover:no-underline"
          >
            Dashboard
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ShortLink. All rights reserved.</p>

        <p>
          Built by{' '}
          <span className="font-bold text-cyan-300">Lahiru</span>,{' '}
          <span className="font-bold text-blue-300">Randika</span>{' '}.
        </p>
      </div>
    </footer>
  );
}