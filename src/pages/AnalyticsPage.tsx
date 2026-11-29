import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../data/i18n';
import { PriceChangeBadge } from '../components/ui/Badges';

type Timeframe = 'daily' | 'weekly' | 'monthly' | 'yearly';

export const AnalyticsPage: React.FC = () => {
  const { lang, t } = useApp();
  const [timeframe, setTimeframe] = useState<Timeframe>('daily');

  const topIncreases = useMemo(
    () =>
      [...products]
        .filter((p) => p.avgPrice > p.prevPrice)
        .sort((a, b) => (b.avgPrice - b.prevPrice) / b.prevPrice - (a.avgPrice - a.prevPrice) / a.prevPrice)
        .slice(0, 5),
    []
  );

  const topDecreases = useMemo(
    () =>
      [...products]
        .filter((p) => p.avgPrice < p.prevPrice)
        .sort((a, b) => (a.avgPrice - a.prevPrice) / a.prevPrice - (b.avgPrice - b.prevPrice) / b.prevPrice)
        .slice(0, 5),
    []
  );

  const stableProducts = useMemo(
    () => products.filter((p) => p.avgPrice === p.prevPrice).slice(0, 5),
    []
  );

  const volatilityData = useMemo(() => {
    return products.slice(0, 10).map((p) => ({
      name: lang === 'bn' ? p.nameBn.split(' ')[0] : p.nameEn.split(' ')[0],
      spread: p.maxPrice - p.minPrice,
      avg: p.avgPrice,
    }));
  }, [lang]);

  const timeframeSeries = useMemo(() => {
    if (timeframe === 'daily') {
      return [
        { period: '08:00', basketCost: 2490, index: 100.4 },
        { period: '10:00', basketCost: 2475, index: 100.0 },
        { period: '12:00', basketCost: 2480, index: 100.1 },
        { period: '15:00', basketCost: 2465, index: 99.6 },
        { period: '18:00', basketCost: 2470, index: 99.8 },
      ];
    }
    if (timeframe === 'weekly') {
      return [
        { period: 'Nov 23', basketCost: 2540, index: 102.5 },
        { period: 'Nov 24', basketCost: 2525, index: 101.9 },
        { period: 'Nov 25', basketCost: 2510, index: 101.3 },
        { period: 'Nov 26', basketCost: 2495, index: 100.7 },
        { period: 'Nov 27', basketCost: 2485, index: 100.3 },
        { period: 'Nov 28', basketCost: 2480, index: 100.1 },
        { period: 'Nov 29', basketCost: 2470, index: 99.8 },
      ];
    }
    if (timeframe === 'monthly') {
      return [
        { period: 'Week 1', basketCost: 2590, index: 104.5 },
        { period: 'Week 2', basketCost: 2555, index: 103.1 },
        { period: 'Week 3', basketCost: 2515, index: 101.5 },
        { period: 'Week 4', basketCost: 2470, index: 99.8 },
      ];
    }
    return [
      { period: 'Q1', basketCost: 2310, index: 93.2 },
      { period: 'Q2', basketCost: 2420, index: 97.6 },
      { period: 'Q3', basketCost: 2580, index: 104.1 },
      { period: 'Q4', basketCost: 2470, index: 99.8 },
    ];
  }, [timeframe]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-6 h-6 text-gov-700" />
            {t('priceMovementAnalytics')}
          </h1>
          <p className="text-sm text-slate-600">
            {lang === 'bn'
              ? 'দৈনিক, সাপ্তাহিক, মাসিক ও বার্ষিক মূল্য পরিবর্তন, অস্থিরতা এবং পণ্যের ঝুড়ি বিশ্লেষণ'
              : 'Daily, weekly, monthly, and yearly commodity basket trends, volatility, and price movers'}
          </p>
        </div>

        <div className="inline-flex rounded-lg bg-white border border-slate-200 p-1 shadow-sm">
          {(['daily', 'weekly', 'monthly', 'yearly'] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition ${
                timeframe === tf ? 'bg-gov-700 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Commodity Basket Tracker Chart + Volatility */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-1">
            {lang === 'bn' ? 'নিত্যপণ্যের ঝুড়ি সূচক (৳)' : 'Essential Commodity Basket Tracker (BDT)'}
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            {lang === 'bn' ? 'নির্বাচিত সময়কাল অনুযায়ী গড় ব্যয়' : `Basket cost movement (${timeframe})`}
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeframeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="period" tick={{ fontSize: 12 }} />
                <YAxis domain={['auto', 'auto']} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="basketCost"
                  name={lang === 'bn' ? 'ঝুড়ির খরচ (৳)' : 'Basket Cost (৳)'}
                  stroke="#006a4e"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-1">
            {lang === 'bn' ? 'মূল্য অস্থিরতা (সর্বোচ্চ - সর্বনিম্ন ব্যবধান)' : 'Price Volatility (Max - Min Spread ৳)'}
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            {lang === 'bn' ? 'বাজারভেদে দামের পার্থক্য' : 'Intra-day retail price spread across markets'}
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volatilityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="spread" name={lang === 'bn' ? 'দামের ব্যবধান (৳)' : 'Spread (৳)'} fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Movers: Increases, Decreases, Stable */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-red-200 p-5 shadow-sm">
          <h3 className="font-bold text-red-700 flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5" />
            {lang === 'bn' ? 'সবচেয়ে বেশি দাম বেড়েছে' : 'Largest Price Increases'}
          </h3>
          <div className="space-y-3">
            {topIncreases.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span>{p.emoji}</span>
                  <span className="font-medium text-slate-800">{lang === 'bn' ? p.nameBn : p.nameEn}</span>
                </div>
                <PriceChangeBadge current={p.avgPrice} previous={p.prevPrice} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-emerald-200 p-5 shadow-sm">
          <h3 className="font-bold text-emerald-700 flex items-center gap-2 mb-3">
            <TrendingDown className="w-5 h-5" />
            {lang === 'bn' ? 'সবচেয়ে বেশি দাম কমেছে' : 'Largest Price Decreases'}
          </h3>
          <div className="space-y-3">
            {topDecreases.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span>{p.emoji}</span>
                  <span className="font-medium text-slate-800">{lang === 'bn' ? p.nameBn : p.nameEn}</span>
                </div>
                <PriceChangeBadge current={p.avgPrice} previous={p.prevPrice} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-amber-200 p-5 shadow-sm">
          <h3 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
            <Minus className="w-5 h-5" />
            {lang === 'bn' ? 'স্থিতিশীল মূল্যের পণ্য' : 'Stable Price Commodities'}
          </h3>
          <div className="space-y-3">
            {stableProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span>{p.emoji}</span>
                  <span className="font-medium text-slate-800">{lang === 'bn' ? p.nameBn : p.nameEn}</span>
                </div>
                <span className="font-semibold text-slate-700">{formatCurrency(p.avgPrice, lang)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

