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
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('essentialPriceTable')}</h1>
        <p className="text-sm text-slate-600 mt-1">
          {lang === 'bn'
            ? 'বিভাগ, জেলা, উপজেলা, বাজার, শ্রেণি ও ধরন অনুযায়ী খুচরা ও পাইকারি বাজারদর খুঁজুন এবং যাচাই করুন।'
            : 'Search, filter, and sort daily retail and wholesale commodity prices across monitored markets.'}
        </p>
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

