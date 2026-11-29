import React from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { VerificationStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { toBanglaDigits } from '../../data/i18n';

export const VerificationBadge: React.FC<{ status: VerificationStatus }> = ({ status }) => {
  const { t } = useApp();

  const styles: Record<VerificationStatus, { bg: string; icon: React.ReactNode; label: string }> = {
    verified: {
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />,
      label: t('verified'),
    },
    pending: {
      bg: 'bg-amber-50 text-amber-900 border-amber-300',
      icon: <Clock className="w-3.5 h-3.5 text-amber-700" />,
      label: t('pending'),
    },
    submitted: {
      bg: 'bg-sky-50 text-sky-900 border-sky-300',
      icon: <AlertCircle className="w-3.5 h-3.5 text-sky-700" />,
      label: t('submitted'),
    },
    rejected: {
      bg: 'bg-red-50 text-red-900 border-red-300',
      icon: <XCircle className="w-3.5 h-3.5 text-red-700" />,
      label: t('rejected'),
    },
    outdated: {
      bg: 'bg-slate-100 text-slate-700 border-slate-300',
      icon: <Clock className="w-3.5 h-3.5 text-slate-600" />,
      label: t('outdated'),
    },
  };

  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.bg}`}>
      {s.icon}
      <span>{s.label}</span>
    </span>
  );
};

export const PriceChangeBadge: React.FC<{ current: number; previous: number; status?: VerificationStatus }> = ({
  current,
  previous,
  status,
}) => {
  const { lang } = useApp();
  if (status === 'outdated') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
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
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white shadow-sm">
        <TrendingDown className="w-3.5 h-3.5" />
        <span>
          -৳{fmt(Math.abs(diff))} ({fmt(Math.abs(Number(pct)))}%)
        </span>
      </span>
    );
  }

  if (diff > 0) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-red-600 text-white shadow-sm">
        <TrendingUp className="w-3.5 h-3.5" />
        <span>
          +৳{fmt(diff)} (+{fmt(pct)}%)
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-300">
      <Minus className="w-3.5 h-3.5" />
      <span>{lang === 'bn' ? 'অপরিবর্তিত (০%)' : 'Stable (0%)'}</span>
    </span>
  );
};
