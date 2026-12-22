import { Clock, Lock, Trash2, Unlock } from 'lucide-react';

export function HistorySidebar({ audits, activeAuditId, onSelectAudit, onDeleteAudit }) {
  return (
    <aside className="rounded-2xl border border-[#EAE6E1] bg-white p-4">
      <div className="flex items-center justify-between border-b border-[#EAE6E1] pb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#EE8137]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#18181B]">
            Recent Audits
          </h2>
        </div>
        <span className="rounded-full bg-[#FFF3EB] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#18181B]">
          {audits.length}
        </span>
      </div>

      {audits.length === 0 ? (
        <p className="py-6 text-center text-xs text-[#52525B]">
          No saved audits yet. Run your first comparison above.
        </p>
      ) : (
        <div className="mt-3 space-y-2">
          {audits.map((item) => {
            const active = item.id === activeAuditId;
            return (
              <div
                key={item.id}
                className={`group flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                  active
                    ? 'border-[#EE8137] bg-[#FFF3EB]/60'
                    : 'border-[#EAE6E1] bg-[#FAF9F6] hover:border-[#EE8137]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectAudit(item.id)}
                  className="min-w-0 flex-1 cursor-pointer text-left"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <p className="truncate font-mono text-xs font-semibold text-[#18181B]">
                      {item.yourHost}
                    </p>
                    {item.locked ? (
                      <Lock className="h-3 w-3 shrink-0 text-[#B45309]" title="Locked (₹19)" />
                    ) : (
                      <Unlock className="h-3 w-3 shrink-0 text-[#047857]" title="Unlocked" />
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-[#52525B]">
                    vs {item.competitorHosts.join(', ')}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-[#18181B]">
                      {item.parityScore}/100
                    </span>
                    <span className="text-[#B45309]">{item.gapCount} gaps</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteAudit(item.id)}
                  aria-label="Delete audit"
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#52525B] opacity-70 transition-opacity hover:bg-white hover:text-[#B45309] group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}
