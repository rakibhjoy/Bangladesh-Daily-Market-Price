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
    <div>
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gov-700">
              <span className="w-5 h-[2px] bg-gov-700 inline-block" />
              <span>{lang === 'bn' ? 'দৈনিক বাজার তালিকা' : 'DAILY PRICE DIRECTORY'}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-950 tracking-tight mt-1">
              {t('essentialPriceTable')}
            </h1>
            <p className="text-sm text-ink-500 mt-1">
              {lang === 'bn'
                ? 'বিভাগ, জেলা, উপজেলা, বাজার, শ্রেণি ও ধরন অনুযায়ী খুচরা ও পাইকারি বাজারদর খুঁজুন এবং যাচাই করুন।'
                : 'Search, filter, and sort daily retail and wholesale commodity prices across monitored markets.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" />
              {lang === 'bn' ? 'দাম কমেছে' : 'Decreased'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-red-600" />
              {lang === 'bn' ? 'দাম বেড়েছে' : 'Increased'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <MarketPriceTable
          initialCategory={initialCategory}
          initialSearch={initialSearch}
          initialLocation={{
            divisionId: initialDivision,
            districtId: '',
            upazilaId: '',
            marketId: initialMarket,
          }}
          showCategoryRail
          pageSize={12}
        />
      </div>
    </div>
  );
};
