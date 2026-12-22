import { useEffect, useState } from 'react';
import { LiveAuditRunner } from '../components/app/LiveAuditRunner';
import { HistorySidebar } from '../components/app/HistorySidebar';
import { ReportWorkspace } from '../components/app/ReportWorkspace';
import { usePageMeta } from '../lib/usePageMeta';
import { useRouter } from '../lib/router';
import {
  deleteStoredAudit,
  loadStoredAudits,
  saveStoredAudit,
  toAuditSummaryList,
} from '../lib/auditStore';

export function AppPage({ initialAudit }) {
  usePageMeta({
    title: 'RankStack App — Live SEO & GEO Gap Engine',
    description:
      'Run live side-by-side SEO and GEO page comparisons against competitors, inspect AI crawler access, and export fixes.',
    path: '/app',
  });

  const { search } = useRouter();
  const [storedAudits, setStoredAudits] = useState(() => loadStoredAudits());
  const [activeAudit, setActiveAudit] = useState(() => {
    if (initialAudit) return initialAudit;
    const list = loadStoredAudits();
    return list[0] || null;
  });

  useEffect(() => {
    if (initialAudit) {
      const updated = saveStoredAudit(initialAudit);
      setStoredAudits(updated);
      setActiveAudit(initialAudit);
    }
  }, [initialAudit]);

  const params = new URLSearchParams(search);
  const initialYourUrl = params.get('yours') || '';
  const initialCompetitorUrl = params.get('competitor') || '';

  const handleAuditCreated = (audit) => {
    const next = saveStoredAudit(audit);
    setStoredAudits(next);
    setActiveAudit(audit);
  };

  const handleSelectAudit = (id) => {
    const found = storedAudits.find((item) => item.id === id);
    if (found) setActiveAudit(found);
  };

  const handleDeleteAudit = (id) => {
    const next = deleteStoredAudit(id);
    setStoredAudits(next);
    if (activeAudit?.id === id) {
      setActiveAudit(next[0] || null);
    }
  };

  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
            RankStack Engine Workspace
          </p>
          <p className="mt-0.5 text-sm text-[#52525B]">
            Compare your live page against competitors across SEO and AI search signals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <HistorySidebar
              audits={toAuditSummaryList(storedAudits)}
              activeAuditId={activeAudit?.id}
              onSelectAudit={handleSelectAudit}
              onDeleteAudit={handleDeleteAudit}
            />
          </div>

          <div className="space-y-6 lg:col-span-9">
            <LiveAuditRunner
              initialYourUrl={initialYourUrl}
              initialCompetitorUrl={initialCompetitorUrl}
              onAuditCreated={handleAuditCreated}
            />

            {activeAudit ? (
              <ReportWorkspace
                audit={activeAudit}
                onAuditUnlocked={handleAuditCreated}
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-[#EAE6E1] bg-white p-10 text-center">
                <img
                  src="/brand-icon.png"
                  alt=""
                  className="mx-auto h-10 w-10 object-contain opacity-80"
                />
                <h2 className="mt-4 text-lg font-bold text-[#18181B]">
                  Ready to inspect your first page
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-[#52525B]">
                  Enter your URL and up to 3 competitors above (or click{' '}
                  <strong className="text-[#18181B]">Load sample URLs</strong>) to generate a live
                  side-by-side SEO &amp; GEO gap report.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

