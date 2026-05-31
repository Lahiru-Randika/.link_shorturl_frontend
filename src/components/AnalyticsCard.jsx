const formatDate = (value) => {
  if (!value) return 'No expiry';
  return new Date(value).toLocaleString();
};

export default function AnalyticsCard({ url }) {
  return (
    <section>
      <div className="relative z-10">
        <div className="mb-8">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            URL Analytics
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            Track visits, short code usage, expiry status, and recent visitor details.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/10 p-5 backdrop-blur-xl bg-slate-950">
            <p className="text-sm text-slate-300">Total Visits</p>
            <p className="mt-3 text-3xl font-black text-cyan-300">{url.visitCount}</p>
          </div>

          <div className="rounded-3xl border border-white/10 p-5 backdrop-blur-xl bg-slate-950">
            <p className="text-sm text-slate-300">Short Code</p>
            <p className="mt-3 break-all text-2xl font-black text-blue-300">{url.shortCode}</p>
          </div>

          <div className="rounded-3xl border border-white/10 p-5 backdrop-blur-xl bg-slate-950 ">
            <p className="text-sm text-slate-300">Expiry</p>
            <p className="mt-3 text-lg font-black text-violet-300">{formatDate(url.expiresAt)}</p>
          </div>
        </div>

        <div className="mb-8 rounded-[2rem] border border-white/10  bg-slate-950 p-5 backdrop-blur-2xl">
          <p className="text-sm font-bold text-slate-300">Short URL</p>
          <a
            href={url.shortUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block break-all text-lg font-black text-cyan-300 hover:text-cyan-100"
          >
            {url.shortUrl}
          </a>

          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="text-sm font-bold text-slate-300">Original URL</p>
            <p className="mt-2 break-words text-slate-200">{url.originalUrl}</p>
          </div>
        </div>

        <div className="mb-8 rounded-[2rem] border border-white/10  bg-slate-950 p-5 backdrop-blur-2xl">
          <h2 className="mb-4 text-2xl font-black">Visits by Date</h2>

          {url.visitsByDate.length ? (
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-left text-slate-300">
                    <th className="px-4 py-4">Date</th>
                    <th className="px-4 py-4">Visits</th>
                  </tr>
                </thead>
                <tbody>
                  {url.visitsByDate.map((item) => (
                    <tr key={item.date} className="border-b border-white/5 text-slate-200">
                      <td className="px-4 py-4">{item.date}</td>
                      <td className="px-4 py-4 font-black text-cyan-300">{item.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-2xl bg-slate-950/50 px-4 py-4 text-slate-400">
              No visits yet.
            </p>
          )}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950 p-5 backdrop-blur-2xl">
          <h2 className="mb-4 text-2xl font-black">Recent Visits</h2>

          {url.recentVisits.length ? (
            <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-950/50">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-left text-slate-300">
                    <th className="px-4 py-4">Time</th>
                    <th className="px-4 py-4">Referrer</th>
                    <th className="px-4 py-4">User agent</th>
                  </tr>
                </thead>

                <tbody>
                  {url.recentVisits.map((visit, index) => (
                    <tr
                      key={`${visit.visitedAt}-${index}`}
                      className="border-b border-white/5 text-slate-200"
                    >
                      <td className="px-4 py-4">
                        {new Date(visit.visitedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-4">{visit.referrer || 'Direct'}</td>
                      <td className="max-w-[360px] overflow-hidden text-ellipsis whitespace-nowrap px-4 py-4 text-slate-300">
                        {visit.userAgent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-2xl bg-slate-950/50 px-4 py-4 text-slate-400">
              No recent visits.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}