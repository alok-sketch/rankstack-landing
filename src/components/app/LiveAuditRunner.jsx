import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileSpreadsheet,
  Globe,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';

const STEPS = ['Fetching', 'Comparing', 'Preparing report'];

const SAMPLE_GSC_CSV = `Top queries,Clicks,Impressions,CTR,Position
seo gap analysis tool,24,1840,1.3%,8.4
competitor seo audit,18,1420,1.27%,11.2
how to rank in chatgpt search,11,980,1.12%,14.6
ai search visibility checker,9,760,1.18%,16.1
geo optimization checklist,14,610,2.3%,6.8`;

function validateUrlClient(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, error: 'Enter a URL' };
  if (/\s/.test(trimmed)) return { valid: false, error: 'No spaces allowed' };
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    const host = parsed.hostname;
    if (!host || !host.includes('.') || host.startsWith('.') || host.endsWith('.')) {
      return { valid: false, error: 'Include a valid domain' };
    }
    const tld = host.split('.').pop();
    if (!/^[a-zA-Z]{2,}$/.test(tld)) {
      return { valid: false, error: 'Invalid domain extension' };
    }
    return { valid: true, normalized: parsed.href };
  } catch {
    return { valid: false, error: 'Enter a valid URL' };
  }
}

export function LiveAuditRunner({ initialYourUrl = '', initialCompetitorUrl = '', onAuditCreated }) {
  const [yourUrl, setYourUrl] = useState(initialYourUrl);
  const [competitors, setCompetitors] = useState([initialCompetitorUrl]);
  const [gscOpen, setGscOpen] = useState(false);
  const [gscText, setGscText] = useState('');
  const [errors, setErrors] = useState({ yourUrl: '', competitors: [''], api: '' });
  const [runningStep, setRunningStep] = useState(-1);
  const timerRefs = useRef([]);

  useEffect(() => {
    return () => timerRefs.current.forEach(clearTimeout);
  }, []);

  const isRunning = runningStep >= 0 && runningStep <= 2;

  const updateCompetitor = (idx, value) => {
    setCompetitors((prev) => prev.map((c, i) => (i === idx ? value : c)));
    setErrors((prev) => ({
      ...prev,
      api: '',
      competitors: prev.competitors.map((e, i) => (i === idx ? '' : e)),
    }));
  };

  const addCompetitorField = () => {
    if (competitors.length >= 3) return;
    setCompetitors((prev) => [...prev, '']);
    setErrors((prev) => ({ ...prev, competitors: [...prev.competitors, ''] }));
  };

  const removeCompetitorField = (idx) => {
    if (competitors.length <= 1) return;
    setCompetitors((prev) => prev.filter((_, i) => i !== idx));
    setErrors((prev) => ({
      ...prev,
      competitors: prev.competitors.filter((_, i) => i !== idx),
    }));
  };

  const fillExample = () => {
    setYourUrl('https://rankstack.screamingpancakes.online/');
    setCompetitors(['https://seo.ai/']);
    setErrors({ yourUrl: '', competitors: [''], api: '' });
  };

  const handleGscFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setGscText(text);
    setErrors((prev) => ({ ...prev, api: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRunning) return;

    const yourCheck = validateUrlClient(yourUrl);
    const compChecks = competitors.map(validateUrlClient);
    const compErrors = compChecks.map((res, idx) => {
      if (!res.valid) return res.error;
      if (
        yourCheck.valid &&
        res.normalized.replace(/\/$/, '') === yourCheck.normalized.replace(/\/$/, '')
      ) {
        return 'Must differ from your URL';
      }
      const dupIdx = compChecks.findIndex(
        (other, j) =>
          j < idx &&
          other.valid &&
          other.normalized.replace(/\/$/, '') === res.normalized.replace(/\/$/, '')
      );
      if (dupIdx !== -1) return 'Duplicate competitor URL';
      return '';
    });

    if (!yourCheck.valid || compErrors.some(Boolean)) {
      setErrors({
        yourUrl: yourCheck.valid ? '' : yourCheck.error,
        competitors: compErrors,
        api: '',
      });
      return;
    }

    setErrors({ yourUrl: '', competitors: competitors.map(() => ''), api: '' });
    timerRefs.current.forEach(clearTimeout);
    setRunningStep(0);

    const t1 = setTimeout(() => setRunningStep((s) => (s === 0 ? 1 : s)), 900);
    const t2 = setTimeout(() => setRunningStep((s) => (s <= 1 ? 2 : s)), 2100);
    timerRefs.current = [t1, t2];

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          yourUrl: yourCheck.normalized,
          competitorUrls: compChecks.map((c) => c.normalized),
          gscData: gscText.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Audit failed (${res.status})`);
      }
      timerRefs.current.forEach(clearTimeout);
      setRunningStep(-1);
      onAuditCreated(data.audit);
    } catch (err) {
      timerRefs.current.forEach(clearTimeout);
      setRunningStep(-1);
      setErrors((prev) => ({
        ...prev,
        api: err.message || 'Unable to reach live page. Check URL and try again.',
      }));
    }
  };

  return (
    <section className="rounded-2xl border border-[#EAE6E1] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
            <Sparkles className="h-3 w-3 text-[#EE8137]" />
            Live SEO + GEO Engine
          </div>
          <h1 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-[#18181B] sm:text-2xl">
            Run a live page comparison
          </h1>
        </div>

        <button
          type="button"
          onClick={fillExample}
          className="cursor-pointer rounded-lg border border-[#EAE6E1] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#52525B] transition-colors hover:border-[#EE8137] hover:text-[#18181B]"
        >
          Load sample URLs
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Your URL */}
          <div>
            <div className="flex items-center justify-between gap-2 pb-1.5">
              <label
                htmlFor="app-your-url"
                className="text-xs font-semibold uppercase tracking-wider text-[#52525B]"
              >
                Your URL
              </label>
              {errors.yourUrl && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                  <AlertCircle className="h-3 w-3" />
                  {errors.yourUrl}
                </span>
              )}
            </div>
            <div className="relative">
              <Globe className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#52525B]/70" />
              <input
                id="app-your-url"
                type="url"
                value={yourUrl}
                onChange={(e) => {
                  setYourUrl(e.target.value);
                  if (errors.yourUrl || errors.api) {
                    setErrors((prev) => ({ ...prev, yourUrl: '', api: '' }));
                  }
                }}
                placeholder="https://yoursite.com/page"
                disabled={isRunning}
                className={`h-11 w-full rounded-xl border bg-[#FAF9F6] pl-9 pr-3 font-mono text-[13px] text-[#18181B] focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.yourUrl
                    ? 'border-[#B45309]/60 focus:border-[#B45309] focus:ring-[#FFFBEB]'
                    : 'border-[#EAE6E1] focus:border-[#EE8137] focus:ring-[#FFF3EB]'
                }`}
              />
            </div>
          </div>

          {/* Competitor URLs */}
          <div className="space-y-3">
            {competitors.map((compVal, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between gap-2 pb-1.5">
                  <label
                    htmlFor={`app-comp-url-${idx}`}
                    className="text-xs font-semibold uppercase tracking-wider text-[#52525B]"
                  >
                    Competitor URL {competitors.length > 1 ? `#${idx + 1}` : ''}
                  </label>
                  {errors.competitors[idx] && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                      <AlertCircle className="h-3 w-3" />
                      {errors.competitors[idx]}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Globe className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#52525B]/70" />
                    <input
                      id={`app-comp-url-${idx}`}
                      type="url"
                      value={compVal}
                      onChange={(e) => updateCompetitor(idx, e.target.value)}
                      placeholder="https://competitor.com/page"
                      disabled={isRunning}
                      className={`h-11 w-full rounded-xl border bg-[#FAF9F6] pl-9 pr-3 font-mono text-[13px] text-[#18181B] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.competitors[idx]
                          ? 'border-[#B45309]/60 focus:border-[#B45309] focus:ring-[#FFFBEB]'
                          : 'border-[#EAE6E1] focus:border-[#EE8137] focus:ring-[#FFF3EB]'
                      }`}
                    />
                  </div>
                  {competitors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCompetitorField(idx)}
                      aria-label="Remove competitor"
                      disabled={isRunning}
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] text-[#52525B] hover:border-[#B45309] hover:text-[#B45309]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {competitors.length < 3 && (
              <button
                type="button"
                onClick={addCompetitorField}
                disabled={isRunning}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#D96B22] hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add competitor (up to 3)
              </button>
            )}
          </div>
        </div>

        {/* Optional Search Console Data Drawer */}
        <div className="rounded-xl border border-[#EAE6E1] bg-[#FAF9F6]">
          <button
            type="button"
            onClick={() => setGscOpen((o) => !o)}
            className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-xs font-semibold text-[#18181B]"
          >
            <span className="inline-flex items-center gap-2">
              <FileSpreadsheet className="h-4 w-4 text-[#EE8137]" />
              <span>
                Add Google Search Console data (optional) — find easy wins in positions 5–20
              </span>
              {gscText.trim() && (
                <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#047857]">
                  Data attached
                </span>
              )}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#52525B] transition-transform ${
                gscOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {gscOpen && (
            <div className="border-t border-[#EAE6E1] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B]">
                <span>
                  Upload <span className="font-mono">Queries.csv</span> from GSC Performance export or paste CSV/TSV rows (<span className="font-mono">Query, Clicks, Impressions, CTR, Position</span>).
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EAE6E1] bg-white px-2.5 py-1 text-xs font-semibold text-[#18181B] hover:border-[#EE8137]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload CSV</span>
                    <input
                      type="file"
                      accept=".csv,.tsv,.txt,.json"
                      onChange={handleGscFileUpload}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setGscText(SAMPLE_GSC_CSV)}
                    className="cursor-pointer rounded-lg border border-[#EAE6E1] bg-white px-2.5 py-1 text-xs font-semibold text-[#52525B] hover:border-[#EE8137] hover:text-[#18181B]"
                  >
                    Load sample GSC CSV
                  </button>
                  {gscText && (
                    <button
                      type="button"
                      onClick={() => setGscText('')}
                      className="cursor-pointer text-xs font-semibold text-[#B45309] hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <textarea
                rows={4}
                value={gscText}
                onChange={(e) => setGscText(e.target.value)}
                placeholder={`Top queries,Clicks,Impressions,CTR,Position\nseo gap tool,24,1840,1.3%,8.4`}
                disabled={isRunning}
                className="w-full rounded-xl border border-[#EAE6E1] bg-white p-3 font-mono text-xs text-[#18181B] focus:border-[#EE8137] focus:outline-none"
              />
            </div>
          )}
        </div>

        {errors.api && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[#B45309]/30 bg-[#FFFBEB] px-4 py-3 text-xs font-medium text-[#B45309]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errors.api}</span>
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#EAE6E1] pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            {isRunning ? (
              STEPS.map((label, idx) => (
                <span key={label} className="inline-flex items-center gap-1.5 text-xs">
                  {runningStep > idx ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#047857]" />
                  ) : runningStep === idx ? (
                    <span className="h-2 w-2 rounded-full bg-[#EE8137] animate-pulse" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-[#EAE6E1]" />
                  )}
                  <span
                    className={
                      runningStep === idx
                        ? 'font-semibold text-[#18181B]'
                        : runningStep > idx
                          ? 'font-medium text-[#047857]'
                          : 'text-[#52525B]/60'
                    }
                  >
                    {label}
                  </span>
                </span>
              ))
            ) : (
              <span className="text-xs text-[#52525B]">
                Checks HTML rendering, canonicals, <span className="font-mono">noindex</span>, broken links, schema, and AI search bots.
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isRunning}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-6 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22] disabled:cursor-wait sm:w-auto"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{STEPS[runningStep]}...</span>
              </>
            ) : (
              <>
                <span>Run live audit</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
