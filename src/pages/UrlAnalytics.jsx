import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AnalyticsCard from '../components/AnalyticsCard.jsx';
import { getUrlDetails } from '../api/urlApi.js';

export default function UrlAnalytics() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [url, setUrl] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await getUrlDetails(id);
        setUrl(data.url);
      } catch (err) {
        setError(err.message || 'Failed to load analytics');
      }
    };

    loadDetails();
  }, [id]);

  const handleBack = () => {
    navigate('/dashboard', { replace: false });
  };

  return (
    <section className="relative space-y-6">
      <div className="relative z-50">
        <button
          type="button"
          onClick={handleBack}
          className="relative z-50 inline-flex cursor-pointer items-center rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-black text-cyan-200 shadow-lg shadow-slate-950/20 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/20 hover:text-cyan-100 active:scale-[0.98]"
        >
          ← Back to dashboard
        </button>
      </div>

      {error && (
        <div className="relative z-10 rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-200 shadow-lg shadow-red-950/20">
          {error}
        </div>
      )}

      {!error && !url && (
        <div className="relative z-10 rounded-[2rem] border border-white/10 bg-slate-950 px-8 py-10 text-center text-white shadow-2xl shadow-slate-950/30">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
          <p className="font-bold text-slate-200">Loading analytics...</p>
        </div>
      )}

      <div className="relative z-10">
        {url && <AnalyticsCard url={url} />}
      </div>
    </section>
  );
}