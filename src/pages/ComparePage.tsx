import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShoppingBasket, Plus, Trash2, Award, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { markets } from '../data/locations';
import { formatCurrency } from '../data/i18n';
import { PriceChangeBadge, VerificationBadge } from '../components/ui/Badges';

export const ComparePage: React.FC = () => {
  const {
    lang,
    t,
    marketRecords,
    shoppingBasket,
    addToBasket,
    updateBasketQty,
    removeFromBasket,
  } = useApp();

  const [searchParams] = useSearchParams();
  const initialProductParam = searchParams.get('product');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProductParam && products.some((p) => p.id === initialProductParam)
      ? initialProductParam
      : 'potato'
  );
  const [basketAddProductId, setBasketAddProductId] = useState<string>('lentils');

  useEffect(() => {
    if (initialProductParam && products.some((p) => p.id === initialProductParam)) {
      setSelectedProductId(initialProductParam);
    }
  }, [initialProductParam]);

  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), []);
  const marketMap = useMemo(() => new Map(markets.map((m) => [m.id, m])), []);

  // Single-product multi-market comparison
  const comparisonRows = useMemo(() => {
    return marketRecords
      .filter((r) => r.productId === selectedProductId && r.priceType === 'retail')
      .sort((a, b) => a.avgPrice - b.avgPrice);
  }, [marketRecords, selectedProductId]);

  // Smart Shopping Basket Calculator across markets
  const marketBasketTotals = useMemo(() => {
    return markets
      .map((mkt) => {
        let total = 0;
        let matchedCount = 0;
        shoppingBasket.forEach((item) => {
          const rec = marketRecords.find(
            (r) => r.marketId === mkt.id && r.productId === item.productId && r.priceType === 'retail'
          );
          const prod = productMap.get(item.productId);
          const unitPrice = rec ? rec.avgPrice : prod?.avgPrice ?? 0;
          if (rec) matchedCount += 1;
          total += unitPrice * item.quantity;
        });
        return {
          market: mkt,
          total,
          matchedCount,
        };
      })
      .sort((a, b) => a.total - b.total);
  }, [shoppingBasket, marketRecords, productMap]);

  const cheapestMarketResult = marketBasketTotals[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      {/* Section 1: Single Product Market Comparison */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-6 h-6 text-gov-700" />
              {t('marketComparison')}
            </h1>
            <p className="text-sm text-slate-600">
              {lang === 'bn'
                ? 'একই পণ্যের দাম বিভিন্ন বাজারে তুলনা করে সাশ্রয়ী বাজার খুঁজে নিন'
                : 'Compare the same commodity across monitored retail markets nationwide'}
            </p>
          </div>
          <div className="w-full sm:w-72">
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.emoji} {lang === 'bn' ? p.nameBn : p.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <tr>
                <th className="py-3 px-4">{t('market')}</th>
                <th className="py-3 px-3">{lang === 'bn' ? 'অবস্থান' : 'Location'}</th>
                <th className="py-3 px-3">{t('minPrice')}</th>
                <th className="py-3 px-3">{t('avgPrice')}</th>
                <th className="py-3 px-3">{t('maxPrice')}</th>
                <th className="py-3 px-3">{t('change')}</th>
                <th className="py-3 px-3">{t('lastUpdated')}</th>
                <th className="py-3 px-3">{t('status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonRows.map((rec, idx) => {
                const mkt = marketMap.get(rec.marketId);
                if (!mkt) return null;
                return (
                  <tr key={rec.id} className={idx === 0 ? 'bg-emerald-50/40' : 'hover:bg-slate-50'}>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      <div className="flex items-center gap-2">
                        {idx === 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            {lang === 'bn' ? 'সর্বনিম্ন' : 'LOWEST'}
                          </span>
                        )}
                        <span>{lang === 'bn' ? mkt.nameBn : mkt.nameEn}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-600">
                      {lang === 'bn' ? mkt.addressBn : mkt.addressEn}
                    </td>
                    <td className="py-3 px-3">{formatCurrency(rec.minPrice, lang)}</td>
                    <td className="py-3 px-3 font-bold text-gov-800">
                      {formatCurrency(rec.avgPrice, lang)}
                    </td>
                    <td className="py-3 px-3">{formatCurrency(rec.maxPrice, lang)}</td>
                    <td className="py-3 px-3">
                      <PriceChangeBadge current={rec.avgPrice} previous={rec.prevPrice} />
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-500">{rec.collectedAt}</td>
                    <td className="py-3 px-3">
                      <VerificationBadge status={rec.verificationStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Smart Shopping Basket Calculator */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBasket className="w-6 h-6 text-gov-700" />
            {t('shoppingBasketCalc')}
          </h2>
          <p className="text-sm text-slate-600">
            {lang === 'bn'
              ? 'আপনার প্রয়োজনীয় পণ্য ও পরিমাণ নির্বাচন করে বিভিন্ন বাজারে মোট খরচের হিসাব দেখুন'
              : 'Select products and quantities to estimate total shopping cost across markets'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Basket Items Editor */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex gap-2">
              <select
                value={basketAddProductId}
                onChange={(e) => setBasketAddProductId(e.target.value)}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.emoji} {lang === 'bn' ? p.nameBn : p.nameEn}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => addToBasket(basketAddProductId, 1)}
                className="px-3.5 py-2 rounded-lg bg-gov-700 hover:bg-gov-800 text-white text-sm font-semibold inline-flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                {lang === 'bn' ? 'যোগ' : 'Add'}
              </button>
            </div>

            <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {shoppingBasket.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">
                  {lang === 'bn' ? 'ঝুড়িতে কোনো পণ্য নেই' : 'Your basket is empty'}
                </p>
              ) : (
                shoppingBasket.map((item) => {
                  const prod = productMap.get(item.productId);
                  if (!prod) return null;
                  return (
                    <div key={item.productId} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{prod.emoji}</span>
                        <div>
                          <div className="font-semibold text-sm text-slate-900">
                            {lang === 'bn' ? prod.nameBn : prod.nameEn}
                          </div>
                          <div className="text-xs text-slate-500">
                            {formatCurrency(prod.avgPrice, lang)} / {lang === 'bn' ? prod.unitBn : prod.unitEn}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          max={50}
                          value={item.quantity}
                          onChange={(e) => updateBasketQty(item.productId, Number(e.target.value))}
                          className="w-16 rounded-md border border-slate-300 px-2 py-1 text-sm text-center"
                        />
                        <button
                          type="button"
                          onClick={() => removeFromBasket(item.productId)}
                          className="p-1.5 text-slate-400 hover:text-red-600"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Market Cost Comparison */}
          <div className="lg:col-span-7 space-y-4">
            {cheapestMarketResult && shoppingBasket.length > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-emerald-800 uppercase">
                      {t('cheapestOption')}
                    </div>
                    <div className="font-bold text-slate-900">
                      {lang === 'bn'
                        ? cheapestMarketResult.market.nameBn
                        : cheapestMarketResult.market.nameEn}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-600">{t('estimatedCost')}</div>
                  <div className="text-2xl font-bold text-emerald-700">
                    {formatCurrency(cheapestMarketResult.total, lang)}
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="divide-y divide-slate-100">
                {marketBasketTotals.slice(0, 7).map((row, idx) => (
                  <div key={row.market.id} className="p-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-sm text-slate-900">
                        {idx + 1}. {lang === 'bn' ? row.market.nameBn : row.market.nameEn}
                      </div>
                      <div className="text-xs text-slate-500">
                        {lang === 'bn' ? row.market.addressBn : row.market.addressEn}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-base text-slate-900">
                        {formatCurrency(row.total, lang)}
                      </div>
                      {idx > 0 && cheapestMarketResult && (
                        <div className="text-[11px] text-red-600">
                          +{formatCurrency(row.total - cheapestMarketResult.total, lang)}{' '}
                          {lang === 'bn' ? 'বেশি' : 'more'}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

