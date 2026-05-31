import { useEffect, useRef, useState } from 'react';

const emptyForm = {
  originalUrl: '',
  customCode: '',
  expiresAt: '',
};

const toDatetimeLocal = (value) => {
  if (!value) return '';
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
};

const getCurrentDatetimeLocal = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const localDate = new Date(now.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
};

const formatDateTimeLabel = (value) => {
  if (!value) return 'Select expiry date and time';

  return new Date(value).toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function UrlForm({ onSubmit, editingUrl, onCancel }) {
  const expiryInputRef = useRef(null);

  const [form, setForm] = useState(emptyForm);
  const [minDateTime, setMinDateTime] = useState(getCurrentDatetimeLocal());
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingUrl) {
      setForm({
        originalUrl: editingUrl.originalUrl || '',
        customCode: editingUrl.shortCode || '',
        expiresAt: toDatetimeLocal(editingUrl.expiresAt),
      });
    } else {
      setForm(emptyForm);
    }

    setFormError('');
    setSubmitting(false);
    setMinDateTime(getCurrentDatetimeLocal());
  }, [editingUrl]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormError('');

    if (name === 'expiresAt' && value) {
      const selectedDate = new Date(value);
      const currentDate = new Date();

      if (selectedDate <= currentDate) {
        setFormError('Please choose a future expiry date and time.');
        setForm((current) => ({
          ...current,
          expiresAt: '',
        }));
        return;
      }
    }

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const openExpiryPicker = () => {
    const input = expiryInputRef.current;
    if (!input) return;

    const currentMin = getCurrentDatetimeLocal();

    setMinDateTime(currentMin);
    input.min = currentMin;

    if (typeof input.showPicker === 'function') {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  const clearExpiry = () => {
    setFormError('');

    setForm((current) => ({
      ...current,
      expiresAt: '',
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    if (form.expiresAt) {
      const selectedExpiry = new Date(form.expiresAt);
      const currentDate = new Date();

      if (selectedExpiry <= currentDate) {
        setFormError('Expiry date and time must be in the future.');
        return;
      }
    }

    const payload = {
      originalUrl: form.originalUrl,
      customCode: form.customCode.trim() || undefined,
      expiresAt: form.expiresAt ? new Date(form.expiresAt).toISOString() : null,
    };

    try {
      setSubmitting(true);

      await onSubmit(payload);

      if (!editingUrl) {
        setForm(emptyForm);
      }
    } catch (err) {
      setFormError(err.message || 'Failed to save URL.');
    } finally {
      setSubmitting(false);
    }
  };

  const buttonText = submitting
    ? editingUrl
      ? 'Updating...'
      : 'Creating...'
    : editingUrl
      ? 'Update URL'
      : 'Create Short URL';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {formError && (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200">
          {formError}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <label className="block lg:col-span-2">
          <span className="mb-2 block text-sm font-bold text-slate-200">
            Original URL
          </span>

          <input
            name="originalUrl"
            type="url"
            placeholder="https://example.com/long/link"
            value={form.originalUrl}
            onChange={handleChange}
            disabled={submitting}
            required
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-200">
            Custom short code <span className="text-slate-400">(optional)</span>
          </span>

          <input
            name="customCode"
            placeholder="my-code"
            value={form.customCode}
            onChange={handleChange}
            disabled={submitting}
            minLength={4}
            maxLength={30}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-blue-300/70 focus:ring-4 focus:ring-blue-400/10 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </label>

        <div className="block">
          <span className="mb-2 block text-sm font-bold text-slate-200">
            Expiry date/time <span className="text-slate-400">(optional)</span>
          </span>

          <div className="relative">
            <button
              type="button"
              onClick={openExpiryPicker}
              disabled={submitting}
              className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-left text-white outline-none transition duration-300 hover:border-violet-300/50 hover:bg-slate-950 focus:border-violet-300/70 focus:ring-4 focus:ring-violet-400/10 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className={form.expiresAt ? 'text-white' : 'text-slate-500'}>
                {formatDateTimeLabel(form.expiresAt)}
              </span>

              <span className="ml-3 flex h-6 w-7 items-center justify-center rounded-xl bg-violet-400/10 text-lg text-violet-200 transition group-hover:bg-violet-400/20">
                📅
              </span>
            </button>

            <input
              ref={expiryInputRef}
              name="expiresAt"
              type="datetime-local"
              value={form.expiresAt}
              min={minDateTime}
              onChange={handleChange}
              className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
              tabIndex={-1}
            />
          </div>

          <p className="mt-2 text-xs text-slate-400">
            Past dates and times are blocked. Please choose a future expiry time.
          </p>

          {form.expiresAt && (
            <button
              type="button"
              onClick={clearExpiry}
              disabled={submitting}
              className="mt-2 text-xs font-bold text-slate-400 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Clear expiry date
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-6 py-3.5 font-black text-white shadow-xl shadow-cyan-500/20 transition duration-300 hover:scale-[1.02] hover:shadow-cyan-400/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="relative flex items-center gap-2">
            {submitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {buttonText}
          </span>
        </button>

        {editingUrl && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-2xl border border-white/10 bg-white/10 px-6 py-3.5 font-bold text-slate-200 transition duration-300 hover:bg-white/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}