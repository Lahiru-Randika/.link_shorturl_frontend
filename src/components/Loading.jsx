export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950 px-8 py-7 text-center text-white shadow-2xl shadow-slate-300/40">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
        <p className="font-bold text-slate-200">Loading...</p>
      </div>
    </div>
  );
}