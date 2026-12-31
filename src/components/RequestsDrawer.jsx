import { useState, useEffect } from 'react';
import {
  X,
  PhoneCall,
  MessageCircle,
  Trash2,
  Download,
  ClipboardList,
  Clock,
  Check,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatRequestTimestamp,
  generateCsvContent,
} from '../data/institute';

export default function RequestsDrawer({ open, onClose, requests, onDelete, onClearAll }) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmClear(false);
      return;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleExportCsv = () => {
    if (requests.length === 0) return;
    const csv = generateCsvContent(requests);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `grice-callback-requests-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#091B30]/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#DCE5F0] bg-[#0F2A4A] px-5 py-4 text-white">
          <div>
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-[#D4A017]" />
              <h2 id="drawer-title" className="text-lg font-extrabold tracking-tight">
                Recent Callback Requests
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              {requests.length} saved locally in this browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close callback requests drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Actions Bar */}
        {requests.length > 0 && (
          <div className="flex items-center justify-between gap-2 border-b border-[#DCE5F0] bg-[#F4F7FB] px-5 py-3">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DCE5F0] bg-white px-3 py-1.5 text-xs font-bold text-[#0F2A4A] transition-colors hover:border-[#0F2A4A]/40"
            >
              {downloaded ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Exported!</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5 text-[#D4A017]" />
                  <span>Export CSV</span>
                </>
              )}
            </button>

            {confirmClear ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="cursor-pointer rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="cursor-pointer rounded-lg px-2 py-1.5 text-xs font-semibold text-[#4A607A] hover:text-[#0F2A4A]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}

        {/* List */}
        <div className="flex-1 overflow-y-auto p-5">
          {requests.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F7FB] text-[#0F2A4A]/40">
                <ClipboardList className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#0F2A4A]">No requests yet</h3>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#5B7088]">
                Submissions from the Hero Quick Card or Student Callback Form will appear here for
                easy local follow-up.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {requests.map((req) => (
                <li
                  key={req.id}
                  className="rounded-xl border border-[#DCE5F0] bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-[#0F2A4A]">{req.name}</h3>
                      <p className="mt-0.5 text-xs font-bold text-[#173A63]">+91 {req.phone}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDelete(req.id)}
                      className="cursor-pointer rounded-lg p-1.5 text-[#7B8FA6] transition-colors hover:bg-red-50 hover:text-red-600"
                      aria-label={`Delete callback request from ${req.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#0F2A4A]/8 px-2.5 py-0.5 text-[11px] font-bold text-[#0F2A4A]">
                      {req.course}
                    </span>
                    {req.medium && (
                      <span className="rounded-full bg-[#FDF6E2] px-2.5 py-0.5 text-[11px] font-bold text-[#9A6F05]">
                        {req.medium} Medium
                      </span>
                    )}
                    {req.preferredTime && (
                      <span className="rounded-full bg-[#F4F7FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#4A607A]">
                        {req.preferredTime}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DCE5F0] pt-3">
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#5B7088]">
                      <Clock className="h-3 w-3" />
                      {formatRequestTimestamp(req.createdAt)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:+91${req.phone}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F2A4A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#173A63]"
                      >
                        <PhoneCall className="h-3 w-3 text-[#D4A017]" />
                        <span>Call</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(req)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1DA851]"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>WA</span>
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#DCE5F0] bg-[#F4F7FB] px-5 py-3 text-[11px] text-[#5B7088]">
          Note: Saved locally via browser <code>localStorage</code>. Clearing browser data removes
          entries.
        </div>
      </aside>
    </div>
  );
}
