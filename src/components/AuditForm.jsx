import { useState, useRef, useEffect } from 'react';
import { ArrowRight, AlertCircle, CheckCircle2, Globe, Loader2 } from 'lucide-react';

const STEPS = ['Fetching', 'Comparing', 'Preparing report'];

export function validateUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter a URL to audit' };
  }
  if (/\s/.test(trimmed)) {
    return { valid: false, error: 'URL cannot contain spaces' };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, error: 'Use http:// or https://' };
    }
    const host = parsed.hostname;
    if (!host || !host.includes('.') || host.startsWith('.') || host.endsWith('.')) {
      return { valid: false, error: 'Include a valid domain (e.g. site.com)' };
    }
    const parts = host.split('.');
    const tld = parts[parts.length - 1];
    if (!/^[a-zA-Z]{2,}$/.test(tld)) {
      return { valid: false, error: 'Enter a valid domain extension' };
    }
    const displayPath = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : '';
    return {
      valid: true,
      normalized: parsed.href.replace(/\/$/, ''),
      host: `${host}${displayPath}`,
    };
  } catch {
    return { valid: false, error: 'Enter a valid URL (e.g. https://site.com)' };
  }
}

export function AuditForm({
  idPrefix = 'hero',
  variant = 'surface',
  onAuditComplete,
  inputRefExternal,
}) {
  const [yourUrl, setYourUrl] = useState('');
  const [competitorUrl, setCompetitorUrl] = useState('');
  const [errors, setErrors] = useState({ yourUrl: '', competitorUrl: '', api: '' });
  const [touched, setTouched] = useState({ yourUrl: false, competitorUrl: false });
  const [stepIndex, setStepIndex] = useState(-1); // -1 = idle, 0..2 = running, 3 = done
  const timersRef = useRef([]);
  const localYourRef = useRef(null);
  const yourInputRef = inputRefExternal || localYourRef;

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const handleFieldChange = (field, value) => {
    if (field === 'yourUrl') {
      setYourUrl(value);
      if (touched.yourUrl) {
        const res = validateUrl(value);
        setErrors((prev) => ({ ...prev, yourUrl: res.valid ? '' : res.error, api: '' }));
      } else if (errors.yourUrl || errors.api) {
        setErrors((prev) => ({ ...prev, yourUrl: '', api: '' }));
      }
    } else {
      setCompetitorUrl(value);
      if (touched.competitorUrl) {
        const res = validateUrl(value);
        setErrors((prev) => ({ ...prev, competitorUrl: res.valid ? '' : res.error, api: '' }));
      } else if (errors.competitorUrl || errors.api) {
        setErrors((prev) => ({ ...prev, competitorUrl: '', api: '' }));
      }
    }
    if (stepIndex === 3) setStepIndex(-1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (stepIndex >= 0 && stepIndex <= 2) return;

    const resYours = validateUrl(yourUrl);
    const resComp = validateUrl(competitorUrl);

    let compError = resComp.valid ? '' : resComp.error;
    if (resYours.valid && resComp.valid && resYours.normalized === resComp.normalized) {
      compError = 'Must differ from your URL';
    }

    setTouched({ yourUrl: true, competitorUrl: true });
    setErrors({
      yourUrl: resYours.valid ? '' : resYours.error,
      competitorUrl: compError,
      api: '',
    });

    if (!resYours.valid || compError) {
      return;
    }

    clearTimers();
    setStepIndex(0);

    const t1 = setTimeout(() => setStepIndex((s) => (s === 0 ? 1 : s)), 850);
    const t2 = setTimeout(() => setStepIndex((s) => (s <= 1 ? 2 : s)), 1800);
    timersRef.current = [t1, t2];

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          yourUrl: resYours.normalized,
          competitorUrls: [resComp.normalized],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Audit failed (${response.status})`);
      }

      clearTimers();
      setStepIndex(3);
      if (onAuditComplete) {
        onAuditComplete({
          audit: data.audit,
          yourUrl: resYours.normalized,
          yourHost: resYours.host,
          competitorUrl: resComp.normalized,
          competitorHost: resComp.host,
        });
      }
    } catch (err) {
      clearTimers();
      setStepIndex(-1);
      setErrors((prev) => ({
        ...prev,
        api: err.message || 'Unable to reach audit engine. Please verify URLs and try again.',
      }));
    }
  };

  const isRunning = stepIndex >= 0 && stepIndex <= 2;
  const isDone = stepIndex === 3;

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="rounded-2xl border border-[#EAE6E1] bg-white p-2.5 shadow-[0_8px_30px_rgba(24,24,27,0.05)] transition-shadow sm:p-3">
        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-[1fr_1fr_auto] lg:items-start">
          {/* Your URL field */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
              <label
                htmlFor={`${idPrefix}-your-url`}
                className="text-xs font-semibold uppercase tracking-wider text-[#52525B]"
              >
                Your URL
              </label>
              {errors.yourUrl && (
                <span
                  id={`${idPrefix}-your-url-error`}
                  role="alert"
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]"
                >
                  <AlertCircle className="h-3 w-3 shrink-0" />
                  <span>{errors.yourUrl}</span>
                </span>
              )}
            </div>
            <div className="relative flex items-center">
              <Globe className="pointer-events-none absolute left-3 h-4 w-4 text-[#52525B]/70" />
              <input
                ref={yourInputRef}
                id={`${idPrefix}-your-url`}
                type="url"
                inputMode="url"
                value={yourUrl}
                onChange={(e) => handleFieldChange('yourUrl', e.target.value)}
                placeholder="https://yoursite.com/pricing"
                aria-invalid={Boolean(errors.yourUrl)}
                aria-describedby={errors.yourUrl ? `${idPrefix}-your-url-error` : undefined}
                disabled={isRunning}
                className={`h-11 w-full rounded-xl border bg-[#FAF9F6] pl-9 pr-3 font-mono text-[13px] text-[#18181B] placeholder:text-[#52525B]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.yourUrl
                    ? 'border-[#B45309]/60 focus:border-[#B45309] focus:ring-[#FFFBEB]'
                    : 'border-[#EAE6E1] focus:border-[#EE8137] focus:ring-[#FFF3EB]'
                }`}
              />
            </div>
          </div>

          {/* Competitor URL field */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
              <label
                htmlFor={`${idPrefix}-competitor-url`}
                className="text-xs font-semibold uppercase tracking-wider text-[#52525B]"
              >
                Competitor URL
              </label>
              {errors.competitorUrl && (
                <span
                  id={`${idPrefix}-competitor-url-error`}
                  role="alert"
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]"
                >
                  <AlertCircle className="h-3 w-3 shrink-0" />
                  <span>{errors.competitorUrl}</span>
                </span>
              )}
            </div>
            <div className="relative flex items-center">
              <Globe className="pointer-events-none absolute left-3 h-4 w-4 text-[#52525B]/70" />
              <input
                id={`${idPrefix}-competitor-url`}
                type="url"
                inputMode="url"
                value={competitorUrl}
                onChange={(e) => handleFieldChange('competitorUrl', e.target.value)}
                placeholder="https://competitor.com/pricing"
                aria-invalid={Boolean(errors.competitorUrl)}
                aria-describedby={
                  errors.competitorUrl ? `${idPrefix}-competitor-url-error` : undefined
                }
                disabled={isRunning}
                className={`h-11 w-full rounded-xl border bg-[#FAF9F6] pl-9 pr-3 font-mono text-[13px] text-[#18181B] placeholder:text-[#52525B]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.competitorUrl
                    ? 'border-[#B45309]/60 focus:border-[#B45309] focus:ring-[#FFFBEB]'
                    : 'border-[#EAE6E1] focus:border-[#EE8137] focus:ring-[#FFF3EB]'
                }`}
              />
            </div>
          </div>

          {/* Submit button */}
          <div className="flex flex-col lg:pt-[22px]">
            <button
              type="submit"
              disabled={isRunning}
              className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] shadow-sm transition-all duration-150 hover:bg-[#D96B22] active:scale-[0.99] disabled:cursor-wait disabled:opacity-95 lg:w-auto lg:min-w-[180px]"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#18181B]" />
                  <span>{STEPS[stepIndex]}...</span>
                </>
              ) : (
                <>
                  <span>Run free audit</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {errors.api && (
          <div
            role="alert"
            className="mt-3 flex items-center gap-2 rounded-xl border border-[#B45309]/30 bg-[#FFFBEB] px-3 py-2 text-xs font-medium text-[#B45309]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errors.api}</span>
          </div>
        )}

        {/* Live progress steps bar */}
        {(isRunning || isDone) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE6E1] px-1.5 pt-2.5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {STEPS.map((label, idx) => {
                const completed = isDone || stepIndex > idx;
                const active = isRunning && stepIndex === idx;
                return (
                  <div key={label} className="flex items-center gap-1.5 text-xs">
                    {completed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#047857]" />
                    ) : active ? (
                      <span className="h-2 w-2 rounded-full bg-[#EE8137] animate-pulse" />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-[#EAE6E1]" />
                    )}
                    <span
                      className={
                        completed
                          ? 'font-medium text-[#047857]'
                          : active
                            ? 'font-semibold text-[#18181B]'
                            : 'text-[#52525B]/60'
                      }
                    >
                      {label}
                    </span>
                    {idx < STEPS.length - 1 && <span className="ml-1 text-[#EAE6E1]">/</span>}
                  </div>
                );
              })}
            </div>
            {isDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
                Opening live report...
              </span>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
