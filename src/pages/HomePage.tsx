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
  MapPin,
  LayoutGrid,
  PhoneCall,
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
import { divisions, markets } from '../data/locations';
import { announcements } from '../data/mockMarketData';
import { formatCurrency, toBanglaDigits } from '../data/i18n';
import { MarketPriceTable } from '../components/market/MarketPriceTable';
import { BangladeshMap } from '../components/map/BangladeshMap';
import { PriceChangeBadge } from '../components/ui/Badges';

export const HomePage: React.FC = () => {
  const { lang, t, marketRecords } = useApp();
  const navigate = useNavigate();

  const [heroDivision, setHeroDivision] = useState('');
  const [heroMarket, setHeroMarket] = useState('');
  const [heroSearch, setHeroSearch] = useState('');

  const fmtNum = (n: number) => (lang === 'bn' ? toBanglaDigits(n) : String(n));

  const heroMarkets = useMemo(
    () => (heroDivision ? markets.filter((m) => m.divisionId === heroDivision) : markets),
    [heroDivision]
  );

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

  const quickTags = [
    { q: 'Potato', labelEn: '🥔 Potato', labelBn: '🥔 আলু' },
    { q: 'Onion', labelEn: '🧅 Onion', labelBn: '🧅 পেঁয়াজ' },
    { q: 'Miniket', labelEn: '🌾 Miniket Rice', labelBn: '🌾 মিনিকেট চাল' },
    { q: 'Chicken', labelEn: '🍗 Broiler Chicken', labelBn: '🍗 ব্রয়লার মুরগি' },
    { q: 'Soybean', labelEn: '🛢️ Soybean Oil', labelBn: '🛢️ সয়াবিন তেল' },
  ];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroSearch.trim()) params.set('q', heroSearch.trim());
    if (heroDivision) params.set('division', heroDivision);
    if (heroMarket) params.set('market', heroMarket);
    navigate(`/prices?${params.toString()}`);
  };

  return (
    <div className="pb-10">
      {/* Premium Editorial Emerald Hero */}
      <section className="relative bg-gradient-to-br from-gov-950 via-gov-800 to-gov-700 text-white pt-10 pb-20 sm:pt-14 sm:pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Headline & Quick Searches */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-semibold text-emerald-100">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {lang === 'bn'
                ? 'ডেমো পোর্টাল • হালনাগাদ: ২৯ নভেম্বর ২০২৬'
                : 'Demo Portal • Updated Nov 29, 2026'}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              {lang === 'bn'
                ? 'আজকের নিত্যপ্রয়োজনীয় পণ্যের স্বচ্ছ বাজারদর'
                : 'Transparent Daily Market Prices Across Bangladesh'}
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed max-w-2xl">
              {lang === 'bn'
                ? 'খুচরা ও পাইকারি বাজারদর জানুন, বিভিন্ন বাজারের দাম তুলনা করুন এবং সহজেই আপনার এলাকার সবচেয়ে সাশ্রয়ী বাজার খুঁজে নিন।'
                : 'Check daily retail and wholesale commodity rates, compare markets side-by-side, and discover the most affordable market near you.'}
            </p>

            {/* Quick Popular Searches */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-emerald-200/80 mr-1">
                {lang === 'bn' ? 'জনপ্রিয়:' : 'Popular:'}
              </span>
              {quickTags.map((tag) => (
                <button
                  key={tag.q}
                  type="button"
                  onClick={() => navigate(`/prices?q=${encodeURIComponent(tag.q)}`)}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition"
                >
                  {lang === 'bn' ? tag.labelBn : tag.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Today's Market Pulse Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold tracking-wide uppercase text-emerald-100">
                  {t('todaysOverview')}
                </h2>
                <Link
                  to="/analytics"
                  className="text-xs font-semibold text-emerald-200 hover:text-white inline-flex items-center gap-1 transition"
                >
                  {t('navAnalytics')} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Top 2 National Coverage Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 border border-white/10 p-3.5">
                  <div className="flex items-center justify-between text-emerald-200 text-xs font-medium">
                    <span>{t('totalTrackedProducts')}</span>
                    <PackageCheck className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tabular-nums">
                    {fmtNum(stats.totalProducts)}
                  </div>
                </div>

                <div className="rounded-xl bg-white/10 border border-white/10 p-3.5">
                  <div className="flex items-center justify-between text-emerald-200 text-xs font-medium">
                    <span>{t('totalMonitoredMarkets')}</span>
                    <Store className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tabular-nums">
                    {fmtNum(stats.totalMarkets)}+
                  </div>
                </div>
              </div>

              {/* Bottom 3 Movement Pills: Red Up / Green Down / Stable */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-red-500/20 border border-red-400/30 p-3 text-center">
                  <div className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-red-200">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {lang === 'bn' ? 'বেড়েছে' : 'Up'}
                  </div>
                  <div className="text-xl font-extrabold text-white mt-0.5 tabular-nums">
                    {fmtNum(stats.increasing)}
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-500/25 border border-emerald-400/35 p-3 text-center">
                  <div className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-200">
                    <TrendingDown className="w-3.5 h-3.5" />
                    {lang === 'bn' ? 'কমেছে' : 'Down'}
                  </div>
                  <div className="text-xl font-extrabold text-white mt-0.5 tabular-nums">
                    {fmtNum(stats.decreasing)}
                  </div>
                </div>

                <div className="rounded-xl bg-white/10 border border-white/15 p-3 text-center">
                  <div className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-100">
                    <Minus className="w-3.5 h-3.5" />
                    {lang === 'bn' ? 'স্থিতিশীল' : 'Stable'}
                  </div>
                  <div className="text-xl font-extrabold text-white mt-0.5 tabular-nums">
                    {fmtNum(stats.stable)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Unified Search Bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <form
          onSubmit={handleHeroSearch}
          className="bg-white rounded-2xl p-3 sm:p-4 shadow-float border border-slate-200/80 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
        >
          <div className="relative md:col-span-5">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-gov-700 focus:outline-none focus:ring-4 focus:ring-gov-700/10 transition"
            />
          </div>

          <div className="relative md:col-span-3">
            <MapPin className="w-4 h-4 text-gov-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label={t('division')}
              value={heroDivision}
              onChange={(e) => {
                setHeroDivision(e.target.value);
                setHeroMarket('');
              }}
              className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm font-medium text-slate-800 focus:border-gov-700 focus:outline-none focus:ring-4 focus:ring-gov-700/10 transition"
            >
              <option value="">{t('allDivisions')}</option>
              {divisions.map((div) => (
                <option key={div.id} value={div.id}>
                  {lang === 'bn' ? div.nameBn : div.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label={t('market')}
              value={heroMarket}
              onChange={(e) => setHeroMarket(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm font-medium text-slate-800 focus:border-gov-700 focus:outline-none focus:ring-4 focus:ring-gov-700/10 transition"
            >
              <option value="">{t('allMarkets')}</option>
              {heroMarkets.map((mkt) => (
                <option key={mkt.id} value={mkt.id}>
                  {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="md:col-span-2 py-3 px-5 rounded-xl bg-gov-700 hover:bg-gov-800 text-white font-bold text-sm shadow-sm transition inline-flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            {lang === 'bn' ? 'খুঁজুন' : 'Search'}
          </button>
        </form>
      </div>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 space-y-16 mt-14">
        {/* Section 1: Symmetrical 12-Tile Category Grid */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gov-700">
                {lang === 'bn' ? 'দ্রুত ব্রাউজ' : 'Browse by Category'}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                {t('productCategories')}
              </h2>
            </div>
            <Link
              to="/prices"
              className="text-sm font-semibold text-gov-700 hover:text-gov-800 inline-flex items-center gap-1 transition"
            >
              {lang === 'bn' ? 'সব পণ্য দেখুন' : 'Explore All'} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/prices?category=${cat.id}`}
                className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card hover:shadow-card-hover hover:border-gov-600/40 hover:-translate-y-0.5 transition-all flex flex-col items-start gap-3 group"
              >
                <span className="w-11 h-11 rounded-xl bg-gov-50 group-hover:bg-gov-700 flex items-center justify-center text-2xl transition-colors">
                  {cat.icon}
                </span>
                <span className="font-bold text-sm text-slate-800 group-hover:text-gov-700 leading-snug transition-colors">
                  {lang === 'bn' ? cat.nameBn : cat.nameEn}
                </span>
              </Link>
            ))}

            {/* 12th Symmetrical Tile: View All */}
            <Link
              to="/prices"
              className="bg-gov-700 hover:bg-gov-800 text-white rounded-2xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all flex flex-col items-start justify-between gap-3"
            >
              <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                <LayoutGrid className="w-5 h-5 text-white" />
              </span>
              <span className="font-bold text-sm leading-snug inline-flex items-center gap-1">
                {lang === 'bn' ? 'সকল শ্রেণি' : 'All Categories'}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </section>

        {/* Section 2: Essential Commodity Price Cards */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gov-700">
                {lang === 'bn' ? 'দৈনিক বাজার তালিকা' : 'Daily Commodity Directory'}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                {t('essentialPriceTable')}
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  {lang === 'bn' ? 'দাম কমেছে (সবুজ)' : 'Decreased (Green)'}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-red-800 border border-red-200/70 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-red-600" />
                  {lang === 'bn' ? 'দাম বেড়েছে (লাল)' : 'Increased (Red)'}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-gov-700" />
                  {lang === 'bn' ? 'অপরিবর্তিত' : 'Stable'}
                </span>
              </div>
            </div>

            <Link
              to="/prices"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-gov-700 hover:text-gov-700 text-slate-800 text-sm font-semibold shadow-sm inline-flex items-center gap-1.5 transition"
            >
              {lang === 'bn' ? 'সব পণ্য দেখুন' : 'View All Products'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <MarketPriceTable compact pageSize={9} />
        </section>

        {/* Section 3: Price Trend Chart + Cheapest Market Finder */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gov-700">
                  {lang === 'bn' ? 'বাজার বিশ্লেষণ' : 'Market Analytics'}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{t('priceTrendCharts')}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'bn'
                    ? '৭ দিনের গড় খুচরা মূল্যের গতিবিধি (৳)'
                    : '7-day national average retail price movement (BDT)'}
                </p>
              </div>
              <Link
                to="/analytics"
                className="px-3.5 py-2 rounded-xl bg-gov-50 hover:bg-gov-100 text-gov-800 text-xs font-bold inline-flex items-center gap-1 transition"
              >
                {t('navAnalytics')} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={nationalTrendData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradMiniket" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#006a4e" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#006a4e" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradOnion" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#dc2626" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradPotato" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradChicken" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.16} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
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
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                  <Area type="monotone" dataKey="Chicken" stroke="#0284c7" fill="url(#gradChicken)" strokeWidth={2.2} />
                  <Area type="monotone" dataKey="Onion" stroke="#dc2626" fill="url(#gradOnion)" strokeWidth={2.2} />
                  <Area type="monotone" dataKey="Miniket" stroke="#006a4e" fill="url(#gradMiniket)" strokeWidth={2.2} />
                  <Area type="monotone" dataKey="Potato" stroke="#16a34a" fill="url(#gradPotato)" strokeWidth={2.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cheapest Market Finder */}
          <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-8 h-8 rounded-xl bg-gov-50 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-gov-700" />
                </span>
                <h2 className="text-lg font-extrabold text-slate-900">{t('cheapestMarketFinder')}</h2>
              </div>
              <p className="text-xs text-slate-500 mb-5">
                {lang === 'bn'
                  ? 'আজকের যাচাইকৃত সবচেয়ে কম দামের বাজারসমূহ'
                  : 'Lowest verified retail rates found today'}
              </p>

              <div className="space-y-3">
                {cheapestStaples.map(({ prod, cheapest, mkt }) => (
                  <Link
                    key={prod.id}
                    to={`/compare?product=${prod.id}`}
                    className="p-3.5 rounded-xl bg-slate-50/80 hover:bg-gov-50/70 border border-slate-200/70 hover:border-gov-300 flex items-center justify-between gap-3 transition group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-xl shrink-0">
                        {prod.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 group-hover:text-gov-700 truncate transition-colors">
                          {lang === 'bn' ? prod.nameBn : prod.nameEn}
                        </div>
                        <div className="text-xs text-slate-500 truncate flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-gov-700 shrink-0" />
                          <span className="truncate">
                            {mkt ? (lang === 'bn' ? mkt.nameBn : mkt.nameEn) : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0 space-y-1">
                      <div className="font-extrabold text-base text-gov-800 tabular-nums">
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
              className="mt-5 w-full py-3 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-sm font-bold text-center inline-flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Scale className="w-4 h-4" />
              {t('comparePrice')}
            </Link>
          </div>
        </section>

        {/* Section 4: Interactive Map */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gov-700">
                {lang === 'bn' ? 'দেশব্যাপী পর্যবেক্ষণ' : 'Nationwide Coverage'}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                {t('interactiveMap')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {lang === 'bn'
                  ? 'বিভাগ ও জেলা নির্বাচন করে বাজারগুলোর অবস্থান ও গড় মূল্য দেখুন'
                  : 'Select a division or click any market pin to inspect coverage and sample prices'}
              </p>
            </div>
            <Link
              to="/map"
              className="text-sm font-semibold text-gov-700 hover:text-gov-800 inline-flex items-center gap-1 transition"
            >
              {lang === 'bn' ? 'বড় মানচিত্র দেখুন' : 'Open Full Map'} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <BangladeshMap heightClass="h-[400px]" />
        </section>

        {/* Section 5: Reports, Citizen Reporting & Official Announcements */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Daily Reports */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gov-50 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-gov-700" />
                </span>
                <div>
                  <h3 className="font-bold text-base text-slate-900">{t('dailyGovReports')}</h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn' ? 'ডাউনলোডযোগ্য প্রতিবেদন' : 'Exportable datasets'}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                <li className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/60 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">
                    {lang === 'bn' ? 'দৈনিক বাজারদর প্রতিবেদন (২৯ নভে)' : 'Daily Market Report (Nov 29)'}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gov-50 text-[11px] font-bold text-gov-700 shrink-0">
                    PDF / CSV
                  </span>
                </li>
                <li className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/60 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">
                    {lang === 'bn' ? 'সাপ্তাহিক বিভাগীয় তুলনা' : 'Weekly Division Comparison'}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gov-50 text-[11px] font-bold text-gov-700 shrink-0">
                    Excel
                  </span>
                </li>
              </ul>
            </div>

            <Link
              to="/reports"
              className="py-2.5 px-4 rounded-xl border border-slate-200 hover:border-gov-700 hover:bg-gov-50 text-slate-800 hover:text-gov-800 text-xs font-bold text-center transition"
            >
              {lang === 'bn' ? 'প্রতিবেদন তৈরি ও ডাউনলোড করুন' : 'Generate & Export Reports'}
            </Link>
          </div>

          {/* Citizen Portal */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gov-50 flex items-center justify-center shrink-0">
                  <MessageSquarePlus className="w-5 h-5 text-gov-700" />
                </span>
                <div>
                  <h3 className="font-bold text-base text-slate-900">{t('citizenReporting')}</h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn' ? 'জনঅংশগ্রহণ ও অভিযোগ' : 'Public participation'}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'bn'
                  ? 'আপনার এলাকার বাজারের পণ্যের দাম জানান অথবা অতিরিক্ত দামের বিরুদ্ধে অভিযোগ করুন। যাচাইয়ের পর তথ্য হালনাগাদ করা হয়।'
                  : 'Submit observed local prices or file overpricing complaints. Citizen submissions remain unverified until reviewed.'}
              </p>

              <div className="p-3.5 rounded-xl bg-gov-50/80 border border-gov-200/70 flex items-center gap-2.5 text-xs font-bold text-gov-900">
                <PhoneCall className="w-4 h-4 text-gov-700 shrink-0" />
                <span>
                  {lang === 'bn' ? 'ভোক্তা অধিকার হেল্পলাইন: ১৬১২১' : 'Consumer Rights Helpline: 16121'}
                </span>
              </div>
            </div>

            <Link
              to="/citizen"
              className="py-2.5 px-4 rounded-xl bg-gov-700 hover:bg-gov-800 text-white text-xs font-bold text-center shadow-sm transition"
            >
              {lang === 'bn' ? 'নাগরিক পোর্টালে যান' : 'Open Citizen Portal'}
            </Link>
          </div>

          {/* Official Announcements */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                <Megaphone className="w-5 h-5 text-red-600" />
              </span>
              <div>
                <h3 className="font-bold text-base text-slate-900">{t('officialAnnouncements')}</h3>
                <p className="text-xs text-slate-500">
                  {lang === 'bn' ? 'সর্বশেষ বিজ্ঞপ্তি' : 'Latest notices'}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {announcements.map((ann) => (
                <div key={ann.id} className="pb-3.5 border-b border-slate-100 last:border-none last:pb-0">
                  <div className="flex items-center gap-2 mb-1">
                    {ann.priority === 'high' && (
                      <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold">
                        {lang === 'bn' ? 'জরুরি' : 'URGENT'}
                      </span>
                    )}
                    <span className="text-[11px] font-medium text-slate-400">{ann.date}</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                    {lang === 'bn' ? ann.titleBn : ann.titleEn}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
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
