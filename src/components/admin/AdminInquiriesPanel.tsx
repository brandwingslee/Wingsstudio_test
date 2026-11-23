import { useState } from 'react';
import { Download, Trash2, Mail, Phone, Building2 } from 'lucide-react';
import type { Inquiry, InquiryStatus } from '../../types/cms';

interface AdminInquiriesPanelProps {
  inquiries: Inquiry[];
  onUpdateInquiry: (id: string, patch: Partial<Inquiry>) => void;
  onDeleteInquiry: (id: string) => void;
}

const STATUS_LABELS: Record<InquiryStatus, { label: string; color: string }> = {
  new: { label: '신규 접수', color: '#E60012' },
  in_progress: { label: '상담 진행중', color: '#D97706' },
  completed: { label: '상담 완료', color: '#16A34A' },
};

export function AdminInquiriesPanel({
  inquiries,
  onUpdateInquiry,
  onDeleteInquiry,
}: AdminInquiriesPanelProps) {
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');

  const filtered =
    filter === 'all' ? inquiries : inquiries.filter((i) => i.status === filter);

  const exportCsv = () => {
    const header = ['접수일시', '상태', '성함', '회사명', '이메일', '연락처', '의뢰분야', '예산', '내용', '관리자메모'];
    const rows = inquiries.map((i) => [
      i.createdAt,
      STATUS_LABELS[i.status].label,
      i.name,
      i.company,
      i.email,
      i.phone,
      i.serviceType,
      i.budget,
      i.message.replace(/\n/g, ' '),
      i.adminNote.replace(/\n/g, ' '),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brandwings-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold">프로젝트 문의함</h2>
          <p className="text-xs text-zinc-500 mt-1">
            공개 웹사이트 상담 폼을 통해 접수된 실시간 고객 문의를 확인하고 진행 상태를 관리합니다.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={inquiries.length === 0}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 disabled:opacity-40 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          CSV 내보내기
        </button>
      </div>

      <div className="inline-flex flex-wrap items-center gap-1 p-1 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-100 dark:bg-zinc-900">
        {(
          [
            { id: 'all', label: `전체 (${inquiries.length})` },
            { id: 'new', label: `신규 (${inquiries.filter((i) => i.status === 'new').length})` },
            {
              id: 'in_progress',
              label: `상담중 (${inquiries.filter((i) => i.status === 'in_progress').length})`,
            },
            {
              id: 'completed',
              label: `완료 (${inquiries.filter((i) => i.status === 'completed').length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              filter === tab.id
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 text-center border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 text-sm text-zinc-500">
          해당 상태의 문의 내역이 없습니다.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="font-bold"
                      style={{ color: STATUS_LABELS[inq.status].color }}
                    >
                      {STATUS_LABELS[inq.status].label}
                    </span>
                    <span className="text-zinc-400">·</span>
                    <span className="tabular-nums text-zinc-500">{inq.createdAt}</span>
                    <span className="text-zinc-400">·</span>
                    <span className="font-semibold">{inq.serviceType}</span>
                    <span className="text-zinc-400">·</span>
                    <span className="tabular-nums text-zinc-600 dark:text-zinc-400">
                      예산 {inq.budget}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold">
                    {inq.name} <span className="text-sm font-normal text-zinc-500">({inq.company})</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      onUpdateInquiry(inq.id, { status: e.target.value as InquiryStatus })
                    }
                    className="px-2.5 py-1.5 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                  >
                    <option value="new">신규 접수</option>
                    <option value="in_progress">상담 진행중</option>
                    <option value="completed">상담 완료</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => onDeleteInquiry(inq.id)}
                    aria-label="문의 삭제"
                    className="p-1.5 border border-zinc-200 dark:border-zinc-800 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed">{inq.message}</p>

              <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  {inq.company}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  {inq.email}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Phone className="w-3.5 h-3.5" />
                  {inq.phone}
                </span>
              </div>

              <div className="pt-2">
                <input
                  type="text"
                  value={inq.adminNote}
                  onChange={(e) => onUpdateInquiry(inq.id, { adminNote: e.target.value })}
                  placeholder="내부 상담 메모를 입력하세요 (예: 견적서 발송 완료)..."
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
