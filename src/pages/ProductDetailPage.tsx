import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Scale, ShieldCheck, Clock, Database } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { markets } from '../data/locations';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../data/i18n';
import { PriceChangeBadge, VerificationBadge } from '../components/ui/Badges';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t, marketRecords, favoriteProductIds, toggleFavoriteProduct } = useApp();

  const product = products.find((p) => p.id === id) ?? products[0];
  const category = categories.find((c) => c.id === product.categoryId);
  const isFav = favoriteProductIds.includes(product.id);

  const productMarkets = marketRecords.filter((r) => r.productId === product.id);
  const marketMap = new Map(markets.map((m) => [m.id, m]));

  const diff = product.avgPrice - product.prevPrice;
  const priceColor = diff > 0 ? 'text-red-700' : diff < 0 ? 'text-emerald-700' : 'text-gov-800';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10 space-y-6">
      <Link
        to="/prices"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-gov-700 hover:text-gov-800 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        {lang === 'bn' ? 'বাজারদর তালিকায় ফিরে যান' : 'Back to Market Prices'}
      </Link>

      {/* Product Summary Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="flex items-start gap-4 sm:gap-5 lg:col-span-2">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gov-50 border border-gov-100 flex items-center justify-center text-4xl sm:text-5xl shrink-0">
            {product.emoji}
          </div>
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                {category?.icon} {lang === 'bn' ? category?.nameBn : category?.nameEn}
              </span>
              <VerificationBadge status={product.verificationStatus} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'bn' ? product.nameBn : product.nameEn}
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              {lang === 'bn' ? product.nameEn : product.nameBn} •{' '}
              {lang === 'bn' ? product.varietyBn : product.varietyEn} (
              {lang === 'bn' ? product.qualityBn : product.qualityEn})
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-gov-700" />
                {t('source')}: <strong className="text-slate-800">{lang === 'bn' ? product.sourceBn : product.sourceEn}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gov-700" />
                {product.collectedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gov-700" />
                {t('unit')}: <strong className="text-slate-800">{lang === 'bn' ? product.unitBn : product.unitEn}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Price Snapshot */}
        <div className="bg-slate-50/90 rounded-2xl p-5 border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-500">{t('avgPrice')}</span>
            <PriceChangeBadge
              current={product.avgPrice}
              previous={product.prevPrice}
              status={product.verificationStatus}
            />
          </div>
          <div className={`text-3xl font-extrabold tabular-nums ${priceColor}`}>
            {formatCurrency(product.avgPrice, lang)}{' '}
            <span className="text-sm font-medium text-slate-500">
              / {lang === 'bn' ? product.unitBn : product.unitEn}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-3 border-t border-slate-200/80">
            <div>
              <div className="text-slate-500">{t('minPrice')}</div>
              <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{formatCurrency(product.minPrice, lang)}</div>
            </div>
            <div>
              <div className="text-slate-500">{t('maxPrice')}</div>
              <div className="font-bold text-slate-900 mt-0.5 tabular-nums">{formatCurrency(product.maxPrice, lang)}</div>
            </div>
            <div>
              <div className="text-slate-500">{t('prevPrice')}</div>
              <div className="font-bold text-slate-600 mt-0.5 tabular-nums">{formatCurrency(product.prevPrice, lang)}</div>
            </div>
          </div>
          <div className="flex gap-2.5 pt-1">
            <Link
              to={`/compare?product=${product.id}`}
              className="flex-1 py-2.5 px-3 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              <Scale className="w-4 h-4" />
              {t('comparePrice')}
            </Link>
            <button
              type="button"
              onClick={() => toggleFavoriteProduct(product.id)}
              aria-label={t('saveFavorite')}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 transition ${
                isFav
                  ? 'bg-red-50 border-red-200 text-red-600'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>

      {/* Historical Price Chart */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
        <h2 className="text-lg font-extrabold text-slate-900 mb-4">
          {lang === 'bn' ? 'ঐতিহাসিক মূল্য প্রবণতা (৭ দিন)' : 'Historical Price Trend (7 Days)'}
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={product.history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
                  fontSize: '12px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="minPrice" name={t('minPrice')} stroke="#16a34a" strokeWidth={2.2} />
              <Line type="monotone" dataKey="avgPrice" name={t('avgPrice')} stroke="#006a4e" strokeWidth={2.8} />
              <Line type="monotone" dataKey="maxPrice" name={t('maxPrice')} stroke="#dc2626" strokeWidth={2.2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Market-wise Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="text-lg font-extrabold text-slate-900">
            {lang === 'bn' ? 'বাজারভিত্তিক মূল্য তুলনা' : 'Market-wise Price Comparison'}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-5">{t('market')}</th>
                <th className="py-3.5 px-3">{lang === 'bn' ? 'ধরন' : 'Type'}</th>
                <th className="py-3.5 px-3">{t('minPrice')}</th>
                <th className="py-3.5 px-3">{t('avgPrice')}</th>
                <th className="py-3.5 px-3">{t('maxPrice')}</th>
                <th className="py-3.5 px-3">{t('change')}</th>
                <th className="py-3.5 px-3">{t('status')}</th>
                <th className="py-3.5 px-4">{t('lastUpdated')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {productMarkets.map((rec) => {
                const mkt = marketMap.get(rec.marketId);
                if (!mkt) return null;
                return (
                  <tr key={rec.id} className="hover:bg-gov-50/40 transition">
                    <td className="py-3.5 px-5">
                      <div className="font-bold text-slate-900">
                        {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
                      </div>
                      <div className="text-xs text-slate-500">
                        {lang === 'bn' ? mkt.addressBn : mkt.addressEn}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-xs uppercase font-semibold text-slate-600">
                      {rec.priceType === 'wholesale' ? t('wholesale') : t('retail')}
                    </td>
                    <td className="py-3.5 px-3 tabular-nums">{formatCurrency(rec.minPrice, lang)}</td>
                    <td className="py-3.5 px-3 font-bold text-slate-900 tabular-nums">{formatCurrency(rec.avgPrice, lang)}</td>
                    <td className="py-3.5 px-3 tabular-nums">{formatCurrency(rec.maxPrice, lang)}</td>
                    <td className="py-3.5 px-3">
                      <PriceChangeBadge current={rec.avgPrice} previous={rec.prevPrice} />
                    </td>
                    <td className="py-3.5 px-3">
                      <VerificationBadge status={rec.verificationStatus} />
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-500">{rec.collectedAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
