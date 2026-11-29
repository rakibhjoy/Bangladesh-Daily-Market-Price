import React from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { VerificationStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { toBanglaDigits } from '../../data/i18n';

export const VerificationBadge: React.FC<{ status: VerificationStatus }> = ({ status }) => {
  const { t } = useApp();

  const styles: Record<VerificationStatus, { bg: string; icon: React.ReactNode; label: string }> = {
    verified: {
      bg: 'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-600/20',
      icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
      label: t('verified'),
    },
    pending: {
      bg: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20',
      icon: <Clock className="w-3.5 h-3.5 text-amber-600" />,
      label: t('pending'),
    },
    submitted: {
      bg: 'bg-sky-50 text-sky-800 ring-1 ring-inset ring-sky-600/20',
      icon: <AlertCircle className="w-3.5 h-3.5 text-sky-600" />,
      label: t('submitted'),
    },
    rejected: {
      bg: 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-600/20',
      icon: <XCircle className="w-3.5 h-3.5 text-red-600" />,
      label: t('rejected'),
    },
    outdated: {
      bg: 'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20',
      icon: <Clock className="w-3.5 h-3.5 text-slate-500" />,
      label: t('outdated'),
    },
  };

  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.bg}`}>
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
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-300">
        <Minus className="w-3.5 h-3.5" />
        <span>{lang === 'bn' ? 'তথ্য পুরানো' : 'Outdated'}</span>
      </span>
    );
  }

  const diff = current - previous;
  const pct = previous > 0 ? ((diff / previous) * 100).toFixed(1) : '0.0';
  const fmt = (v: number | string) => (lang === 'bn' ? toBanglaDigits(v) : String(v));

  if (diff < 0) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-sm tabular-nums whitespace-nowrap">
        <TrendingDown className="w-3.5 h-3.5 shrink-0" />
        <span>
          -৳{fmt(Math.abs(diff))} ({fmt(Math.abs(Number(pct)))}%)
        </span>
      </span>
    );
  }

  if (diff > 0) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-600 text-white shadow-sm tabular-nums whitespace-nowrap">
        <TrendingUp className="w-3.5 h-3.5 shrink-0" />
        <span>
          +৳{fmt(diff)} (+{fmt(pct)}%)
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200 tabular-nums whitespace-nowrap">
      <Minus className="w-3.5 h-3.5 shrink-0" />
      <span>{lang === 'bn' ? 'অপরিবর্তিত' : 'Stable'}</span>
    </span>
  );
};
