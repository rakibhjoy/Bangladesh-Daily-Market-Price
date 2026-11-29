import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MarketPriceTable } from '../components/market/MarketPriceTable';
import { useApp } from '../context/AppContext';

export const MarketPricesPage: React.FC = () => {
  const { lang, t } = useApp();
  const [searchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') ?? '';
  const initialSearch = searchParams.get('q') ?? '';
  const initialDivision = searchParams.get('division') ?? '';
  const initialMarket = searchParams.get('market') ?? '';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10 space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gov-700">
            {lang === 'bn' ? 'দৈনিক বাজার তালিকা' : 'Daily Price Directory'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-0.5">
            {t('essentialPriceTable')}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {lang === 'bn'
              ? 'বিভাগ, জেলা, উপজেলা, বাজার, শ্রেণি ও ধরন অনুযায়ী খুচরা ও পাইকারি বাজারদর খুঁজুন এবং যাচাই করুন।'
              : 'Search, filter, and sort daily retail and wholesale commodity prices across monitored markets.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            {lang === 'bn' ? 'দাম কমেছে' : 'Decreased'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-red-800 border border-red-200/70 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-red-600" />
            {lang === 'bn' ? 'দাম বেড়েছে' : 'Increased'}
          </span>
        </div>
      </div>

      <MarketPriceTable
        initialCategory={initialCategory}
        initialSearch={initialSearch}
        initialLocation={{
          divisionId: initialDivision,
          districtId: '',
          upazilaId: '',
          marketId: initialMarket,
        }}
        pageSize={12}
      />
    </div>
  );
};
