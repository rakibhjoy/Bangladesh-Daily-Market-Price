import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, Eye, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { Product, Market, Category, MarketPriceRecord } from '../../types';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/i18n';
import { PriceChangeBadge } from '../ui/Badges';

interface ProductPriceCardProps {
  record: MarketPriceRecord;
  product: Product;
  market: Market;
  category: Category;
}

export const ProductPriceCard: React.FC<ProductPriceCardProps> = ({
  record,
  product,
  market,
  category,
}) => {
  const { lang, t, favoriteProductIds, toggleFavoriteProduct } = useApp();
  const isFav = favoriteProductIds.includes(product.id);

  const diff = record.avgPrice - record.prevPrice;
  const isIncreased = diff > 0 && record.verificationStatus !== 'outdated';
  const isDecreased = diff < 0 && record.verificationStatus !== 'outdated';

  // Clean modern card border & top accent: Red = Increased, Green = Decreased, Neutral Green = Stable
  const cardBorder = isIncreased
    ? 'border-red-200 border-t-4 border-t-red-600'
    : isDecreased
    ? 'border-emerald-200 border-t-4 border-t-emerald-600'
    : 'border-slate-200 border-t-4 border-t-gov-700';

  const priceColor = isIncreased
    ? 'text-red-700'
    : isDecreased
    ? 'text-emerald-700'
    : 'text-slate-900';

  return (
    <article
      className={`bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between gap-4 ${cardBorder}`}
    >
      {/* Header: Product Icon, Name & Favorite */}
      <div className="flex items-start justify-between gap-3">
        <Link to={`/products/${product.id}`} className="flex items-center gap-3.5 group min-w-0">
          <div className="w-12 h-12 rounded-xl bg-gov-50 border border-gov-100 flex items-center justify-center text-2xl shrink-0">
            {product.emoji}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-gov-700 leading-snug truncate">
              {lang === 'bn' ? product.nameBn : product.nameEn}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {category.icon} {lang === 'bn' ? category.nameBn : category.nameEn} •{' '}
              <span className="font-medium text-slate-700">
                {record.priceType === 'wholesale' ? t('wholesale') : t('retail')}
              </span>
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => toggleFavoriteProduct(product.id)}
          aria-label={t('saveFavorite')}
          className={`p-2 rounded-full border shrink-0 transition ${
            isFav
              ? 'bg-red-50 border-red-200 text-red-600'
              : 'bg-white border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-200'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Main Price Display + Red/Green Change Pill */}
      <div className="flex items-center justify-between gap-3 py-3 border-y border-slate-100">
        <div>
          <div className="text-xs font-medium text-slate-500">
            {t('avgPrice')} / {lang === 'bn' ? product.unitBn : product.unitEn}
          </div>
          <div className={`text-3xl font-extrabold tracking-tight mt-0.5 ${priceColor}`}>
            {formatCurrency(record.avgPrice, lang)}
          </div>
        </div>
        <PriceChangeBadge
          current={record.avgPrice}
          previous={record.prevPrice}
          status={record.verificationStatus}
        />
      </div>

      {/* Clean 3-Stat Row: Min / Max / Yesterday */}
      <div className="grid grid-cols-3 gap-3 text-center bg-slate-50/80 rounded-xl p-3">
        <div>
          <div className="text-[11px] font-medium text-slate-500">{t('minPrice')}</div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">
            {formatCurrency(record.minPrice, lang)}
          </div>
        </div>
        <div className="border-x border-slate-200">
          <div className="text-[11px] font-medium text-slate-500">{t('maxPrice')}</div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">
            {formatCurrency(record.maxPrice, lang)}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-slate-500">{t('prevPrice')}</div>
          <div className="text-sm font-bold text-slate-600 mt-0.5">
            {formatCurrency(record.prevPrice, lang)}
          </div>
        </div>
      </div>

      {/* Market Location & Verification */}
      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-1.5 min-w-0 font-medium text-slate-700">
          <MapPin className="w-3.5 h-3.5 text-gov-700 shrink-0" />
          <span className="truncate">{lang === 'bn' ? market.nameBn : market.nameEn}</span>
        </div>
        {record.verificationStatus === 'verified' ? (
          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {t('verified')}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-slate-500 font-medium shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {t(record.verificationStatus)}
          </span>
        )}
      </div>

      {/* Action Buttons: View Details + Compare Price */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <Link
          to={`/products/${product.id}`}
          className="py-2.5 px-3 rounded-xl border border-gov-700 text-gov-800 hover:bg-gov-50 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition"
        >
          <Eye className="w-4 h-4" />
          {t('viewDetails')}
        </Link>
        <Link
          to={`/compare?product=${product.id}`}
          className="py-2.5 px-3 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition"
        >
          <Scale className="w-4 h-4" />
          {t('comparePrice')}
        </Link>
      </div>
    </article>
  );
};
