import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Scale,
  MapPin,
  PhoneCall,
  MessageSquarePlus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { divisions, markets } from '../data/locations';
import { announcements } from '../data/mockMarketData';
import { formatCurrency, toBanglaDigits } from '../data/i18n';
import { MarketPriceTable } from '../components/market/MarketPriceTable';
import { BangladeshMap } from '../components/map/BangladeshMap';

const CHART_SERIES = [
  { key: 'Miniket', labelEn: 'Miniket Rice', labelBn: 'মিনিকেট চাল', color: '#006a4e' },
  { key: 'Potato', labelEn: 'Potato', labelBn: 'আলু', color: '#16a34a' },
  { key: 'Onion', labelEn: 'Local Onion', labelBn: 'দেশি পেঁয়াজ', color: '#dc2626' },
  { key: 'Chicken', labelEn: 'Broiler Chicken', labelBn: 'ব্রয়লার মুরগি', color: '#0f172a' },
] as const;

export const HomePage: React.FC = () => {
  const { lang, t, marketRecords } = useApp();
  const navigate = useNavigate();

  const [heroDivision, setHeroDivision] = useState('');
  const [heroSearch, setHeroSearch] = useState('');
  const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({
    Miniket: true,
    Potato: true,
    Onion: true,
    Chicken: true,
  });

  const fmtNum = (n: number) => (lang === 'bn' ? toBanglaDigits(n) : String(n));

  const stats = useMemo(() => {
    const increasing = products.filter((p) => p.avgPrice > p.prevPrice).length;
    const decreasing = products.filter((p) => p.avgPrice < p.prevPrice).length;
    const stable = products.filter((p) => p.avgPrice === p.prevPrice).length;
    const total = products.length || 1;
    return {
      totalProducts: products.length,
      totalMarkets: 200,
      increasing,
      decreasing,
      stable,
      incPct: Math.round((increasing / total) * 100),
      decPct: Math.round((decreasing / total) * 100),
      stbPct: Math.max(0, 100 - Math.round((increasing / total) * 100) - Math.round((decreasing / total) * 100)),
    };
  }, []);

  const topMovers = useMemo(() => {
    const sorted = [...products].sort(
      (a, b) => (b.avgPrice - b.prevPrice) / (b.prevPrice || 1) - (a.avgPrice - a.prevPrice) / (a.prevPrice || 1)
    );
    return {
      biggestJump: sorted[0],
      biggestDrop: sorted[sorted.length - 1],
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
      const savings = cheapest ? Math.max(0, prod.avgPrice - cheapest.avgPrice) : 0;
      return { prod, cheapest, mkt, savings };
    });
  }, [marketRecords]);

  const quickLookups = [
    { q: 'Potato', en: 'Potato', bn: 'আলু' },
    { q: 'Onion', en: 'Local Onion', bn: 'পেঁয়াজ' },
    { q: 'Miniket', en: 'Miniket Rice', bn: 'মিনিকেট চাল' },
    { q: 'Chicken', en: 'Broiler Chicken', bn: 'ব্রয়লার মুরগি' },
    { q: 'Soybean', en: 'Soybean Oil', bn: 'সয়াবিন তেল' },
  ];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroSearch.trim()) params.set('q', heroSearch.trim());
    if (heroDivision) params.set('division', heroDivision);
    navigate(`/prices?${params.toString()}`);
  };

  const toggleSeries = (key: string) => {
    setActiveSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!Object.values(next).some(Boolean)) return prev;
      return next;
    });
  };

  return (
    <div className="pb-12">
      {/* Architectural Crisp White Editorial Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Editorial Headline + Grounded Search Shell */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gov-700">
              <span className="w-6 h-[2px] bg-gov-700 inline-block" />
              <span>
                {lang === 'bn'
                  ? 'দৈনিক জাতীয় বাজারদর বুলেটিন • ২৯ নভেম্বর ২০২৬'
                  : 'DAILY NATIONAL MARKET BULLETIN • NOV 29, 2026'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink-950 leading-[1.12]">
              {lang === 'bn' ? (
                <>
                  বাংলাদেশের প্রতিদিনের{' '}
                  <span className="text-gov-700">স্বচ্ছ বাজারদর</span> ও মূল্য তুলনা
                </>
              ) : (
                <>
                  Daily retail &amp; wholesale prices across{' '}
                  <span className="text-gov-700">Bangladesh</span>.
                </>
              )}
            </h1>

            <p className="text-base text-ink-700 leading-relaxed max-w-xl">
              {lang === 'bn'
                ? 'খুচরা ও পাইকারি নিত্যপ্রয়োজনীয় পণ্যের আজকের দাম দেখুন, বাজারভেদে তুলনা করুন এবং আপনার এলাকার সবচেয়ে সাশ্রয়ী বাজার খুঁজে নিন।'
                : 'Track verified daily commodity prices across 8 divisions, compare local markets side-by-side, and monitor 7-day price movements.'}
            </p>

            {/* Grounded Unified Search Shell */}
            <form
              onSubmit={handleHeroSearch}
              className="rounded-xl border-2 border-slate-300 focus-within:border-gov-700 bg-white p-1.5 flex flex-col sm:flex-row gap-1.5 transition-colors max-w-2xl"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-10 pr-3 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:outline-none bg-transparent"
                />
              </div>

              <div className="sm:border-l sm:border-slate-200 sm:pl-1.5 flex items-center">
                <select
                  aria-label={t('division')}
                  value={heroDivision}
                  onChange={(e) => setHeroDivision(e.target.value)}
                  className="w-full sm:w-40 px-3 py-2.5 text-sm font-medium text-ink-700 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="">{t('allDivisions')}</option>
                  {divisions.map((div) => (
                    <option key={div.id} value={div.id}>
                      {lang === 'bn' ? div.nameBn : div.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-gov-700 hover:bg-gov-800 text-white font-bold text-sm transition shrink-0"
              >
                {lang === 'bn' ? 'খুঁজুন' : 'Search'}
              </button>
            </form>

            {/* Clean Typographic Quick Lookups */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-500">
              <span className="font-semibold text-ink-700">
                {lang === 'bn' ? 'দ্রুত খুঁজুন:' : 'Quick lookup:'}
              </span>
              {quickLookups.map((item, idx) => (
                <React.Fragment key={item.q}>
                  {idx > 0 && <span className="text-slate-300">·</span>}
                  <button
                    type="button"
                    onClick={() => navigate(`/prices?q=${encodeURIComponent(item.q)}`)}
                    className="font-medium text-ink-700 hover:text-gov-700 underline decoration-slate-300 hover:decoration-gov-700 underline-offset-4 transition-colors"
                  >
                    {lang === 'bn' ? item.bn : item.en}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Editorial National Market Ledger */}
          <div className="lg:col-span-5">
            <div className="bg-[#f8faf9] rounded-xl border border-slate-200 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-ink-950">
                  {t('todaysOverview')}
                </h2>
                <Link
                  to="/analytics"
                  className="text-xs font-semibold text-gov-700 hover:underline inline-flex items-center gap-1"
                >
                  {t('navAnalytics')} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Coverage Numbers */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-medium text-ink-500">{t('totalTrackedProducts')}</div>
                  <div className="font-display text-3xl font-extrabold text-ink-950 mt-1 tabular-nums">
                    {fmtNum(stats.totalProducts)}
                  </div>
                </div>
                <div className="border-l border-slate-200 pl-4">
                  <div className="text-xs font-medium text-ink-500">{t('totalMonitoredMarkets')}</div>
                  <div className="font-display text-3xl font-extrabold text-gov-700 mt-1 tabular-nums">
                    {fmtNum(stats.totalMarkets)}+
                  </div>
                </div>
              </div>

              {/* Proportional Price Direction Split Bar */}
              <div className="space-y-2.5 pt-1">
                <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-200">
                  <div
                    className="bg-emerald-600 h-full"
                    style={{ width: `${stats.decPct}%` }}
                    title={t('decreasingPrices')}
                  />
                  <div
                    className="bg-red-600 h-full"
                    style={{ width: `${stats.incPct}%` }}
                    title={t('increasingPrices')}
                  />
                  <div
                    className="bg-slate-400 h-full"
                    style={{ width: `${stats.stbPct}%` }}
                    title={t('stablePrices')}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-white rounded-lg border border-slate-200 px-3 py-2">
                    <div className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      {lang === 'bn' ? 'কমেছে' : 'Down'}
                    </div>
                    <div className="font-display text-lg font-extrabold text-emerald-700 mt-0.5 tabular-nums">
                      {fmtNum(stats.decreasing)}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-slate-200 px-3 py-2">
                    <div className="flex items-center gap-1 text-red-700 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-red-600" />
                      {lang === 'bn' ? 'বেড়েছে' : 'Up'}
                    </div>
                    <div className="font-display text-lg font-extrabold text-red-700 mt-0.5 tabular-nums">
                      {fmtNum(stats.increasing)}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-slate-200 px-3 py-2">
                    <div className="flex items-center gap-1 text-ink-500 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      {lang === 'bn' ? 'স্থিতিশীল' : 'Stable'}
                    </div>
                    <div className="font-display text-lg font-extrabold text-ink-900 mt-0.5 tabular-nums">
                      {fmtNum(stats.stable)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Notable Movers Today */}
              <div className="border-t border-slate-200 pt-3.5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  {lang === 'bn' ? 'আজকের উল্লেখযোগ্য পরিবর্তন' : 'Notable Movers Today'}
                </div>
                {topMovers.biggestDrop && (
                  <Link
                    to={`/products/${topMovers.biggestDrop.id}`}
                    className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-600/50 transition"
                  >
                    <span className="font-semibold text-ink-900 truncate">
                      {lang === 'bn' ? topMovers.biggestDrop.nameBn : topMovers.biggestDrop.nameEn}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 tabular-nums shrink-0">
                      <ArrowDownRight className="w-3.5 h-3.5" />
                      {formatCurrency(topMovers.biggestDrop.avgPrice, lang)}
                    </span>
                  </Link>
                )}
                {topMovers.biggestJump && (
                  <Link
                    to={`/products/${topMovers.biggestJump.id}`}
                    className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-white border border-slate-200 hover:border-red-600/50 transition"
                  >
                    <span className="font-semibold text-ink-900 truncate">
                      {lang === 'bn' ? topMovers.biggestJump.nameBn : topMovers.biggestJump.nameEn}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-red-700 tabular-nums shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      {formatCurrency(topMovers.biggestJump.avgPrice, lang)}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <div className="max-w-7xl mx-auto px-4 space-y-16 mt-12">
        {/* Section 1: Essential Commodity Cards with Live Category Rail */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-ink-950 tracking-tight">
                {t('essentialPriceTable')}
              </h2>
              <div className="flex flex-wrap items-center gap-4 mt-1.5 text-xs font-medium text-ink-700">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block" />
                  {lang === 'bn' ? 'দাম কমেছে (সবুজ)' : 'Price Decreased (Green)'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-red-600 inline-block" />
                  {lang === 'bn' ? 'দাম বেড়েছে (লাল)' : 'Price Increased (Red)'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-gov-700 inline-block" />
                  {lang === 'bn' ? 'অপরিবর্তিত' : 'Stable'}
                </span>
              </div>
            </div>

            <Link
              to="/prices"
              className="text-sm font-bold text-gov-700 hover:text-gov-800 inline-flex items-center gap-1 transition"
            >
              {lang === 'bn' ? 'সম্পূর্ণ তালিকা দেখুন' : 'Full Directory'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <MarketPriceTable compact showCategoryRail pageSize={9} />
        </section>

        {/* Section 2: Market Intelligence Split (Interactive Trend Lines + Cheapest Market Leaderboard) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Multi-Commodity Line Chart */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-xl font-extrabold text-ink-950">{t('priceTrendCharts')}</h2>
                <p className="text-xs text-ink-500 mt-1">
                  {lang === 'bn'
                    ? '৭ দিনের জাতীয় গড় খুচরা মূল্য — যেকোনো পণ্য চালু বা বন্ধ করুন'
                    : '7-day national average retail trajectory — toggle commodities below'}
                </p>
              </div>
              <Link
                to="/analytics"
                className="text-xs font-bold text-gov-700 hover:underline inline-flex items-center gap-1"
              >
                {t('navAnalytics')} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Interactive Series Toggle Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {CHART_SERIES.map((s) => {
                const on = activeSeries[s.key];
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => toggleSeries(s.key)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold border transition ${
                      on
                        ? 'bg-white border-slate-300 text-ink-950'
                        : 'bg-slate-50 border-slate-200 text-ink-400 opacity-60'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    {lang === 'bn' ? s.labelBn : s.labelEn}
                  </button>
                );
              })}
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={nationalTrendData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#5e6e67' }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#5e6e67' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `৳${v}`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`৳${value}`, '']}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      boxShadow: '0 4px 16px rgba(11,19,16,0.08)',
                      fontSize: '12px',
                    }}
                  />
                  {CHART_SERIES.map(
                    (s) =>
                      activeSeries[s.key] && (
                        <Line
                          key={s.key}
                          type="monotone"
                          dataKey={s.key}
                          name={lang === 'bn' ? s.labelBn : s.labelEn}
                          stroke={s.color}
                          strokeWidth={2.5}
                          dot={{ r: 3, strokeWidth: 1.5, fill: '#ffffff' }}
                          activeDot={{ r: 5 }}
                        />
                      )
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Ranked Cheapest Market Leaderboard */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-ink-950">
                    {t('cheapestMarketFinder')}
                  </h2>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {lang === 'bn' ? 'সর্বনিম্ন যাচাইকৃত খুচরা দর' : 'Lowest verified retail rates today'}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-200/80">
                {cheapestStaples.map(({ prod, cheapest, mkt, savings }, idx) => (
                  <Link
                    key={prod.id}
                    to={`/compare?product=${prod.id}`}
                    className="py-3.5 flex items-center justify-between gap-3 group first:pt-0"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="font-display text-xs font-extrabold text-ink-400 tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-ink-950 group-hover:text-gov-700 truncate transition-colors">
                          {lang === 'bn' ? prod.nameBn : prod.nameEn}
                        </div>
                        <div className="text-xs text-ink-500 truncate flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-gov-700 shrink-0" />
                          <span className="truncate">
                            {mkt ? (lang === 'bn' ? mkt.nameBn : mkt.nameEn) : ''}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-display font-extrabold text-base text-gov-700 tabular-nums">
                        {cheapest ? formatCurrency(cheapest.avgPrice, lang) : '-'}
                      </div>
                      {savings > 0 ? (
                        <div className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                          {lang === 'bn'
                            ? `সাশ্রয় ৳${toBanglaDigits(savings)}`
                            : `Save ৳${savings}`}
                        </div>
                      ) : (
                        <div className="text-[11px] text-ink-400">
                          {lang === 'bn' ? 'সর্বনিম্ন' : 'Best rate'}
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/compare"
              className="mt-5 w-full py-2.5 rounded-lg bg-gov-700 hover:bg-gov-800 text-white text-sm font-semibold text-center inline-flex items-center justify-center gap-2 transition"
            >
              <Scale className="w-4 h-4" />
              {t('comparePrice')}
            </Link>
          </div>
        </section>

        {/* Section 3: Nationwide Market Coverage Map */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-ink-950 tracking-tight">
                {t('interactiveMap')}
              </h2>
              <p className="text-xs sm:text-sm text-ink-500 mt-1">
                {lang === 'bn'
                  ? 'বিভাগ ও জেলা নির্বাচন করে পর্যবেক্ষিত বাজারগুলোর অবস্থান ও গড় মূল্য দেখুন'
                  : 'Inspect monitored retail & wholesale markets across all 8 divisions of Bangladesh'}
              </p>
            </div>
            <Link
              to="/map"
              className="text-sm font-bold text-gov-700 hover:text-gov-800 inline-flex items-center gap-1 transition"
            >
              {lang === 'bn' ? 'পূর্ণ মানচিত্র' : 'Full Map'} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <BangladeshMap heightClass="h-[380px]" />
        </section>

        {/* Section 4: Asymmetric Civic Bulletin Board & Consumer Rights Anchor */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Official Bulletins + Exportable Reports */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <h3 className="font-display text-lg font-extrabold text-ink-950">
                  {t('officialAnnouncements')}
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                  {lang === 'bn' ? 'বিজ্ঞপ্তি বোর্ড' : 'BULLETIN BOARD'}
                </span>
              </div>

              <div className="divide-y divide-slate-200/80">
                {announcements.map((ann) => (
                  <div key={ann.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5">
                    <div className="sm:w-28 shrink-0 flex items-center sm:flex-col sm:items-start gap-2">
                      <span className="text-xs font-semibold text-ink-500 tabular-nums">{ann.date}</span>
                      {ann.priority === 'high' && (
                        <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                          {lang === 'bn' ? 'জরুরি' : 'URGENT'}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-ink-950 leading-snug">
                        {lang === 'bn' ? ann.titleBn : ann.titleEn}
                      </h4>
                      <p className="text-xs text-ink-500 mt-1 leading-relaxed">
                        {lang === 'bn' ? ann.summaryBn : ann.summaryEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Integrated Daily Report Download Bar */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm">
                <FileText className="w-4 h-4 text-gov-700 shrink-0" />
                <span className="font-bold text-ink-950">{t('dailyGovReports')}</span>
                <span className="text-xs text-ink-500 hidden sm:inline">• CSV, Excel, PDF</span>
              </div>
              <Link
                to="/reports"
                className="px-4 py-2 rounded-lg border border-slate-300 hover:border-gov-700 text-xs font-bold text-ink-900 hover:text-gov-700 transition inline-flex items-center gap-1.5"
              >
                {lang === 'bn' ? 'প্রতিবেদন ডাউনলোড করুন' : 'Export Reports'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Authoritative Green Public Service Anchor */}
          <div className="lg:col-span-5 bg-gov-700 text-white rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gov-100">
                <MessageSquarePlus className="w-4 h-4" />
                <span>{t('citizenReporting')}</span>
              </div>

              <h3 className="font-display text-2xl font-extrabold leading-snug">
                {lang === 'bn'
                  ? 'অতিরিক্ত দাম দেখছেন? সরাসরি জানান।'
                  : 'Spot overpricing in your local market?'}
              </h3>

              <p className="text-sm text-gov-100 leading-relaxed">
                {lang === 'bn'
                  ? 'আপনার এলাকার বাজারের পণ্যের দাম জমা দিন বা ভোক্তা অধিকার সংরক্ষণে অভিযোগ দায়ের করুন। প্রতিটি অভিযোগ ট্র্যাকিং নম্বরসহ পর্যালোচনা করা হয়।'
                  : 'Submit observed local prices or file an overcharging report with a tracking ID. Citizen entries remain clearly marked unverified until reviewed.'}
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-lg bg-gov-800 border border-gov-600/60 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-gov-100">
                  <PhoneCall className="w-4 h-4 text-white shrink-0" />
                  <span>{lang === 'bn' ? 'জাতীয় ভোক্তা অধিকার হেল্পলাইন' : 'Consumer Rights Helpline'}</span>
                </div>
                <span className="font-display text-lg font-extrabold text-white tabular-nums">
                  {lang === 'bn' ? '১৬১২১' : '16121'}
                </span>
              </div>

              <Link
                to="/citizen"
                className="w-full py-3 px-4 rounded-lg bg-white hover:bg-gov-50 text-gov-800 font-bold text-sm text-center inline-flex items-center justify-center gap-2 transition"
              >
                {lang === 'bn' ? 'নাগরিক পোর্টালে প্রবেশ করুন' : 'Open Citizen Portal'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
