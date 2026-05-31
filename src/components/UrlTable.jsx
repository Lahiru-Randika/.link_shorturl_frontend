import { Link } from 'react-router-dom';

const formatDate = (value) => {
  if (!value) return 'No expiry';
  return new Date(value).toLocaleString();
};

export default function UrlTable({ urls, onEdit, onDelete }) {
  if (!urls.length) {
    return (
      <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
          🔗
        </div>
        <h3 className="text-xl font-black text-white">No URLs created yet</h3>
        <p className="mt-2 text-sm text-slate-400">
          Create your first shortened URL using the form above.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-left text-slate-300">
              <th className="px-4 py-4 font-bold">Short URL</th>
              <th className="px-4 py-4 font-bold">Original URL</th>
              <th className="px-4 py-4 font-bold">Visits</th>
              <th className="px-4 py-4 font-bold">Expiry</th>
              <th className="px-4 py-4 font-bold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {urls.map((url) => (
              <tr
                key={url.id}
                className="border-b border-white/5 text-slate-200 transition duration-300 hover:bg-white/[0.06]"
              >
                <td className="px-4 py-4">
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-black text-cyan-200 transition hover:bg-cyan-400/20 hover:text-cyan-100"
                  >
                    {url.shortCode}
                  </a>
                </td>

                <td
                  className="max-w-[340px] overflow-hidden text-ellipsis whitespace-nowrap px-4 py-4 text-slate-300"
                  title={url.originalUrl}
                >
                  {url.originalUrl}
                </td>

                <td className="px-4 py-4">
                  <span className="rounded-full bg-blue-400/10 px-3 py-1 font-black text-blue-200">
                    {url.visitCount}
                  </span>
                </td>

                <td className="px-4 py-4 text-slate-300">{formatDate(url.expiresAt)}</td>

                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/urls/${url.id}`}
                      className="rounded-xl bg-cyan-400/10 px-3 py-2 text-xs font-black text-cyan-200 transition hover:bg-cyan-400/20 hover:no-underline"
                    >
                      Analytics
                    </Link>

                    <button
                      type="button"
                      onClick={() => onEdit(url)}
                      className="rounded-xl bg-violet-400/10 px-3 py-2 text-xs font-black text-violet-200 transition hover:bg-violet-400/20"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(url.id)}
                      className="rounded-xl bg-red-400/10 px-3 py-2 text-xs font-black text-red-200 transition hover:bg-red-400/20"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}