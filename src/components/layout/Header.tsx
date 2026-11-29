import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Type, Scale, PhoneCall, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import { formatCurrency, toBanglaDigits } from '../../data/i18n';

const TICKER_IDS = [
  'miniket_rice',
  'potato',
  'onion_local',
  'broiler_chicken',
  'soybean_oil',
  'beef',
  'lentils',
];

export const Header: React.FC = () => {
  const { lang, setLang, t, elderlyMode, setElderlyMode, shoppingBasket } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('navHome') },
    { to: '/prices', label: t('navPrices') },
    { to: '/compare', label: t('navCompare') },
    { to: '/analytics', label: t('navAnalytics') },
    { to: '/map', label: t('navMap') },
    { to: '/reports', label: t('navReports') },
    { to: '/citizen', label: t('navCitizen') },
    { to: '/admin', label: t('navAdmin') },
  ];

  const tickerItems = TICKER_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      {/* Top 3px Official Green Accent + Minimal Civic Notice Strip (Non-Sticky) */}
      <div className="border-t-[3px] border-gov-700 bg-[#f1f4f2] border-b border-slate-200/90 text-[11px] text-ink-700 no-print">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-block px-1.5 py-0.5 rounded bg-gov-700 text-white font-bold text-[10px] uppercase tracking-wider shrink-0">
              {lang === 'bn' ? 'ডেমো' : 'DEMO'}
            </span>
            <span className="truncate font-medium">{t('demoBanner')}</span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-ink-700">
            <span>{t('govSubtitle')}</span>
            <span className="text-slate-300">|</span>
            <span className="inline-flex items-center gap-1 font-bold text-gov-800">
              <PhoneCall className="w-3 h-3" />
              {lang === 'bn' ? 'হেল্পলাইন ১৬১২১' : 'Helpline 16121'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Editorial Masthead */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Minimalist Bespoke Brand Emblem */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
                aria-hidden="true"
              >
                <rect width="36" height="36" rx="8" fill="#006a4e" />
                <circle cx="16.5" cy="18" r="7.5" fill="#da291c" />
                <path
                  d="M24 11V25"
                  stroke="#ffffff"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M27.5 14.5V25"
                  stroke="#ffffff"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="leading-tight">
                <div className="font-display text-[15px] sm:text-base font-extrabold tracking-tight text-ink-950 group-hover:text-gov-700 transition-colors">
                  {lang === 'bn' ? t('siteTitleBn') : t('siteTitle')}
                </div>
                <div className="text-[11px] font-medium text-ink-500 hidden sm:block">
                  {lang === 'bn' ? 'Bangladesh Daily Market Price' : 'বাংলাদেশ দৈনিক বাজারদর'}
                </div>
              </div>
            </Link>

            {/* Underlined Architectural Navigation */}
            <nav className="hidden xl:flex items-center h-full gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `h-full inline-flex items-center px-3 text-[13px] font-semibold border-b-2 transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-gov-700 text-gov-700'
                        : 'border-transparent text-ink-700 hover:text-ink-950 hover:border-slate-300'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Crisp Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setElderlyMode(!elderlyMode)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold border transition ${
                  elderlyMode
                    ? 'bg-gov-700 text-white border-gov-700'
                    : 'bg-white text-ink-700 border-slate-300 hover:border-ink-950'
                }`}
                title={elderlyMode ? t('normalMode') : t('elderlyMode')}
              >
                <Type className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{elderlyMode ? (lang === 'bn' ? 'সাধারণ' : 'Normal') : 'A+'}</span>
              </button>

              <div className="inline-flex rounded-md border border-slate-300 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setLang('bn')}
                  className={`px-2.5 py-1.5 text-xs font-bold transition ${
                    lang === 'bn' ? 'bg-gov-700 text-white' : 'text-ink-700 hover:bg-slate-50'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1.5 text-xs font-bold border-l border-slate-300 transition ${
                    lang === 'en' ? 'bg-gov-700 text-white' : 'text-ink-700 hover:bg-slate-50'
                  }`}
                >
                  EN
                </button>
              </div>

              <Link
                to="/compare"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gov-700 hover:bg-gov-800 text-white text-xs font-semibold transition"
                title={t('comparePrice')}
              >
                <Scale className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t('comparePrice')}</span>
                <span className="px-1.5 py-0.5 rounded bg-white/15 text-[10px] font-bold tabular-nums">
                  {shoppingBasket.length}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded-md border border-slate-300 text-ink-900 hover:bg-slate-50"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="xl:hidden py-3 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-semibold text-center border transition ${
                      isActive
                        ? 'bg-gov-700 text-white border-gov-700'
                        : 'text-ink-700 bg-white border-slate-200 hover:border-gov-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Editorial Staple Benchmark Ticker Strip */}
      <div className="bg-white border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar py-2 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gov-700 shrink-0 pr-3 border-r border-slate-200">
              {lang === 'bn' ? 'জাতীয় সূচক' : 'BENCHMARKS'}
            </span>
            {tickerItems.map((item) => {
              if (!item) return null;
              const diff = item.avgPrice - item.prevPrice;
              const pct = item.prevPrice > 0 ? Math.abs((diff / item.prevPrice) * 100).toFixed(1) : '0.0';
              const fmtPct = lang === 'bn' ? toBanglaDigits(pct) : pct;
              return (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="inline-flex items-center gap-2 shrink-0 hover:text-gov-700 transition-colors group"
                >
                  <span className="font-semibold text-ink-900 group-hover:text-gov-700">
                    {lang === 'bn' ? item.nameBn : item.nameEn}
                  </span>
                  <span className="font-bold text-ink-950 tabular-nums">
                    {formatCurrency(item.avgPrice, lang)}
                  </span>
                  {diff > 0 ? (
                    <span className="inline-flex items-center text-[11px] font-bold text-red-600 tabular-nums">
                      <ArrowUpRight className="w-3 h-3" />+{fmtPct}%
                    </span>
                  ) : diff < 0 ? (
                    <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 tabular-nums">
                      <ArrowDownRight className="w-3 h-3" />-{fmtPct}%
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-[11px] font-medium text-ink-400">
                      <Minus className="w-3 h-3" />
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
