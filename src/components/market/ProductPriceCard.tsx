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

  const topAccent = isIncreased
    ? 'bg-red-500'
    : isDecreased
    ? 'bg-emerald-500'
    : 'bg-gov-700';

  const spotlightBg = isIncreased
    ? 'bg-red-50/50 border-red-100/90'
    : isDecreased
    ? 'bg-emerald-50/55 border-emerald-100/90'
    : 'bg-slate-50/80 border-slate-100';

  const priceColor = isIncreased
    ? 'text-red-700'
    : isDecreased
    ? 'text-emerald-700'
    : 'text-slate-900';

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col">
      {/* Sleek Top Movement Indicator Bar */}
      <div className={`h-1 w-full ${topAccent}`} />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        {/* Header: Icon + Name + Favorite */}
        <div className="flex items-start justify-between gap-3">
          <Link to={`/products/${product.id}`} className="flex items-center gap-3.5 group min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
              {product.emoji}
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-base text-slate-900 group-hover:text-gov-700 leading-snug truncate transition-colors">
                {lang === 'bn' ? product.nameBn : product.nameEn}
              </h3>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                <span className="text-[11px] font-medium text-slate-500 truncate">
                  {category.icon} {lang === 'bn' ? category.nameBn : category.nameEn}
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                  {record.priceType === 'wholesale' ? t('wholesale') : t('retail')}
                </span>
              </div>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => toggleFavoriteProduct(product.id)}
            aria-label={t('saveFavorite')}
            className={`p-2 rounded-xl border shrink-0 transition ${
              isFav
                ? 'bg-red-50 border-red-200 text-red-600'
                : 'bg-white border-slate-200/80 text-slate-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50/40'
            }`}
          >
            <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Price Spotlight Block */}
        <div className={`rounded-xl border p-3.5 flex items-center justify-between gap-2 ${spotlightBg}`}>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">
              {t('avgPrice')} / {lang === 'bn' ? product.unitBn : product.unitEn}
            </div>
            <div className={`text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight mt-0.5 tabular-nums ${priceColor}`}>
              {formatCurrency(record.avgPrice, lang)}
            </div>
          </div>
          <PriceChangeBadge
            current={record.avgPrice}
            previous={record.prevPrice}
            status={record.verificationStatus}
          />
        </div>

        {/* Min / Max / Previous Trio */}
        <div className="grid grid-cols-3 divide-x divide-slate-200/70 text-center py-1">
          <div className="px-1">
            <div className="text-[11px] font-medium text-slate-500">{t('minPrice')}</div>
            <div className="text-sm font-bold text-slate-800 mt-0.5 tabular-nums">
              {formatCurrency(record.minPrice, lang)}
            </div>
          </div>
          <div className="px-1">
            <div className="text-[11px] font-medium text-slate-500">{t('maxPrice')}</div>
            <div className="text-sm font-bold text-slate-800 mt-0.5 tabular-nums">
              {formatCurrency(record.maxPrice, lang)}
            </div>
          </div>
          <div className="px-1">
            <div className="text-[11px] font-medium text-slate-500">{t('prevPrice')}</div>
            <div className="text-sm font-semibold text-slate-500 mt-0.5 tabular-nums">
              {formatCurrency(record.prevPrice, lang)}
            </div>
          </div>
        </div>

        {/* Market Location + Verification Footer */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1.5 min-w-0 font-medium text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-gov-700 shrink-0" />
            <span className="truncate">{lang === 'bn' ? market.nameBn : market.nameEn}</span>
          </div>
          {record.verificationStatus === 'verified' ? (
            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0 bg-emerald-50 px-2 py-0.5 rounded-full text-[11px]">
              <CheckCircle2 className="w-3 h-3" />
              {t('verified')}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium shrink-0 bg-slate-100 px-2 py-0.5 rounded-full text-[11px]">
              <Clock className="w-3 h-3" />
              {t(record.verificationStatus)}
            </span>
          )}
        </div>

        {/* Action Buttons: View Details + Compare Price */}
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            to={`/products/${product.id}`}
            className="py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition"
          >
            <Eye className="w-4 h-4 text-slate-500" />
            {t('viewDetails')}
          </Link>
          <Link
            to={`/compare?product=${product.id}`}
            className="py-2.5 px-3 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <Scale className="w-4 h-4" />
            {t('comparePrice')}
          </Link>
        </div>
      </div>
    </article>
  );
};
