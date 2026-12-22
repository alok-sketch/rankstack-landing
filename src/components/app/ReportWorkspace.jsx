import { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  FileSpreadsheet,
  Layers,
  LayoutGrid,
  Link2Off,
  Loader2,
  Lock,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import { loadRazorpayCheckout } from '../../lib/razorpay';
import { clearPendingPayment, savePendingPayment } from '../../lib/auditStore';

const TABS = [
  { id: 'overview', label: 'Overview & Fixes', icon: LayoutGrid },
  { id: 'matrix', label: 'Gap Matrix', icon: Table2 },
  { id: 'gsc', label: 'Search Console (5–20)', icon: FileSpreadsheet },
  { id: 'structure', label: 'Structure Diff', icon: Layers },
  { id: 'bots', label: 'Indexing, Bots & Tech', icon: Bot },
  { id: 'assets', label: 'Deployable Assets', icon: FileCode2 },
];

function PriorityBadge({ status, label }) {
  if (status === 'pass') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      {label}
    </span>
  );
}

function ConfidenceBadge({ confidence }) {
  const styles = {
    verified: 'bg-[#ECFDF5] text-[#047857] border-[#047857]/20',
    likely: 'bg-[#FFF3EB] text-[#18181B] border-[#EE8137]/30',
    experiment: 'bg-[#FFFBEB] text-[#B45309] border-[#B45309]/25',
  };
  const labels = {
    verified: 'Verified',
    likely: 'Likely',
    experiment: 'Experiment',
  };
  const key = styles[confidence] ? confidence : 'likely';
  return (
    <span
      title={
        key === 'verified'
          ? 'Measured technical fault or real user/GSC data'
          : key === 'likely'
            ? 'Pattern present on competitors'
            : 'Emerging GEO / AI citation tactic'
      }
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${styles[key]}`}
    >
      {labels[key]}
    </span>
  );
}

function CopyButton({ text, label = 'Copy', disabled = false }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (disabled) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EAE6E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#EE8137] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#047857]" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}

function CompetitorSelector({ competitors, selectedIdx, onSelect }) {
  if (competitors.length <= 1) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-[#52525B]">Comparing right side with:</span>
      <div className="inline-flex flex-wrap rounded-xl border border-[#EAE6E1] bg-white p-1">
        {competitors.map((comp, idx) => (
          <button
            key={comp.finalUrl}
            type="button"
            onClick={() => onSelect(idx)}
            className={`cursor-pointer rounded-lg px-3 py-1 font-mono text-xs font-semibold transition-colors ${
              selectedIdx === idx
                ? 'bg-[#FFF3EB] text-[#18181B]'
                : 'text-[#52525B] hover:text-[#18181B]'
            }`}
          >
            {comp.hostname}
          </button>
        ))}
      </div>
    </div>
  );
}

function LockedSectionShell({ title, description, priceInr, paying, onUnlock, children }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white">
      <div aria-hidden="true" className="pointer-events-none select-none opacity-45 blur-[6px]">
        {children}
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-[#FAF9F6]/70 p-6 backdrop-blur-[2px]">
        <div className="w-full max-w-md rounded-2xl border-2 border-[#EE8137] bg-white p-6 text-center shadow-lg">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-lg font-bold text-[#18181B]">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">{description}</p>
          <button
            type="button"
            onClick={onUnlock}
            disabled={paying}
            className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22] disabled:cursor-wait"
          >
            {paying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Opening Razorpay...</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                <span>Unlock full report — ₹{priceInr}</span>
              </>
            )}
          </button>
          <p className="mt-2.5 text-[11px] text-[#52525B]">
            One-time Razorpay payment · Unlocks all 6 report tabs &amp; exports
          </p>
        </div>
      </div>
    </div>
  );
}

function PageSnapshotCard({ title, page, accent = false, isLocked = false }) {
  return (
    <div
      className={`rounded-2xl border bg-white p-5 sm:p-6 ${
        accent ? 'border-[#EE8137]' : 'border-[#EAE6E1]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
          {title}
        </span>
        <span className="font-mono text-xs text-[#52525B]">
          HTTP {page.status} · {page.responseTimeMs} ms
        </span>
      </div>

      <h3 className="mt-2.5 truncate font-mono text-sm font-bold text-[#18181B]">
        {page.finalUrl}
      </h3>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-center text-xs">
        <div>
          <span className="block text-[#52525B]">Words</span>
          <strong className="font-mono text-sm text-[#18181B]">{page.structure.wordCount}</strong>
        </div>
        <div>
          <span className="block text-[#52525B]">H1 / H2 / H3</span>
          <strong className="font-mono text-sm text-[#18181B]">
            {page.structure.h1Count} / {page.structure.h2Count} / {page.structure.h3Count}
          </strong>
        </div>
        <div>
          <span className="block text-[#52525B]">Tables / Lists</span>
          <strong className="font-mono text-sm text-[#18181B]">
            {page.structure.tableCount} / {page.structure.listCount}
          </strong>
        </div>
      </div>

      <dl
        className={`mt-4 space-y-2.5 text-xs ${
          isLocked ? 'select-none blur-[4px] opacity-60' : ''
        }`}
      >
        <div className="rounded-lg bg-[#FAF9F6] px-3 py-2">
          <dt className="font-semibold text-[#52525B]">
            Title tag ({page.metadata.titleLength} chars)
          </dt>
          <dd className="mt-0.5 text-[#18181B]">{page.metadata.title || 'Missing'}</dd>
        </div>
        <div className="rounded-lg bg-[#FAF9F6] px-3 py-2">
          <dt className="font-semibold text-[#52525B]">
            Meta description ({page.metadata.metaDescriptionLength} chars)
          </dt>
          <dd className="mt-0.5 text-[#18181B]">
            {page.metadata.metaDescription || 'Missing'}
          </dd>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#FAF9F6] px-3 py-2">
            <dt className="font-semibold text-[#52525B]">JSON-LD Schemas</dt>
            <dd className="mt-0.5 font-mono text-[#18181B]">
              {page.schema.types.length ? page.schema.types.join(', ') : 'None'}
            </dd>
          </div>
          <div className="rounded-lg bg-[#FAF9F6] px-3 py-2">
            <dt className="font-semibold text-[#52525B]">SSR / Raw HTML</dt>
            <dd className="mt-0.5 font-semibold text-[#18181B]">
              {page.technical.ssrRendered ? 'SSR content ready' : 'Thin / JS shell'}
            </dd>
          </div>
        </div>
      </dl>
    </div>
  );
}

function RobotsColumn({ label, page, highlight = false }) {
  const { robots } = page.technical;
  const canonicalLabel =
    page.metadata.canonicalStatus === 'self'
      ? 'Self-referencing'
      : page.metadata.canonicalStatus === 'mismatch'
        ? `Mismatch (${page.metadata.canonical})`
        : page.metadata.canonicalStatus === 'duplicate'
          ? `Duplicate (${page.metadata.canonicalCount})`
          : 'Missing';

  return (
    <div
      className={`rounded-2xl border bg-white p-5 sm:p-6 ${
        highlight ? 'border-[#EE8137]' : 'border-[#EAE6E1]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#EAE6E1] pb-3">
        <div>
          <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
            {label}
          </span>
          <h4 className="mt-1.5 font-mono text-sm font-bold text-[#18181B]">{page.hostname}</h4>
        </div>
        <span className="font-mono text-xs text-[#52525B]">
          {robots.exists ? `robots.txt (${robots.status})` : 'No robots.txt'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-xs sm:grid-cols-2">
        <div>
          <span className="text-[#52525B]">Raw HTML:</span>{' '}
          <strong className={page.technical.ssrRendered ? 'text-[#047857]' : 'text-[#B45309]'}>
            {page.technical.ssrRendered ? 'SSR Ready' : 'JS Shell / Thin'}
          </strong>
        </div>
        <div>
          <span className="text-[#52525B]">Indexable:</span>{' '}
          <strong className={page.technical.hasNoindex ? 'text-[#B45309]' : 'text-[#047857]'}>
            {page.technical.hasNoindex ? 'Blocked (noindex)' : 'Yes'}
          </strong>
        </div>
        <div className="sm:col-span-2">
          <span className="text-[#52525B]">Canonical:</span>{' '}
          <strong
            className={`break-all ${
              page.metadata.canonicalStatus === 'self' ? 'text-[#047857]' : 'text-[#B45309]'
            }`}
          >
            {canonicalLabel}
          </strong>
        </div>
        <div>
          <span className="text-[#52525B]">Sitemap rule:</span>{' '}
          <strong className="text-[#18181B]">
            {robots.hasSitemapDirective ? 'Declared' : 'Missing'}
          </strong>
        </div>
        <div>
          <span className="text-[#52525B]">Script bundles:</span>{' '}
          <strong className="font-mono text-[#18181B]">{page.technical.scriptTagCount ?? 0}</strong>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <h5 className="text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
            AI Search &amp; Citation Bots
          </h5>
          <div className="mt-2 space-y-1.5">
            {robots.searchBots.map((b) => (
              <div
                key={b.bot}
                className="flex items-center justify-between rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-3 py-2 text-xs"
              >
                <div className="min-w-0 pr-2">
                  <span className="font-mono font-bold text-[#18181B]">{b.bot}</span>
                  <span className="ml-2 truncate text-[11px] text-[#52525B]">{b.source}</span>
                </div>
                <PriorityBadge
                  status={b.allowed ? 'pass' : 'gap'}
                  label={b.allowed ? 'Allowed' : 'Blocked'}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h5 className="text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
            Model Training Crawlers
          </h5>
          <div className="mt-2 space-y-1.5">
            {robots.trainingBots.map((b) => (
              <div
                key={b.bot}
                className="flex items-center justify-between rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-3 py-2 text-xs"
              >
                <div className="min-w-0 pr-2">
                  <span className="font-mono font-bold text-[#18181B]">{b.bot}</span>
                  <span className="ml-2 truncate text-[11px] text-[#52525B]">{b.source}</span>
                </div>
                <span className="shrink-0 rounded-full border border-[#EAE6E1] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#52525B]">
                  {b.allowed ? 'Allowed' : 'Blocked'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReportWorkspace({
  audit,
  pendingPayment,
  onPendingPaymentChange,
  onAuditUnlocked,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [filter, setFilter] = useState('all');
  const [confidenceFilter, setConfidenceFilter] = useState('all');
  const [selectedCompIdx, setSelectedCompIdx] = useState(0);
  const [paying, setPaying] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  const { yourPage, competitors, gsc, scores, summary, checks, assets } = audit;
  const activeCompetitor = competitors[selectedCompIdx] || competitors[0];
  const isLocked = Boolean(audit.locked);
  const priceInr = audit.priceInr || 19;

  const filteredChecks = checks.filter((c) => {
    const statusOk =
      filter === 'all' ||
      (filter === 'gaps' && c.status === 'gap') ||
      (filter === 'passed' && c.status === 'pass');
    const confOk = confidenceFilter === 'all' || c.confidence === confidenceFilter;
    return statusOk && confOk;
  });

  const handleUnlockPayment = async () => {
    if (paying || !isLocked) return;
    setPaying(true);
    setPaymentError('');

    try {
      const orderRes = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auditId: audit.id,
          sealedAudit: audit.sealedAudit,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Could not initiate Razorpay order');
      }

      const pendingRecord = {
        auditId: audit.id,
        orderId: orderData.orderId,
        sealedAudit: audit.sealedAudit,
      };
      savePendingPayment(pendingRecord);
      if (onPendingPaymentChange) {
        onPendingPaymentChange(pendingRecord);
      }

      const Razorpay = await loadRazorpayCheckout();

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'RankStack',
        description: `Full SEO & GEO Gap Report (${yourPage.hostname})`,
        order_id: orderData.orderId,
        theme: {
          color: '#EE8137',
        },
        modal: {
          ondismiss: () => {
            setPaying(false);
          },
        },
        handler: async (response) => {
          try {
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                auditId: audit.id,
                sealedAudit: audit.sealedAudit,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              throw new Error(verifyData.error || 'Payment verification failed');
            }
            clearPendingPayment();
            if (onPendingPaymentChange) onPendingPaymentChange(null);
            setPaying(false);
            if (onAuditUnlocked) {
              onAuditUnlocked(verifyData.audit);
            }
          } catch (err) {
            setPaying(false);
            setPaymentError(err.message || 'Verification failed. Contact io.alokv@gmail.com.');
          }
        },
      };

      const rzp = new Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setPaying(false);
        setPaymentError(resp?.error?.description || 'Payment failed. Please try again.');
      });
      rzp.open();
    } catch (err) {
      setPaying(false);
      setPaymentError(err.message || 'Unable to start Razorpay checkout');
    }
  };

  const handleRestorePayment = async () => {
    if (restoring || !pendingPayment?.orderId) return;
    setRestoring(true);
    setPaymentError('');
    try {
      const res = await fetch('/api/payment/check-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: pendingPayment.orderId,
          auditId: audit.id,
          sealedAudit: audit.sealedAudit || pendingPayment.sealedAudit,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not check payment status');
      }
      if (!data.unlocked || !data.audit) {
        setPaymentError('Payment not completed yet for this order. Complete checkout or try again.');
        setRestoring(false);
        return;
      }
      clearPendingPayment();
      if (onPendingPaymentChange) onPendingPaymentChange(null);
      setRestoring(false);
      if (onAuditUnlocked) {
        onAuditUnlocked(data.audit);
      }
    } catch (err) {
      setRestoring(false);
      setPaymentError(err.message || 'Could not verify pending payment');
    }
  };

  const downloadMarkdown = () => {
    if (isLocked) return;
    const blob = new Blob([assets.markdownReport], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rankstack-gap-report-${yourPage.hostname}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const brokenLinks = yourPage.technical.linkHealth?.brokenLinks || [];
  const restrictedLinks = yourPage.technical.linkHealth?.restrictedLinks || [];
  const checkedLinksCount = yourPage.technical.linkHealth?.checkedCount || 0;

  return (
    <div className="space-y-6">
      {/* Unlock Banner when report is masked */}
      {isLocked && (
        <div className="rounded-2xl border-2 border-[#EE8137] bg-[#FFF3EB] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1">
              <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                <Lock className="h-3 w-3 shrink-0" />
                <span>Preview masked · ₹{priceInr} per full audit</span>
              </div>
              <h2 className="mt-2 text-lg font-extrabold text-[#18181B] sm:text-xl">
                {summary.gapsCount} gaps detected — unlock exact fixes &amp; competitor breakdown for ₹{priceInr}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                Pay once via Razorpay (UPI, Card, Netbanking) to reveal full fix guidance, competitor comparisons, broken link URLs, GSC 5–20 query targets, and copyable <span className="font-mono">robots.txt</span> / JSON-LD assets.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row lg:w-[240px] lg:flex-col">
              <button
                type="button"
                onClick={handleUnlockPayment}
                disabled={paying || restoring}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 py-2.5 text-center text-sm font-bold text-[#18181B] shadow-sm transition-colors hover:bg-[#D96B22] disabled:cursor-wait"
              >
                {paying ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4 shrink-0" />
                    <span>Unlock report — ₹{priceInr}</span>
                  </>
                )}
              </button>

              {pendingPayment?.auditId === audit.id && (
                <button
                  type="button"
                  onClick={handleRestorePayment}
                  disabled={restoring || paying}
                  className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#EAE6E1] bg-white px-4 py-2 text-center text-xs font-semibold text-[#18181B] transition-colors hover:border-[#EE8137]"
                >
                  {restoring ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                      <span>Checking...</span>
                    </>
                  ) : (
                    <span>Already paid? Restore</span>
                  )}
                </button>
              )}
            </div>
          </div>

          {paymentError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-[#B45309]/30 bg-white px-4 py-2.5 text-xs font-medium text-[#B45309]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{paymentError}</span>
            </div>
          )}
        </div>
      )}

      {/* Report Header Card */}
      <div className="rounded-2xl border border-[#EAE6E1] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EAE6E1] pb-5 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {isLocked ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-0.5 font-semibold text-[#B45309]">
                  <Lock className="h-3 w-3" />
                  Masked preview
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-semibold text-[#047857]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Unlocked{audit.payment?.paymentId ? ` (${audit.payment.paymentId})` : ''}
                </span>
              )}
              <span className="font-mono text-[#52525B]">
                {new Date(audit.createdAt).toLocaleString()}
              </span>
              {gsc && (
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-semibold text-[#047857]">
                  + {gsc.strikingDistanceCount} GSC wins (pos 5–20)
                </span>
              )}
            </div>
            <h2 className="mt-2 truncate font-mono text-base font-bold text-[#18181B] sm:text-lg">
              {yourPage.finalUrl}
            </h2>
            <p className="mt-1 text-xs text-[#52525B]">
              Compared against:{' '}
              <span className="font-mono text-[#18181B]">
                {competitors.map((c) => c.hostname).join(', ')}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={downloadMarkdown}
              disabled={isLocked}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-3.5 text-xs font-semibold text-[#18181B] hover:border-[#EE8137] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              Export .md
            </button>
            <CopyButton
              text={JSON.stringify(audit, null, 2)}
              label="Copy JSON"
              disabled={isLocked}
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#EE8137] text-[#18181B]'
                      : 'bg-[#FAF9F6] text-[#52525B] hover:bg-[#FFF3EB] hover:text-[#18181B]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {isLocked && tab.id !== 'overview' && (
                    <Lock className="h-3 w-3 opacity-60" />
                  )}
                </button>
              );
            })}
          </div>

          <CompetitorSelector
            competitors={competitors}
            selectedIdx={selectedCompIdx}
            onSelect={setSelectedCompIdx}
          />
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                label: 'Parity score',
                value: `${scores.overallParity} / 100`,
                sub: `Competitor avg ${scores.competitorOverall}/100`,
              },
              {
                label: 'Checks passed',
                value: `${summary.passedCount} / ${summary.totalChecks}`,
                sub: 'Passing signals',
              },
              {
                label: 'High priority gaps',
                value: String(summary.highPriorityCount),
                sub: 'Fix these first',
              },
              {
                label: 'Response speed',
                value: `${yourPage.responseTimeMs} ms`,
                sub: `vs ${activeCompetitor.responseTimeMs} ms (${activeCompetitor.hostname})`,
              },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-2xl border border-[#EAE6E1] bg-white p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                  {kpi.label}
                </span>
                <p className="mt-2 font-mono text-2xl font-bold text-[#18181B]">{kpi.value}</p>
                <p className="mt-1 truncate text-xs text-[#52525B]">{kpi.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Pillar Chart */}
            <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#18181B]">
                  Pillar parity
                </h3>
                <div className="flex items-center gap-3 text-[11px] text-[#52525B]">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#F5A66B]" />
                    You
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#18181B]" />
                    Competitors
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {scores.pillars.map((p) => (
                  <div key={p.label}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-[#18181B]">{p.label}</span>
                      <span className="font-mono text-[#52525B]">
                        {p.yours}% vs {p.competitor}%
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#EAE6E1] bg-[#FAF9F6]">
                        <div
                          className="h-full rounded-full bg-[#F5A66B]"
                          style={{ width: `${p.yours}%` }}
                        />
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE6E1]/60">
                        <div
                          className="h-full rounded-full bg-[#18181B]/75"
                          style={{ width: `${p.competitor}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prioritised fix list with confidence labels */}
            <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#18181B]">
                  Prioritised fix queue
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-[#52525B]">
                  <ConfidenceBadge confidence="verified" />
                  <ConfidenceBadge confidence="likely" />
                  <ConfidenceBadge confidence="experiment" />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {checks.filter((c) => c.status === 'gap').length === 0 ? (
                  <div className="rounded-xl bg-[#ECFDF5] p-4 text-sm font-semibold text-[#047857]">
                    No gaps detected across the audited checks.
                  </div>
                ) : (
                  checks
                    .filter((c) => c.status === 'gap')
                    .slice(0, 6)
                    .map((item, idx) => (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-4 sm:flex-row sm:items-start"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#EAE6E1] bg-white font-mono text-[11px] font-bold text-[#18181B]">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[#18181B]">{item.check}</p>
                            <p
                              className={`mt-1 text-xs leading-relaxed text-[#52525B] ${
                                isLocked ? 'select-none blur-[4px]' : ''
                              }`}
                            >
                              {item.fixGuidance}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <ConfidenceBadge confidence={item.confidence} />
                          <PriorityBadge status={item.status} label={item.priority} />
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>

          {/* Side-by-Side Extracted Page Data */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[#18181B]">
              Side-by-side extracted page data
            </h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <PageSnapshotCard title="Your page" page={yourPage} accent isLocked={isLocked} />
              <PageSnapshotCard
                title={`Competitor${
                  competitors.length > 1 ? ` (${selectedCompIdx + 1}/${competitors.length})` : ''
                }`}
                page={activeCompetitor}
                isLocked={isLocked}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GAP MATRIX */}
      {activeTab === 'matrix' &&
        (isLocked ? (
          <LockedSectionShell
            title="Full Gap Matrix Locked"
            description={`View exact Your Page vs Competitor values, fix guidance, and confidence tags for all ${summary.totalChecks} checks.`}
            priceInr={priceInr}
            paying={paying}
            onUnlock={handleUnlockPayment}
          >
            <div className="space-y-3 p-6">
              {checks.slice(0, 6).map((row) => (
                <div key={row.id} className="flex justify-between rounded-xl border border-[#EAE6E1] p-4">
                  <span>{row.check}</span>
                  <span>{row.priority}</span>
                </div>
              ))}
            </div>
          </LockedSectionShell>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-[#18181B]">Full comparison matrix</h3>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl border border-[#EAE6E1] bg-white p-1">
                  {[
                    { id: 'all', label: `All (${checks.length})` },
                    { id: 'gaps', label: `Gaps (${summary.gapsCount})` },
                    { id: 'passed', label: `Passed (${summary.passedCount})` },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFilter(t.id)}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        filter === t.id ? 'bg-[#FFF3EB] text-[#18181B]' : 'text-[#52525B]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-xl border border-[#EAE6E1] bg-white p-1">
                  {[
                    { id: 'all', label: 'Any confidence' },
                    { id: 'verified', label: 'Verified' },
                    { id: 'likely', label: 'Likely' },
                    { id: 'experiment', label: 'Experiment' },
                  ].map((cf) => (
                    <button
                      key={cf.id}
                      type="button"
                      onClick={() => setConfidenceFilter(cf.id)}
                      className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                        confidenceFilter === cf.id ? 'bg-[#FFF3EB] text-[#18181B]' : 'text-[#52525B]'
                      }`}
                    >
                      {cf.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Check
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Your page
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Competitors
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Fix guidance
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Confidence
                    </th>
                    <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Priority
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE6E1]">
                  {filteredChecks.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAF9F6]/60">
                      <td className="px-5 py-4">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
                          {row.category}
                        </span>
                        <span className="text-sm font-semibold text-[#18181B]">{row.check}</span>
                      </td>
                      <td className="px-5 py-4 text-sm text-[#52525B]">{row.yourValue}</td>
                      <td className="px-5 py-4 text-sm text-[#18181B]">{row.competitorValue}</td>
                      <td className="px-5 py-4 text-sm text-[#52525B]">{row.fixGuidance}</td>
                      <td className="px-5 py-4">
                        <ConfidenceBadge confidence={row.confidence} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <PriorityBadge status={row.status} label={row.priority} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 md:hidden">
              {filteredChecks.map((row) => (
                <div key={row.id} className="rounded-2xl border border-[#EAE6E1] bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
                        {row.category}
                      </span>
                      <h4 className="text-sm font-bold text-[#18181B]">{row.check}</h4>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <PriorityBadge status={row.status} label={row.priority} />
                      <ConfidenceBadge confidence={row.confidence} />
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-xs">
                    <p>
                      <strong>Your page:</strong> {row.yourValue}
                    </p>
                    <p>
                      <strong>Competitors:</strong> {row.competitorValue}
                    </p>
                    <p>
                      <strong>Guidance:</strong> {row.fixGuidance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

      {/* TAB 3: SEARCH CONSOLE STRIKING-DISTANCE WINS */}
      {activeTab === 'gsc' &&
        (isLocked ? (
          <LockedSectionShell
            title="Search Console Striking-Distance Wins Locked"
            description="Unlock exact position 5–20 query wins, impressions, CTR, and which headings or titles are missing those queries."
            priceInr={priceInr}
            paying={paying}
            onUnlock={handleUnlockPayment}
          >
            <div className="space-y-3 p-6">
              <div className="h-12 rounded-xl bg-[#FAF9F6]" />
              <div className="h-12 rounded-xl bg-[#FAF9F6]" />
              <div className="h-12 rounded-xl bg-[#FAF9F6]" />
            </div>
          </LockedSectionShell>
        ) : (
          <div className="space-y-6">
            {!gsc ? (
              <div className="rounded-2xl border border-dashed border-[#EAE6E1] bg-white p-8 text-center">
                <FileSpreadsheet className="mx-auto h-9 w-9 text-[#EE8137]" />
                <h3 className="mt-3 text-lg font-bold text-[#18181B]">
                  No Search Console data attached to this audit
                </h3>
                <p className="mx-auto mt-1.5 max-w-lg text-sm text-[#52525B]">
                  Expand <strong className="text-[#18181B]">Add Google Search Console data</strong> in the runner above and paste or upload your <span className="font-mono">Queries.csv</span> export to surface high-impression queries sitting at positions 5–20.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { label: 'Queries imported', value: gsc.totalQueries },
                    { label: 'Total impressions', value: gsc.totalImpressions.toLocaleString() },
                    { label: 'Total clicks', value: gsc.totalClicks.toLocaleString() },
                    { label: 'Striking-distance (5–20)', value: gsc.strikingDistanceCount },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-[#EAE6E1] bg-white p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                        {stat.label}
                      </span>
                      <p className="mt-1.5 font-mono text-2xl font-bold text-[#18181B]">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-[#18181B]">
                        Easy wins: High-impression queries at positions 5–20
                      </h3>
                      <p className="mt-0.5 text-xs text-[#52525B]">
                        Cross-referenced live against your page&apos;s Title, H1, H2/H3 headings, and body text.
                      </p>
                    </div>
                    <ConfidenceBadge confidence="verified" />
                  </div>

                  {gsc.strikingDistance.length === 0 ? (
                    <p className="mt-4 text-sm text-[#52525B]">
                      No queries found between positions 5 and 20 in the uploaded data.
                    </p>
                  ) : (
                    <>
                      <div className="mt-4 hidden overflow-hidden rounded-xl border border-[#EAE6E1] md:block">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                                Query
                              </th>
                              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                                Impr.
                              </th>
                              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                                Clicks
                              </th>
                              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                                CTR
                              </th>
                              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                                Pos.
                              </th>
                              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                                On-page coverage
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAE6E1]">
                            {gsc.strikingDistance.map((q) => (
                              <tr key={q.query}>
                                <td className="px-4 py-3 font-mono text-xs font-semibold text-[#18181B]">
                                  {q.query}
                                </td>
                                <td className="px-4 py-3 text-right font-mono text-xs text-[#18181B]">
                                  {q.impressions.toLocaleString()}
                                </td>
                                <td className="px-4 py-3 text-right font-mono text-xs text-[#52525B]">
                                  {q.clicks}
                                </td>
                                <td className="px-4 py-3 text-right font-mono text-xs text-[#52525B]">
                                  {q.ctr}%
                                </td>
                                <td className="px-4 py-3 text-right font-mono text-xs font-bold text-[#D96B22]">
                                  {q.position}
                                </td>
                                <td className="px-4 py-3 text-xs">
                                  {q.missingFrom.length === 0 ? (
                                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-semibold text-[#047857]">
                                      Covered in Title, H1 &amp; H2s
                                    </span>
                                  ) : (
                                    <span className="rounded-full bg-[#FFFBEB] px-2.5 py-0.5 font-semibold text-[#B45309]">
                                      Missing from: {q.missingFrom.join(', ')}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-4 space-y-3 md:hidden">
                        {gsc.strikingDistance.map((q) => (
                          <div key={q.query} className="rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-bold text-[#18181B]">{q.query}</span>
                              <span className="font-mono font-bold text-[#D96B22]">Pos {q.position}</span>
                            </div>
                            <p className="mt-1.5 text-[#52525B]">
                              {q.impressions.toLocaleString()} impr · {q.clicks} clicks · {q.ctr}% CTR
                            </p>
                            <p className="mt-1.5 font-semibold text-[#B45309]">
                              {q.missingFrom.length
                                ? `Missing from: ${q.missingFrom.join(', ')}`
                                : 'Covered on page'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        ))}

      {/* TAB 4: STRUCTURE DIFF */}
      {activeTab === 'structure' &&
        (isLocked ? (
          <LockedSectionShell
            title="Side-by-Side Structure Diff Locked"
            description="Unlock full extracted H1–H3 heading outlines, opening lead paragraphs, link counts, and image alt counts for both sides."
            priceInr={priceInr}
            paying={paying}
            onUnlock={handleUnlockPayment}
          >
            <div className="grid grid-cols-2 gap-6 p-6">
              <div className="h-48 rounded-xl bg-[#FAF9F6]" />
              <div className="h-48 rounded-xl bg-[#FAF9F6]" />
            </div>
          </LockedSectionShell>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              { label: 'Your page', page: yourPage, highlight: true },
              {
                label: `Competitor${
                  competitors.length > 1 ? ` (${selectedCompIdx + 1}/${competitors.length})` : ''
                }`,
                page: activeCompetitor,
                highlight: false,
              },
            ].map(({ label, page, highlight }) => (
              <div
                key={page.finalUrl}
                className={`rounded-2xl border bg-white p-6 ${
                  highlight ? 'border-[#EE8137]' : 'border-[#EAE6E1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
                    {label}
                  </span>
                  <span className="font-mono text-xs text-[#52525B]">
                    {page.structure.internalLinks} int / {page.structure.externalLinks} ext links
                  </span>
                </div>
                <h3 className="mt-2 truncate font-mono text-sm font-bold text-[#18181B]">
                  {page.hostname}
                </h3>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-center text-xs">
                  <div>
                    <span className="block text-[#52525B]">Words</span>
                    <strong className="font-mono text-sm text-[#18181B]">
                      {page.structure.wordCount}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[#52525B]">Tables / Lists</span>
                    <strong className="font-mono text-sm text-[#18181B]">
                      {page.structure.tableCount} / {page.structure.listCount}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[#52525B]">Q Headings</span>
                    <strong className="font-mono text-sm text-[#18181B]">
                      {page.structure.questionHeadings}
                    </strong>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <p>
                    <strong className="text-[#52525B]">Title ({page.metadata.titleLength}c):</strong>{' '}
                    <span className="text-[#18181B]">{page.metadata.title || 'Missing'}</span>
                  </p>
                  <p>
                    <strong className="text-[#52525B]">
                      Description ({page.metadata.metaDescriptionLength}c):
                    </strong>{' '}
                    <span className="text-[#18181B]">
                      {page.metadata.metaDescription || 'Missing'}
                    </span>
                  </p>
                  <p>
                    <strong className="text-[#52525B]">Schemas:</strong>{' '}
                    <span className="font-mono text-[#18181B]">
                      {page.schema.types.length ? page.schema.types.join(', ') : 'None'}
                    </span>
                  </p>
                  <p>
                    <strong className="text-[#52525B]">Images missing alt:</strong>{' '}
                    <span className="font-mono text-[#18181B]">
                      {page.structure.imagesMissingAlt} / {page.structure.imagesTotal}
                    </span>
                  </p>
                  {page.structure.leadSample && (
                    <div className="rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3">
                      <strong className="block text-[#52525B]">Opening paragraph detected:</strong>
                      <span className="mt-1 block leading-relaxed text-[#18181B]">
                        “{page.structure.leadSample}”
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-[#EAE6E1] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Extracted H1–H3 outline ({page.structure.headings.length})
                  </p>
                  <div className="mt-2 max-h-64 space-y-1.5 overflow-y-auto pr-1 text-xs">
                    {page.structure.headings.length === 0 ? (
                      <p className="text-[#52525B]">No H1–H3 headings detected in raw HTML.</p>
                    ) : (
                      page.structure.headings.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 rounded-lg bg-[#FAF9F6] px-2.5 py-1.5"
                        >
                          <span className="shrink-0 rounded border border-[#EAE6E1] bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#D96B22]">
                            {h.tag}
                          </span>
                          <span className="text-[#18181B]">{h.text}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

      {/* TAB 5: INDEXING, BOTS & TECH */}
      {activeTab === 'bots' &&
        (isLocked ? (
          <LockedSectionShell
            title="Indexing, AI Bots & Broken Links Locked"
            description="Unlock side-by-side robots.txt bot rules, canonical mismatch details, JS rendering diagnostics, and broken link URLs."
            priceInr={priceInr}
            paying={paying}
            onUnlock={handleUnlockPayment}
          >
            <div className="grid grid-cols-2 gap-6 p-6">
              <div className="h-52 rounded-xl bg-[#FAF9F6]" />
              <div className="h-52 rounded-xl bg-[#FAF9F6]" />
            </div>
          </LockedSectionShell>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <RobotsColumn label="Your site" page={yourPage} highlight />
              <RobotsColumn
                label={`Competitor${
                  competitors.length > 1 ? ` (${selectedCompIdx + 1}/${competitors.length})` : ''
                }`}
                page={activeCompetitor}
              />
            </div>

            {/* Broken Links Health Card */}
            <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Link2Off className="h-4 w-4 text-[#EE8137]" />
                  <h3 className="text-base font-bold text-[#18181B]">
                    Live Link Health Check (Your Page)
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#52525B]">
                  {checkedLinksCount} unique links probed
                  {restrictedLinks.length > 0
                    ? ` · ${restrictedLinks.length} bot-restricted (403/429)`
                    : ''}
                </span>
              </div>

              {checkedLinksCount === 0 ? (
                <p className="mt-3 text-sm text-[#52525B]">
                  No HTTP/HTTPS links were found in the raw HTML to probe.
                </p>
              ) : brokenLinks.length === 0 ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-4 py-2.5 text-xs font-semibold text-[#047857]">
                  <CheckCircle2 className="h-4 w-4" />
                  All {checkedLinksCount} checked links responded cleanly (0 broken 404/5xx links found).
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  {brokenLinks.map((bl) => (
                    <div
                      key={bl.url}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B45309]/25 bg-[#FFFBEB] px-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="break-all font-mono font-bold text-[#18181B]">{bl.url}</span>
                        <span className="ml-2 text-[#52525B]">({bl.type})</span>
                      </div>
                      <span className="font-mono font-semibold text-[#B45309]">{bl.error}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

      {/* TAB 6: DEPLOYABLE ASSETS */}
      {activeTab === 'assets' &&
        (isLocked ? (
          <LockedSectionShell
            title="Deployable Technical Assets Locked"
            description="Unlock your ready-to-paste optimised robots.txt, tailored JSON-LD schema snippet, and full Markdown audit export."
            priceInr={priceInr}
            paying={paying}
            onUnlock={handleUnlockPayment}
          >
            <div className="grid grid-cols-2 gap-6 p-6">
              <div className="h-44 rounded-xl bg-[#FAF9F6]" />
              <div className="h-44 rounded-xl bg-[#FAF9F6]" />
            </div>
          </LockedSectionShell>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#18181B]">
                  Recommended <span className="font-mono text-sm">robots.txt</span>
                </h3>
                <CopyButton text={assets.recommendedRobotsTxt} label="Copy robots.txt" />
              </div>
              <pre className="mt-4 max-h-80 overflow-auto rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-4 font-mono text-xs leading-relaxed text-[#18181B]">
                {assets.recommendedRobotsTxt}
              </pre>
            </div>

            <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#18181B]">Suggested JSON-LD Schema</h3>
                <CopyButton text={assets.suggestedJsonLd} label="Copy JSON-LD" />
              </div>
              <pre className="mt-4 max-h-80 overflow-auto rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-4 font-mono text-xs leading-relaxed text-[#18181B]">
                {assets.suggestedJsonLd}
              </pre>
            </div>
          </div>
        ))}
    </div>
  );
}
