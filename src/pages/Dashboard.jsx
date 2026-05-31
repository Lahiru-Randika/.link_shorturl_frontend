import { useEffect, useMemo, useRef, useState } from 'react';
import UrlForm from '../components/UrlForm.jsx';
import UrlTable from '../components/UrlTable.jsx';
import { createUrl, deleteUrl, getUrls, updateUrl } from '../api/urlApi.js';

export default function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingUrl, setEditingUrl] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const formSectionRef = useRef(null);

  const loadUrls = async (selectedPage = page) => {
    setLoading(true);
    setError('');

    try {
      const data = await getUrls({ page: selectedPage, limit: 10 });
      setUrls(data.urls);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.message || 'Failed to load URLs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUrls(1);
  }, []);

  const stats = useMemo(() => {
    const totalVisits = urls.reduce((sum, url) => sum + (url.visitCount || 0), 0);

    const expiredUrls = urls.filter((url) => {
      if (!url.expiresAt) return false;
      return new Date(url.expiresAt) < new Date();
    }).length;

    return {
      totalUrls: urls.length,
      totalVisits,
      activeUrls: urls.length - expiredUrls,
      expiredUrls,
    };
  }, [urls]);

  const handleSubmit = async (payload) => {
    setError('');
    setMessage('');

    try {
      if (editingUrl) {
        await updateUrl(editingUrl.id, payload);
        setMessage('URL updated successfully');
      } else {
        await createUrl(payload);
        setMessage('URL created successfully');
      }

      setEditingUrl(null);
      await loadUrls(1);

      return true;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      throw err;
    }
  };

  const handleEdit = (url) => {
  setEditingUrl(url);

  setTimeout(() => {
    formSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, 100);
};

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this URL?');
    if (!confirmed) return;

    setError('');
    setMessage('');

    try {
      await deleteUrl(id);
      setMessage('URL deleted successfully');
      await loadUrls(page);
    } catch (err) {
      setError(err.message || 'Failed to delete URL');
    }
  };

  return (
    <section>

      <div className="relative z-10">
        <section  className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-8 text-white sm:px-8 lg:px-10 mb-7">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2 text-sm font-medium text-cyan-100 shadow-lg shadow-cyan-500/10 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/70" />
              Secure Link Management
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
              Dashboard
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent mb-10">
                Manage your short URLs.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Create, edit, delete, and monitor your shortened URLs with visit analytics
              and expiry control.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl">
            <p className="text-sm text-slate-300">Current page</p>
            <p className="mt-1 text-2xl font-black text-white">
              {page}
              <span className="text-sm font-semibold text-slate-400"> / {totalPages}</span>
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="group rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.14]">
            <p className="text-sm text-slate-300">Total URLs</p>
            <p className="mt-3 text-3xl font-black text-cyan-300">{stats.totalUrls}</p>
          </div>

          <div className="group rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-300/30 hover:bg-white/[0.14]">
            <p className="text-sm text-slate-300">Total Visits</p>
            <p className="mt-3 text-3xl font-black text-blue-300">{stats.totalVisits}</p>
          </div>

          <div className="group rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/[0.14]">
            <p className="text-sm text-slate-300">Active URLs</p>
            <p className="mt-3 text-3xl font-black text-emerald-300">{stats.activeUrls}</p>
          </div>

          <div className="group rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-red-300/30 hover:bg-white/[0.14]">
            <p className="text-sm text-slate-300">Expired URLs</p>
            <p className="mt-3 text-3xl font-black text-red-300">{stats.expiredUrls}</p>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-4 text-sm font-semibold text-emerald-200 shadow-lg shadow-emerald-950/20">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-200 shadow-lg shadow-red-950/20">
            {error}
          </div>
        )}
        </section>

        {/* Form section */}
        <div 
          ref={formSectionRef}
          className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-8 text-white sm:px-8 lg:px-10 mb-7">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-black sm:text-5xl mb-10">
                {editingUrl ? 'Edit Short URL' : 'Create New Short URL'}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {editingUrl
                  ? 'Update your existing short link details.'
                  : 'Paste a long URL and generate a secure short code.'}
              </p>
            </div>

            {editingUrl && (
              <button
                type="button"
                onClick={() => setEditingUrl(null)}
                className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-slate-200 transition hover:bg-white/20"
              >
                Cancel edit
              </button>
            )}
          </div>

          <UrlForm
            editingUrl={editingUrl}
            onSubmit={handleSubmit}
            onCancel={() => setEditingUrl(null)}
          />
        </div>

        {/* Table section */}
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-8 text-white sm:px-8 lg:px-10 mb-7">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-black sm:text-5xl mb-10">Your Links</h2>
              <p className="mt-1 text-sm text-slate-300">
                View analytics, edit links, or remove expired URLs.
              </p>
            </div>

            <button
              type="button"
              onClick={() => loadUrls(page)}
              disabled={loading}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:scale-[1.02] hover:shadow-cyan-400/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="relative">{loading ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>

          {loading ? (
            <div className="grid gap-3">
              <div className="h-16 animate-pulse rounded-2xl bg-white/10" />
              <div className="h-16 animate-pulse rounded-2xl bg-white/10" />
              <div className="h-16 animate-pulse rounded-2xl bg-white/10" />
            </div>
          ) : (
            <UrlTable urls={urls} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl sm:flex-row">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => loadUrls(page - 1)}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            Previous
          </button>

          <span className="text-sm font-semibold text-slate-300">
            Page <span className="text-cyan-300">{page}</span> of{' '}
            <span className="text-violet-300">{totalPages}</span>
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => loadUrls(page + 1)}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}