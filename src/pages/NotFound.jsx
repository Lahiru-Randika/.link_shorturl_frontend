import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden rounded-[2rem] bg-slate-950 px-4 py-10 text-white shadow-2xl shadow-slate-950/30">

      <div className="relative z-10 max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-violet-600 text-4xl font-black shadow-lg shadow-cyan-500/30">
          404
        </div>

        <h1 className="text-4xl font-black tracking-tight">Page not found</h1>

        <p className="mt-4 text-slate-300">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/dashboard"
          className="group relative mt-8 inline-flex overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-cyan-500/25 transition duration-300 hover:scale-[1.02] hover:no-underline hover:shadow-cyan-400/40 active:scale-[0.98]"
        >
          <span className="relative">Go to Dashboard</span>
        </Link>
      </div>
    </section>
  );
}