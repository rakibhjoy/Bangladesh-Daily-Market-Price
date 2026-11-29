import React from 'react';
import { BangladeshMap } from '../components/map/BangladeshMap';
import { divisions } from '../data/locations';
import { useApp } from '../context/AppContext';
import { toBanglaDigits } from '../data/i18n';

export const MapPage: React.FC = () => {
  const { lang, t } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('interactiveMap')}</h1>
        <p className="text-sm text-slate-600 mt-1">
          {lang === 'bn'
            ? 'বিভাগীয় ও জেলা পর্যায়ের বাজার তদারকি কাভারেজ এবং কাছাকাছি বাজারের তথ্য দেখুন'
            : 'Explore division-wide monitoring coverage, district markets, and live sample commodity prices'}
        </p>
      </div>

      <BangladeshMap heightClass="h-[520px]" />

      {/* Division Monitoring Coverage Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {divisions.map((div) => (
          <div key={div.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="font-bold text-slate-900">{lang === 'bn' ? div.nameBn : div.nameEn}</div>
            <div className="text-xs text-slate-500 mt-0.5">
              {lang === 'bn'
                ? `পর্যবেক্ষিত বাজার: ${toBanglaDigits(div.monitoredMarkets)}`
                : `Monitored Markets: ${div.monitoredMarkets}`}
            </div>
            <div className="mt-2.5 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-gov-700 h-2 rounded-full" style={{ width: `${div.coveragePercent}%` }} />
            </div>
            <div className="text-[11px] font-semibold text-gov-700 mt-1">
              {lang === 'bn'
                ? `কাভারেজ: ${toBanglaDigits(div.coveragePercent)}%`
                : `Coverage: ${div.coveragePercent}%`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

