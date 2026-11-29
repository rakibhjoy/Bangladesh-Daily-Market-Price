import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, MapPin, CheckCircle2, Clock, ArrowUpRight } from 'lucide-react';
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

/** Crisp inline 7-day SVG sparkline rendered directly from product history */
const MiniSparkline: React.FC<{ values: number[]; color: string }> = ({ values, color }) => {
  if (!values.length) return null;
  const w = 96;
  const h = 34;
  const pad = 4;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const points = values.map((v, i) => {
    const x = pad + (i / Math.max(1, values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return { x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const last = points[points.length - 1];

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible shrink-0" aria-hidden="true">
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last.x} cy={last.y} r="3" fill={color} />
    </svg>
  );
};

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

  const leftRule = isIncreased
    ? 'border-l-[3px] border-l-red-600'
    : isDecreased
    ? 'border-l-[3px] border-l-emerald-600'
    : 'border-l-[3px] border-l-gov-700';

  const priceColor = isIncreased
    ? 'text-red-700'
    : isDecreased
    ? 'text-emerald-700'
    : 'text-ink-950';

  const sparkColor = isIncreased ? '#dc2626' : isDecreased ? '#059669' : '#006a4e';

  // Position of avgPrice along [minPrice..maxPrice] range bar (clamped 8%..92%)
  const rangeSpan = Math.max(1, record.maxPrice - record.minPrice);
  const avgPct = Math.min(92, Math.max(8, ((record.avgPrice - record.minPrice) / rangeSpan) * 100));

  const sparkValues = product.history.map((pt) => pt.avgPrice);

  return (
    <article
      className={`bg-white rounded-xl border border-slate-200 hover:border-gov-700/60 transition-colors p-5 flex flex-col justify-between gap-4 ${leftRule}`}
    >
      {/* Top Meta & Product Identity */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
            <span className="truncate">{lang === 'bn' ? category.nameBn : category.nameEn}</span>
            <span className="text-slate-300">/</span>
            <span className="text-gov-700">
              {record.priceType === 'wholesale' ? t('wholesale') : t('retail')}
            </span>
          </div>
          <Link to={`/products/${product.id}`} className="group block mt-1">
            <h3 className="font-display font-bold text-lg text-ink-950 group-hover:text-gov-700 leading-snug truncate transition-colors">
              {lang === 'bn' ? product.nameBn : product.nameEn}
            </h3>
            <p className="text-xs text-ink-500 truncate mt-0.5">
              {lang === 'bn' ? product.nameEn : product.nameBn} •{' '}
              {lang === 'bn' ? product.varietyBn : product.varietyEn}
            </p>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => toggleFavoriteProduct(product.id)}
          aria-label={t('saveFavorite')}
          className={`p-1.5 rounded-md border shrink-0 transition ${
            isFav
              ? 'bg-red-50 border-red-200 text-red-600'
              : 'bg-white border-slate-200 text-ink-400 hover:text-red-600 hover:border-red-200'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Price Figure + 7-Day Sparkline */}
      <div className="flex items-end justify-between gap-3 py-3 border-y border-slate-100">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className={`font-display text-3xl font-extrabold tracking-tight tabular-nums ${priceColor}`}>
              {formatCurrency(record.avgPrice, lang)}
            </span>
            <span className="text-xs font-medium text-ink-500">
              / {lang === 'bn' ? product.unitBn : product.unitEn}
            </span>
          </div>
          <div className="mt-2">
            <PriceChangeBadge
              current={record.avgPrice}
              previous={record.prevPrice}
              status={record.verificationStatus}
            />
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <MiniSparkline values={sparkValues} color={sparkColor} />
          <span className="text-[10px] font-medium text-ink-400 uppercase tracking-wider">
            {lang === 'bn' ? '৭ দিনের ধারা' : '7D Trend'}
          </span>
        </div>
      </div>

      {/* Precision Price Range Bar (Min — Avg — Max) + Previous */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-ink-500 tabular-nums">
          <span>
            {t('minPrice')}: <strong className="text-ink-900">{formatCurrency(record.minPrice, lang)}</strong>
          </span>
          <span>
            {t('maxPrice')}: <strong className="text-ink-900">{formatCurrency(record.maxPrice, lang)}</strong>
          </span>
        </div>
        <div className="relative h-1.5 rounded-full bg-slate-100 overflow-visible">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-slate-300/70"
            style={{ width: `${avgPct}%` }}
          />
          <span
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm"
            style={{ left: `${avgPct}%`, backgroundColor: sparkColor }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-ink-500 pt-0.5">
          <span className="inline-flex items-center gap-1 min-w-0 truncate font-medium text-ink-700">
            <MapPin className="w-3 h-3 text-gov-700 shrink-0" />
            <span className="truncate">{lang === 'bn' ? market.nameBn : market.nameEn}</span>
          </span>
          <span className="shrink-0 tabular-nums">
            {t('prevPrice')}: <strong>{formatCurrency(record.prevPrice, lang)}</strong>
          </span>
        </div>
      </div>

      {/* Footer Actions: Verification + Details + Compare Price */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          {record.verificationStatus === 'verified' ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gov-700 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t('verified')}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-500 shrink-0">
              <Clock className="w-3.5 h-3.5" />
              {t(record.verificationStatus)}
            </span>
          )}
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-ink-700 hover:text-gov-700 transition-colors shrink-0"
          >
            {t('viewDetails')}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <Link
          to={`/compare?product=${product.id}`}
          className="px-3.5 py-2 rounded-lg bg-gov-700 hover:bg-gov-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition"
        >
          <Scale className="w-3.5 h-3.5" />
          {t('comparePrice')}
        </Link>
      </div>
    </article>
  );
};
