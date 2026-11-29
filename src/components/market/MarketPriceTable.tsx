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
    addToBasket,
  } = useApp();

  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [location, setLocation] = useState<LocationFilter>(
    initialLocation ?? { divisionId: '', districtId: '', upazilaId: '', marketId: '' }
  );
  const [search, setSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [priceTypeFilter, setPriceTypeFilter] = useState<'all' | PriceType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | VerificationStatus>('all');
  const [sortField, setSortField] = useState<SortField>('product');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), []);
  const marketMap = useMemo(() => new Map(markets.map((m) => [m.id, m])), []);
  const categoryMap = useMemo(() => new Map(categories.map((c) => [c.id, c])), []);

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
    setPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Filter & View Mode Bar */}
      <div className="bg-white rounded-2xl border border-gov-200 p-4 sm:p-5 shadow-sm space-y-4">
        {!compact && (
          <LocationSelector
            value={location}
            onChange={(next) => {
              setLocation(next);
              setPage(1);
            }}
            compact
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-gov-700 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-gov-700 focus:outline-none focus:ring-2 focus:ring-gov-700/20"
            />
          </div>

          <select
            aria-label={t('category')}
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 font-medium"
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
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 font-medium"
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
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 font-medium"
          >
            <option value="all">{t('allStatuses')}</option>
            <option value="verified">{t('verified')}</option>
            <option value="pending">{t('pending')}</option>
            <option value="outdated">{t('outdated')}</option>
          </select>

          <div className="flex items-center justify-between gap-2">
            {/* View Mode Toggle: Cards (default) vs Table */}
            <div className="inline-flex rounded-xl border border-gov-200 bg-gov-50 p-1 flex-1">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 transition ${
                  viewMode === 'cards' ? 'bg-gov-700 text-white shadow-sm' : 'text-gov-800 hover:bg-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'কার্ড' : 'Cards'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 transition ${
                  viewMode === 'table' ? 'bg-gov-700 text-white shadow-sm' : 'text-gov-800 hover:bg-white'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'তালিকা' : 'Table'}
              </button>
            </div>

            <button
              type="button"
              onClick={resetAll}
              title={t('resetFilters')}
              className="p-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Grid View (Default) */}
      {viewMode === 'cards' ? (
        paginated.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
            {t('noData')}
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
        <div className="bg-white rounded-2xl border border-gov-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gov-50 border-b border-gov-200 text-xs font-bold text-gov-900 uppercase tracking-wider">
                <th className="py-3.5 px-4 cursor-pointer" onClick={() => toggleSort('product')}>
                  <span className="inline-flex items-center gap-1">
                    {t('product')} <ArrowUpDown className="w-3.5 h-3.5" />
                  </span>
                </th>
                <th className="py-3.5 px-3">{t('category')}</th>
                <th className="py-3.5 px-3">{t('market')}</th>
                <th className="py-3.5 px-3">{t('unit')}</th>
                <th className="py-3.5 px-3 cursor-pointer" onClick={() => toggleSort('minPrice')}>
                  {t('minPrice')}
                </th>
                <th className="py-3.5 px-3 cursor-pointer" onClick={() => toggleSort('avgPrice')}>
                  {t('avgPrice')}
                </th>
                <th className="py-3.5 px-3 cursor-pointer" onClick={() => toggleSort('maxPrice')}>
                  {t('maxPrice')}
                </th>
                <th className="py-3.5 px-3">{t('prevPrice')}</th>
                <th className="py-3.5 px-3 cursor-pointer" onClick={() => toggleSort('change')}>
                  {t('change')}
                </th>
                <th className="py-3.5 px-3">{t('status')}</th>
                <th className="py-3.5 px-3 text-right">{lang === 'bn' ? 'কার্যক্রম' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-10 text-center text-slate-500">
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
                      <td className="py-3 px-4">
                        <Link to={`/products/${prod.id}`} className="flex items-center gap-2.5 group">
                          <span className="w-9 h-9 rounded-lg bg-gov-50 flex items-center justify-center text-lg shrink-0 border border-gov-200">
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
                      <td className="py-3 px-3 text-xs text-slate-700">
                        {cat.icon} {lang === 'bn' ? cat.nameBn : cat.nameEn}
                      </td>
                      <td className="py-3 px-3 text-xs font-medium text-slate-800">
                        {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-600">
                        {lang === 'bn' ? prod.unitBn : prod.unitEn}
                      </td>
                      <td className="py-3 px-3 font-medium">{formatCurrency(rec.minPrice, lang)}</td>
                      <td className="py-3 px-3 font-bold text-slate-900">{formatCurrency(rec.avgPrice, lang)}</td>
                      <td className="py-3 px-3 font-medium">{formatCurrency(rec.maxPrice, lang)}</td>
                      <td className="py-3 px-3 text-slate-500">{formatCurrency(rec.prevPrice, lang)}</td>
                      <td className="py-3 px-3">
                        <PriceChangeBadge
                          current={rec.avgPrice}
                          previous={rec.prevPrice}
                          status={rec.verificationStatus}
                        />
                      </td>
                      <td className="py-3 px-3">
                        <VerificationBadge status={rec.verificationStatus} />
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <Link to={`/products/${prod.id}`} className="p-1.5 rounded-md text-slate-600 hover:text-gov-700">
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/compare?product=${prod.id}`}
                            className="p-1.5 rounded-md text-gov-700 hover:bg-gov-50"
                            title={t('comparePrice')}
                          >
                            <Scale className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleFavoriteProduct(prod.id)}
                            className={`p-1.5 rounded-md ${isFav ? 'text-red-500' : 'text-slate-400'}`}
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

      {/* Pagination Bar */}
      <div className="bg-white rounded-xl border border-gov-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 shadow-sm">
        <span className="font-medium">
          {lang === 'bn'
            ? `মোট ${toBanglaDigits(filtered.length)}টি তথ্যের মধ্যে ${toBanglaDigits(
                (safePage - 1) * pageSize + 1
              )}-${toBanglaDigits(Math.min(safePage * pageSize, filtered.length))} প্রদর্শিত হচ্ছে`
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
            className="px-3 py-1.5 rounded-lg border border-gov-300 bg-white disabled:opacity-40 hover:bg-gov-50 text-gov-800 font-semibold"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 font-bold text-gov-900">
            {lang === 'bn'
              ? `পৃষ্ঠা ${toBanglaDigits(safePage)} / ${toBanglaDigits(totalPages)}`
              : `Page ${safePage} of ${totalPages}`}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1.5 rounded-lg border border-gov-300 bg-white disabled:opacity-40 hover:bg-gov-50 text-gov-800 font-semibold"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
