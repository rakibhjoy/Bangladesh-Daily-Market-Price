import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  PackageCheck,
  Store,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowRight,
  FileText,
  Megaphone,
  MessageSquarePlus,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { markets } from '../data/locations';
import { announcements } from '../data/mockMarketData';
import { formatCurrency, toBanglaDigits } from '../data/i18n';
import { LocationFilter, LocationSelector } from '../components/ui/LocationSelector';
import { MarketPriceTable } from '../components/market/MarketPriceTable';
import { BangladeshMap } from '../components/map/BangladeshMap';
import { PriceChangeBadge } from '../components/ui/Badges';

export const HomePage: React.FC = () => {
  const { lang, t, marketRecords } = useApp();
  const navigate = useNavigate();

  const [heroLocation, setHeroLocation] = useState<LocationFilter>({
    divisionId: '',
    districtId: '',
    upazilaId: '',
    marketId: '',
  });
  const [heroSearch, setHeroSearch] = useState('');

  const fmtNum = (n: number) => (lang === 'bn' ? toBanglaDigits(n) : String(n));

  const stats = useMemo(() => {
    const increasing = products.filter((p) => p.avgPrice > p.prevPrice).length;
    const decreasing = products.filter((p) => p.avgPrice < p.prevPrice).length;
    const stable = products.filter((p) => p.avgPrice === p.prevPrice).length;
    return {
      totalProducts: products.length,
      totalMarkets: 200,
      increasing,
      decreasing,
      stable,
    };
  }, []);

  const nationalTrendData = useMemo(() => {
    const potato = products.find((p) => p.id === 'potato')!;
    const onion = products.find((p) => p.id === 'onion_local')!;
    const rice = products.find((p) => p.id === 'miniket_rice')!;
    const chicken = products.find((p) => p.id === 'broiler_chicken')!;
    return potato.history.map((pt, i) => ({
      date: pt.date,
      Potato: pt.avgPrice,
      Onion: onion.history[i]?.avgPrice ?? onion.avgPrice,
      Miniket: rice.history[i]?.avgPrice ?? rice.avgPrice,
      Chicken: chicken.history[i]?.avgPrice ?? chicken.avgPrice,
    }));
  }, []);

  const cheapestStaples = useMemo(() => {
    const stapleIds = ['potato', 'onion_local', 'miniket_rice', 'broiler_chicken'];
    return stapleIds.map((pid) => {
      const prod = products.find((p) => p.id === pid)!;
      const recs = marketRecords.filter(
        (r) => r.productId === pid && r.priceType === 'retail' && r.verificationStatus === 'verified'
      );
      const cheapest = recs.reduce((best, cur) => (cur.avgPrice < best.avgPrice ? cur : best), recs[0]);
      const mkt = markets.find((m) => m.id === cheapest?.marketId);
      return { prod, cheapest, mkt };
    });
  }, [marketRecords]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroSearch) params.set('q', heroSearch);
    if (heroLocation.divisionId) params.set('division', heroLocation.divisionId);
    if (heroLocation.marketId) params.set('market', heroLocation.marketId);
    navigate(`/prices?${params.toString()}`);
  };

  return (
    <div className="bg-white pb-12">
      {/* Clean Green & White Hero Banner */}
      <section className="bg-gov-700 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold tracking-wide">
              {lang === 'bn'
                ? 'জাতীয় বাজারদর ও মূল্য স্বচ্ছতা প্ল্যাটফর্ম'
                : 'National Market Price & Transparency Platform'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug">
              {lang === 'bn'
                ? 'আজকের নিত্যপ্রয়োজনীয় পণ্যের বাজারদর'
                : 'Today’s Essential Commodity Market Prices'}
            </h2>
            <p className="text-sm sm:text-base text-gov-100 leading-relaxed">
              {lang === 'bn'
                ? 'সহজে আপনার এলাকার বাজার নির্বাচন করুন, পণ্যের দাম জানুন এবং বিভিন্ন বাজারের দামের তুলনা করুন।'
                : 'Select your market location, check verified daily prices, and compare costs across Bangladesh.'}
            </p>
          </div>

          <form
            onSubmit={handleHeroSearch}
            className="bg-white text-slate-900 rounded-2xl p-5 sm:p-6 shadow-lg border border-gov-200 space-y-4"
          >
            <LocationSelector value={heroLocation} onChange={setHeroLocation} />
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-gov-700 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-base focus:border-gov-700 focus:outline-none focus:ring-2 focus:ring-gov-700/20"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-gov-700 hover:bg-gov-800 text-white font-bold text-sm sm:text-base transition inline-flex items-center justify-center gap-2 shrink-0"
              >
                <Search className="w-4 h-4" />
                {lang === 'bn' ? 'বাজারদর খুঁজুন' : 'Search Prices'}
              </button>
            </div>
          </form>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 space-y-14 mt-10">
        {/* Section 1: Clean 5-Card Market Overview */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t('todaysOverview')}</h2>
            <span className="text-xs font-semibold text-gov-800 bg-gov-50 px-3 py-1 rounded-full border border-gov-200">
              {lang === 'bn' ? 'হালনাগাদ: ২৯ নভেম্বর ২০২৬' : 'Updated: Nov 29, 2026'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 border-l-4 border-l-gov-700 p-5 shadow-sm">
              <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                <span>{t('totalTrackedProducts')}</span>
                <PackageCheck className="w-5 h-5 text-gov-700" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900 mt-2">{fmtNum(stats.totalProducts)}</div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 border-l-4 border-l-gov-700 p-5 shadow-sm">
              <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                <span>{t('totalMonitoredMarkets')}</span>
                <Store className="w-5 h-5 text-gov-700" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900 mt-2">{fmtNum(stats.totalMarkets)}+</div>
            </div>

            <div className="bg-white rounded-2xl border border-red-200 border-l-4 border-l-red-600 p-5 shadow-sm">
              <div className="flex items-center justify-between text-red-700 text-xs font-bold">
                <span>{t('increasingPrices')}</span>
                <TrendingUp className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-3xl font-extrabold text-red-700 mt-2">{fmtNum(stats.increasing)}</div>
            </div>

            <div className="bg-white rounded-2xl border border-emerald-200 border-l-4 border-l-emerald-600 p-5 shadow-sm">
              <div className="flex items-center justify-between text-emerald-700 text-xs font-bold">
                <span>{t('decreasingPrices')}</span>
                <TrendingDown className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-3xl font-extrabold text-emerald-700 mt-2">{fmtNum(stats.decreasing)}</div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 border-l-4 border-l-slate-400 p-5 shadow-sm col-span-2 sm:col-span-1">
              <div className="flex items-center justify-between text-slate-600 text-xs font-bold">
                <span>{t('stablePrices')}</span>
                <Minus className="w-5 h-5 text-slate-500" />
              </div>
              <div className="text-3xl font-extrabold text-slate-800 mt-2">{fmtNum(stats.stable)}</div>
            </div>
          </div>
        </section>

        {/* Section 2: Clean Category Chips */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t('productCategories')}</h2>
            <Link to="/prices" className="text-sm font-bold text-gov-700 hover:underline inline-flex items-center gap-1">
              {lang === 'bn' ? 'সব দেখুন' : 'View All'} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/prices?category=${cat.id}`}
                className="bg-white rounded-xl border border-gov-200 px-4 py-3.5 hover:bg-gov-700 hover:text-white hover:border-gov-700 transition flex items-center gap-3 group shadow-sm"
              >
                <span className="text-2xl shrink-0">{cat.icon}</span>
                <span className="font-semibold text-sm text-slate-900 group-hover:text-white leading-tight">
                  {lang === 'bn' ? cat.nameBn : cat.nameEn}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 3: Essential Commodity Price Cards */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t('essentialPriceTable')}</h2>
              <div className="flex flex-wrap items-center gap-4 mt-1.5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" />
                  {lang === 'bn' ? 'দাম কমেছে (সবুজ)' : 'Price Decreased (Green)'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-red-700">
                  <span className="w-3 h-3 rounded-full bg-red-600 inline-block" />
                  {lang === 'bn' ? 'দাম বেড়েছে (লাল)' : 'Price Increased (Red)'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <span className="w-3 h-3 rounded-full bg-gov-700 inline-block" />
                  {lang === 'bn' ? 'অপরিবর্তিত' : 'Stable'}
                </span>
              </div>
            </div>
            <Link
              to="/prices"
              className="px-4 py-2 rounded-xl border border-gov-700 text-gov-800 hover:bg-gov-50 text-sm font-bold inline-flex items-center gap-1.5"
            >
              {lang === 'bn' ? 'সকল পণ্য' : 'All Products'} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <MarketPriceTable pageSize={9} />
        </section>

        {/* Section 4: Trend Chart + Cheapest Market Finder */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t('priceTrendCharts')}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'bn' ? '৭ দিনের গড় খুচরা মূল্যের গতিবিধি (৳)' : '7-Day National Average Retail Trend (BDT)'}
                </p>
              </div>
              <Link to="/analytics" className="text-xs font-bold text-gov-700 hover:underline">
                {t('navAnalytics')} →
              </Link>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={nationalTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="Potato" stroke="#16a34a" fill="#dcfce7" strokeWidth={2} />
                  <Area type="monotone" dataKey="Onion" stroke="#dc2626" fill="#fee2e2" strokeWidth={2} />
                  <Area type="monotone" dataKey="Miniket" stroke="#006a4e" fill="#d1fae5" strokeWidth={2} />
                  <Area type="monotone" dataKey="Chicken" stroke="#64748b" fill="#f1f5f9" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gov-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-5 h-5 text-gov-700" />
                <h2 className="text-lg font-bold text-slate-900">{t('cheapestMarketFinder')}</h2>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                {lang === 'bn'
                  ? 'আজকের সবচেয়ে কম দামের বাজারসমূহ'
                  : 'Lowest verified retail prices today'}
              </p>
              <div className="space-y-3">
                {cheapestStaples.map(({ prod, cheapest, mkt }) => (
                  <Link
                    key={prod.id}
                    to={`/compare?product=${prod.id}`}
                    className="p-3.5 rounded-xl bg-gov-50/70 border border-gov-200 hover:border-gov-500 flex items-center justify-between gap-2 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{prod.emoji}</span>
                      <div>
                        <div className="font-bold text-sm text-slate-900">
                          {lang === 'bn' ? prod.nameBn : prod.nameEn}
                        </div>
                        <div className="text-xs text-slate-600">
                          {mkt ? (lang === 'bn' ? mkt.nameBn : mkt.nameEn) : ''}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-base text-gov-800">
                        {cheapest ? formatCurrency(cheapest.avgPrice, lang) : '-'}
                      </div>
                      <PriceChangeBadge current={prod.avgPrice} previous={prod.prevPrice} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/compare"
              className="mt-5 w-full py-3 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-sm font-bold text-center inline-flex items-center justify-center gap-2"
            >
              <Scale className="w-4 h-4" />
              {t('comparePrice')}
            </Link>
          </div>
        </section>

        {/* Section 5: Interactive Map */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t('interactiveMap')}</h2>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === 'bn'
                  ? 'বিভাগ ও জেলা নির্বাচন করে বাজারগুলোর অবস্থান ও গড় মূল্য দেখুন'
                  : 'Click any division or market marker to inspect monitoring coverage and prices'}
              </p>
            </div>
            <Link to="/map" className="text-sm font-bold text-gov-700 hover:underline">
              {lang === 'bn' ? 'বড় মানচিত্র' : 'Full Map'} →
            </Link>
          </div>
          <BangladeshMap heightClass="h-[380px]" />
        </section>

        {/* Section 6: Reports, Citizen Reporting & Announcements */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-gov-700" />
                <h3 className="font-bold text-base text-slate-900">{t('dailyGovReports')}</h3>
              </div>
              <ul className="space-y-2.5 text-sm">
                <li className="p-3 rounded-xl bg-gov-50/50 border border-gov-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">
                    {lang === 'bn' ? 'দৈনিক বাজারদর প্রতিবেদন (২৯ নভে)' : 'Daily Market Report (Nov 29)'}
                  </span>
                  <span className="text-xs font-bold text-gov-700">PDF / CSV</span>
                </li>
                <li className="p-3 rounded-xl bg-gov-50/50 border border-gov-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">
                    {lang === 'bn' ? 'সাপ্তাহিক বিভাগীয় তুলনা' : 'Weekly Division Comparison'}
                  </span>
                  <span className="text-xs font-bold text-gov-700">Excel</span>
                </li>
              </ul>
            </div>
            <Link
              to="/reports"
              className="mt-4 py-2.5 rounded-xl border border-gov-700 text-gov-800 hover:bg-gov-50 text-xs font-bold text-center"
            >
              {lang === 'bn' ? 'প্রতিবেদন তৈরি ও ডাউনলোড করুন' : 'Generate & Export Reports'}
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MessageSquarePlus className="w-5 h-5 text-gov-700" />
                <h3 className="font-bold text-base text-slate-900">{t('citizenReporting')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                {lang === 'bn'
                  ? 'আপনার এলাকার বাজারের পণ্যের দাম জানান অথবা অতিরিক্ত দামের বিরুদ্ধে অভিযোগ করুন।'
                  : 'Submit observed local prices or file overpricing complaints. Citizen entries remain unverified until reviewed.'}
              </p>
              <div className="p-3 rounded-xl bg-gov-50 border border-gov-200 text-xs font-semibold text-gov-900">
                {lang === 'bn'
                  ? 'ভোক্তা অধিকার হেল্পলাইন: ১৬১২১'
                  : 'Consumer Rights Helpline: 16121'}
              </div>
            </div>
            <Link
              to="/citizen"
              className="mt-4 py-2.5 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-xs font-bold text-center"
            >
              {lang === 'bn' ? 'তথ্য দিন / অভিযোগ করুন' : 'Open Citizen Portal'}
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Megaphone className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-base text-slate-900">{t('officialAnnouncements')}</h3>
            </div>
            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className="pb-3 border-b border-slate-100 last:border-none last:pb-0">
                  <div className="flex items-center gap-2 mb-1">
                    {ann.priority === 'high' && (
                      <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold">
                        {lang === 'bn' ? 'জরুরি' : 'URGENT'}
                      </span>
                    )}
                    <span className="text-xs text-slate-400">{ann.date}</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    {lang === 'bn' ? ann.titleBn : ann.titleEn}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {lang === 'bn' ? ann.summaryBn : ann.summaryEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
