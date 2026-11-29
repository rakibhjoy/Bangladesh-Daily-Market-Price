import React from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle, Minus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { VerificationStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { toBanglaDigits } from '../../data/i18n';

export const VerificationBadge: React.FC<{ status: VerificationStatus }> = ({ status }) => {
  const { t } = useApp();

  const styles: Record<VerificationStatus, { cls: string; icon: React.ReactNode; label: string }> = {
    verified: {
      cls: 'text-gov-700 bg-gov-50 border-gov-200',
      icon: <CheckCircle2 className="w-3.5 h-3.5 text-gov-700" />,
      label: t('verified'),
    },
    pending: {
      cls: 'text-amber-800 bg-amber-50 border-amber-200',
      icon: <Clock className="w-3.5 h-3.5 text-amber-700" />,
      label: t('pending'),
    },
    submitted: {
      cls: 'text-sky-800 bg-sky-50 border-sky-200',
      icon: <AlertCircle className="w-3.5 h-3.5 text-sky-700" />,
      label: t('submitted'),
    },
    rejected: {
      cls: 'text-red-800 bg-red-50 border-red-200',
      icon: <XCircle className="w-3.5 h-3.5 text-red-700" />,
      label: t('rejected'),
    },
    outdated: {
      cls: 'text-ink-500 bg-slate-100 border-slate-200',
      icon: <Clock className="w-3.5 h-3.5 text-ink-400" />,
      label: t('outdated'),
    },
  };

  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${s.cls}`}>
      {s.icon}
      <span>{s.label}</span>
    </span>
  );
};

export const PriceChangeBadge: React.FC<{
  current: number;
  previous: number;
  status?: VerificationStatus;
}> = ({ current, previous, status }) => {
  const { lang } = useApp();
  if (status === 'outdated') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-ink-500 border border-slate-200">
        <Minus className="w-3 h-3" />
        <span>{lang === 'bn' ? 'পুরানো' : 'Outdated'}</span>
      </span>
    );
  }

  const diff = current - previous;
  const pct = previous > 0 ? ((diff / previous) * 100).toFixed(1) : '0.0';
  const fmt = (v: number | string) => (lang === 'bn' ? toBanglaDigits(v) : String(v));

  if (diff < 0) {
    return (
      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-600 text-white tabular-nums whitespace-nowrap">
        <ArrowDownRight className="w-3.5 h-3.5 shrink-0" />
        <span>
          -৳{fmt(Math.abs(diff))} ({fmt(Math.abs(Number(pct)))}%)
        </span>
      </span>
    );
  }

  if (diff > 0) {
    return (
      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-xs font-bold bg-red-600 text-white tabular-nums whitespace-nowrap">
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        <span>
          +৳{fmt(diff)} (+{fmt(pct)}%)
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-ink-700 border border-slate-200 tabular-nums whitespace-nowrap">
      <Minus className="w-3 h-3 shrink-0" />
      <span>{lang === 'bn' ? 'স্থিতিশীল' : '0.0%'}</span>
    </span>
  );
};
