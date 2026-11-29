import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowUpDown,
  RotateCcw,
  Heart,
  Scale,
  Eye,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Table as TableIcon,
  SlidersHorizontal,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import { markets } from '../../data/locations';
import { formatCurrency, toBanglaDigits } from '../../data/i18n';
import { PriceChangeBadge, VerificationBadge } from '../ui/Badges';
import { LocationFilter, LocationSelector } from '../ui/LocationSelector';
import { ProductPriceCard } from './ProductPriceCard';
import { PriceType, VerificationStatus } from '../../types';

interface MarketPriceTableProps {
  initialLocation?: LocationFilter;
  initialCategory?: string;
  initialSearch?: string;
  compact?: boolean;
  pageSize?: number;
}

type SortField = 'product' | 'avgPrice' | 'minPrice' | 'maxPrice' | 'change';
type MovementFilter = 'all' | 'up' | 'down' | 'stable';

export const MarketPriceTable: React.FC<MarketPriceTableProps> = ({
  initialLocation,
  initialCategory = '',
  initialSearch = '',
  compact = false,
  pageSize = 9,
}) => {
  const {
    lang,
    t,
    marketRecords,
    favoriteProductIds,
    toggleFavoriteProduct,
  } = useApp();

  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [showAdvanced, setShowAdvanced] = useState(!compact);
  const [location, setLocation] = useState<LocationFilter>(
    initialLocation ?? { divisionId: '', districtId: '', upazilaId: '', marketId: '' }
  );
  const [search, setSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [priceTypeFilter, setPriceTypeFilter] = useState<'all' | PriceType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | VerificationStatus>('all');
  const [movementFilter, setMovementFilter] = useState<MovementFilter>('all');
  const [sortField, setSortField] = useState<SortField>('product');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), []);
  const marketMap = useMemo(() => new Map(markets.map((m) => [m.id, m])), []);
  const categoryMap = useMemo(() => new Map(categories.map((c) => [c.id, c])), []);

  const activeFilterCount = [
    location.divisionId,
    location.districtId,
    location.upazilaId,
    location.marketId,
    categoryFilter,
    priceTypeFilter !== 'all' ? priceTypeFilter : '',
    statusFilter !== 'all' ? statusFilter : '',
    movementFilter !== 'all' ? movementFilter : '',
  ].filter(Boolean).length;

  const filtered = useMemo(() => {
    return marketRecords
      .filter((rec) => {
        const prod = productMap.get(rec.productId);
        const mkt = marketMap.get(rec.marketId);
        if (!prod || !mkt) return false;

        if (location.divisionId && mkt.divisionId !== location.divisionId) return false;
        if (location.districtId && mkt.districtId !== location.districtId) return false;
        if (location.upazilaId && mkt.upazilaId !== location.upazilaId) return false;
        if (location.marketId && mkt.id !== location.marketId) return false;
        if (categoryFilter && prod.categoryId !== categoryFilter) return false;
        if (priceTypeFilter !== 'all' && rec.priceType !== priceTypeFilter) return false;
        if (statusFilter !== 'all' && rec.verificationStatus !== statusFilter) return false;

        const diff = rec.avgPrice - rec.prevPrice;
        if (movementFilter === 'up' && !(diff > 0 && rec.verificationStatus !== 'outdated')) return false;
        if (movementFilter === 'down' && !(diff < 0 && rec.verificationStatus !== 'outdated')) return false;
        if (movementFilter === 'stable' && diff !== 0) return false;

        if (search.trim()) {
          const q = search.toLowerCase();
          const matchProd =
            prod.nameEn.toLowerCase().includes(q) ||
            prod.nameBn.toLowerCase().includes(q) ||
            prod.varietyEn.toLowerCase().includes(q);
          const matchMkt =
            mkt.nameEn.toLowerCase().includes(q) || mkt.nameBn.toLowerCase().includes(q);
          if (!matchProd && !matchMkt) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const prodA = productMap.get(a.productId)!;
        const prodB = productMap.get(b.productId)!;
        let cmp = 0;
        if (sortField === 'product') {
          cmp = (lang === 'bn' ? prodA.nameBn : prodA.nameEn).localeCompare(
            lang === 'bn' ? prodB.nameBn : prodB.nameEn
          );
        } else if (sortField === 'avgPrice') {
          cmp = a.avgPrice - b.avgPrice;
        } else if (sortField === 'minPrice') {
          cmp = a.minPrice - b.minPrice;
        } else if (sortField === 'maxPrice') {
          cmp = a.maxPrice - b.maxPrice;
        } else if (sortField === 'change') {
          cmp = a.avgPrice - a.prevPrice - (b.avgPrice - b.prevPrice);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [
    marketRecords,
    productMap,
    marketMap,
    location,
    categoryFilter,
    priceTypeFilter,
    statusFilter,
    movementFilter,
    search,
    sortField,
    sortAsc,
    lang,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const resetAll = () => {
    setLocation({ divisionId: '', districtId: '', upazilaId: '', marketId: '' });
    setSearch('');
    setCategoryFilter('');
    setPriceTypeFilter('all');
    setStatusFilter('all');
    setMovementFilter('all');
    setSortField('product');
    setSortAsc(true);
    setPage(1);
  };

  const selectCls =
    'rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white px-3.5 py-2.5 text-sm text-slate-800 font-medium transition focus:bg-white focus:border-gov-700 focus:outline-none focus:ring-4 focus:ring-gov-700/10';

  return (
    <div className="space-y-5">
      {/* Clean Modern Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-card space-y-4">
        {/* Primary Action Row */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white focus:bg-white focus:border-gov-700 focus:outline-none focus:ring-4 focus:ring-gov-700/10 transition"
            />
          </div>

          {/* Quick Movement Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100/90 p-1 border border-slate-200/70">
              <button
                type="button"
                onClick={() => {
                  setMovementFilter('all');
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  movementFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'bn' ? 'সব' : 'All'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMovementFilter('down');
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition ${
                  movementFilter === 'down'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-emerald-700 hover:bg-white/80'
                }`}
              >
                <TrendingDown className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'কমেছে' : 'Down'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMovementFilter('up');
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition ${
                  movementFilter === 'up'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-red-700 hover:bg-white/80'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'বেড়েছে' : 'Up'}
              </button>
            </div>

            {/* Filters Toggle Button */}
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                showAdvanced || activeFilterCount > 0
                  ? 'bg-gov-50 text-gov-800 border-gov-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ফিল্টার' : 'Filters'}</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-gov-700 text-white text-[10px] font-bold tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* View Mode Toggle: Cards (default) vs Table */}
            <div className="inline-flex rounded-xl bg-slate-100/90 p-1 border border-slate-200/70">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition ${
                  viewMode === 'cards'
                    ? 'bg-gov-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang === 'bn' ? 'কার্ড' : 'Cards'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition ${
                  viewMode === 'table'
                    ? 'bg-gov-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang === 'bn' ? 'তালিকা' : 'Table'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Advanced Filters Panel */}
        {showAdvanced && (
          <div className="pt-4 border-t border-slate-100 space-y-3.5">
            <LocationSelector
              value={location}
              onChange={(next) => {
                setLocation(next);
                setPage(1);
              }}
              compact
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <select
                aria-label={t('category')}
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className={selectCls}
              >
                <option value="">{t('allCategories')}</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {lang === 'bn' ? c.nameBn : c.nameEn}
                  </option>
                ))}
              </select>

              <select
                aria-label="Price Type"
                value={priceTypeFilter}
                onChange={(e) => {
                  setPriceTypeFilter(e.target.value as 'all' | PriceType);
                  setPage(1);
                }}
                className={selectCls}
              >
                <option value="all">{t('bothTypes')}</option>
                <option value="retail">{t('retail')}</option>
                <option value="wholesale">{t('wholesale')}</option>
              </select>

              <select
                aria-label={t('status')}
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as 'all' | VerificationStatus);
                  setPage(1);
                }}
                className={selectCls}
              >
                <option value="all">{t('allStatuses')}</option>
                <option value="verified">{t('verified')}</option>
                <option value="pending">{t('pending')}</option>
                <option value="outdated">{t('outdated')}</option>
              </select>

              <select
                aria-label="Sort"
                value={`${sortField}:${sortAsc ? 'asc' : 'desc'}`}
                onChange={(e) => {
                  const [field, dir] = e.target.value.split(':') as [SortField, 'asc' | 'desc'];
                  setSortField(field);
                  setSortAsc(dir === 'asc');
                  setPage(1);
                }}
                className={selectCls}
              >
                <option value="product:asc">
                  {lang === 'bn' ? 'সাজান: নাম (ক-হ)' : 'Sort: Name (A–Z)'}
                </option>
                <option value="avgPrice:asc">
                  {lang === 'bn' ? 'সাজান: কম দাম আগে' : 'Sort: Lowest Price'}
                </option>
                <option value="avgPrice:desc">
                  {lang === 'bn' ? 'সাজান: বেশি দাম আগে' : 'Sort: Highest Price'}
                </option>
                <option value="change:desc">
                  {lang === 'bn' ? 'সাজান: সর্বোচ্চ বৃদ্ধি' : 'Sort: Biggest Increase'}
                </option>
                <option value="change:asc">
                  {lang === 'bn' ? 'সাজান: সর্বোচ্চ কমেছে' : 'Sort: Biggest Drop'}
                </option>
              </select>

              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-600 transition"
              >
                <RotateCcw className="w-4 h-4" />
                {t('resetFilters')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Card Grid View (Default) */}
      {viewMode === 'cards' ? (
        paginated.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-card space-y-3">
            <p className="text-slate-600 font-medium">{t('noData')}</p>
            <button
              type="button"
              onClick={resetAll}
              className="px-4 py-2 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-xs font-semibold transition"
            >
              {t('resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginated.map((rec) => {
              const prod = productMap.get(rec.productId)!;
              const mkt = marketMap.get(rec.marketId)!;
              const cat = categoryMap.get(prod.categoryId)!;
              return (
                <ProductPriceCard
                  key={rec.id}
                  record={rec}
                  product={prod}
                  market={mkt}
                  category={cat}
                />
              );
            })}
          </div>
        )
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4 cursor-pointer hover:text-gov-700" onClick={() => toggleSort('product')}>
                  <span className="inline-flex items-center gap-1">
                    {t('product')} <ArrowUpDown className="w-3.5 h-3.5" />
                  </span>
                </th>
                <th className="py-3.5 px-3">{t('category')}</th>
                <th className="py-3.5 px-3">{t('market')}</th>
                <th className="py-3.5 px-3">{t('unit')}</th>
                <th className="py-3.5 px-3 cursor-pointer hover:text-gov-700" onClick={() => toggleSort('minPrice')}>
                  {t('minPrice')}
                </th>
                <th className="py-3.5 px-3 cursor-pointer hover:text-gov-700" onClick={() => toggleSort('avgPrice')}>
                  {t('avgPrice')}
                </th>
                <th className="py-3.5 px-3 cursor-pointer hover:text-gov-700" onClick={() => toggleSort('maxPrice')}>
                  {t('maxPrice')}
                </th>
                <th className="py-3.5 px-3">{t('prevPrice')}</th>
                <th className="py-3.5 px-3 cursor-pointer hover:text-gov-700" onClick={() => toggleSort('change')}>
                  {t('change')}
                </th>
                <th className="py-3.5 px-3">{t('status')}</th>
                <th className="py-3.5 px-4 text-right">{lang === 'bn' ? 'কার্যক্রম' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-500">
                    {t('noData')}
                  </td>
                </tr>
              ) : (
                paginated.map((rec) => {
                  const prod = productMap.get(rec.productId)!;
                  const mkt = marketMap.get(rec.marketId)!;
                  const cat = categoryMap.get(prod.categoryId)!;
                  const isFav = favoriteProductIds.includes(prod.id);

                  return (
                    <tr key={rec.id} className="hover:bg-gov-50/40 transition">
                      <td className="py-3.5 px-4">
                        <Link to={`/products/${prod.id}`} className="flex items-center gap-3 group">
                          <span className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-lg shrink-0 border border-slate-200/80">
                            {prod.emoji}
                          </span>
                          <div>
                            <div className="font-bold text-slate-900 group-hover:text-gov-700">
                              {lang === 'bn' ? prod.nameBn : prod.nameEn}
                            </div>
                            <div className="text-xs text-slate-500">
                              {lang === 'bn' ? prod.nameEn : prod.nameBn}
                            </div>
                          </div>
                        </Link>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-slate-600">
                        {cat.icon} {lang === 'bn' ? cat.nameBn : cat.nameEn}
                      </td>
                      <td className="py-3.5 px-3 text-xs font-medium text-slate-800">
                        {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
                      </td>
                      <td className="py-3.5 px-3 text-xs text-slate-500">
                        {lang === 'bn' ? prod.unitBn : prod.unitEn}
                      </td>
                      <td className="py-3.5 px-3 font-medium tabular-nums">{formatCurrency(rec.minPrice, lang)}</td>
                      <td className="py-3.5 px-3 font-bold text-slate-900 tabular-nums">{formatCurrency(rec.avgPrice, lang)}</td>
                      <td className="py-3.5 px-3 font-medium tabular-nums">{formatCurrency(rec.maxPrice, lang)}</td>
                      <td className="py-3.5 px-3 text-slate-500 tabular-nums">{formatCurrency(rec.prevPrice, lang)}</td>
                      <td className="py-3.5 px-3">
                        <PriceChangeBadge
                          current={rec.avgPrice}
                          previous={rec.prevPrice}
                          status={rec.verificationStatus}
                        />
                      </td>
                      <td className="py-3.5 px-3">
                        <VerificationBadge status={rec.verificationStatus} />
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <Link
                            to={`/products/${prod.id}`}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-gov-700 hover:bg-slate-100 transition"
                            title={t('viewDetails')}
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/compare?product=${prod.id}`}
                            className="p-1.5 rounded-lg text-gov-700 hover:bg-gov-50 transition"
                            title={t('comparePrice')}
                          >
                            <Scale className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleFavoriteProduct(prod.id)}
                            className={`p-1.5 rounded-lg transition ${
                              isFav ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:bg-slate-100'
                            }`}
                          >
                            <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Clean Pagination Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 shadow-card">
        <span className="font-medium tabular-nums">
          {filtered.length === 0
            ? lang === 'bn'
              ? '০টি ফলাফল'
              : '0 records'
            : lang === 'bn'
            ? `মোট ${toBanglaDigits(filtered.length)}টি তথ্যের মধ্যে ${toBanglaDigits(
                (safePage - 1) * pageSize + 1
              )}–${toBanglaDigits(Math.min(safePage * pageSize, filtered.length))} প্রদর্শিত হচ্ছে`
            : `Showing ${(safePage - 1) * pageSize + 1}–${Math.min(
                safePage * pageSize,
                filtered.length
              )} of ${filtered.length} records`}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50 text-slate-700 font-semibold transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{lang === 'bn' ? 'পূর্ববর্তী' : 'Prev'}</span>
          </button>
          <span className="px-3 py-1.5 rounded-xl bg-gov-50 text-gov-800 font-bold tabular-nums">
            {lang === 'bn'
              ? `${toBanglaDigits(safePage)} / ${toBanglaDigits(totalPages)}`
              : `${safePage} / ${totalPages}`}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50 text-slate-700 font-semibold transition"
          >
            <span className="hidden sm:inline">{lang === 'bn' ? 'পরবর্তী' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
