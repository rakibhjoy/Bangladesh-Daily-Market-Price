import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Menu,
  X,
  Type,
  Scale,
  Info,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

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

  return (
    <>
      {/* Slim Non-Sticky Top Gov Utility & Demo Data Strip */}
      <div className="bg-gov-950 text-emerald-100/90 text-[11px] sm:text-xs py-2 px-4 border-b border-gov-900 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{t('demoBanner')}</span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <span className="text-emerald-200/80">{t('govSubtitle')}</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white bg-gov-800/80 px-2.5 py-0.5 rounded-full">
              <PhoneCall className="w-3 h-3 text-emerald-300" />
              {lang === 'bn' ? 'হেল্পলাইন: ১৬১২১' : 'Helpline: 16121'}
            </span>
          </div>
        </div>
      </div>

      {/* Sleek Single-Row Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.04)] no-print">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Brand Lockup */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="w-10 h-10 rounded-xl bg-gov-700 flex items-center justify-center shadow-sm ring-2 ring-gov-700/15 group-hover:bg-gov-800 transition">
                <div className="w-4 h-4 rounded-full bg-bdred-500 ring-2 ring-white/90" />
              </div>
              <div className="leading-tight">
                <div className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 group-hover:text-gov-700 transition">
                  {lang === 'bn' ? t('siteTitleBn') : t('siteTitle')}
                </div>
                <div className="text-[11px] font-medium text-slate-500 hidden sm:block">
                  {lang === 'bn' ? 'জাতীয় বাজারদর ও মূল্য স্বচ্ছতা' : 'বাংলাদেশ দৈনিক বাজারদর'}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-[13px] font-semibold transition whitespace-nowrap ${
                      isActive
                        ? 'bg-gov-50 text-gov-700'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Large Text / Elderly Mode */}
              <button
                type="button"
                onClick={() => setElderlyMode(!elderlyMode)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  elderlyMode
                    ? 'bg-gov-700 text-white border-gov-700 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
                title={elderlyMode ? t('normalMode') : t('elderlyMode')}
              >
                <Type className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {elderlyMode ? (lang === 'bn' ? 'সাধারণ' : 'Normal') : 'A+'}
                </span>
              </button>

              {/* Language Pill */}
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setLang('bn')}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md transition ${
                    lang === 'bn'
                      ? 'bg-gov-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md transition ${
                    lang === 'en'
                      ? 'bg-gov-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Quick Compare CTA */}
              <Link
                to="/compare"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gov-50 hover:bg-gov-100 text-gov-800 border border-gov-200/80 text-xs font-bold transition"
                title={t('comparePrice')}
              >
                <Scale className="w-3.5 h-3.5 text-gov-700" />
                <span className="tabular-nums">{shoppingBasket.length}</span>
              </Link>

              {/* Mobile / Tablet Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Slide Drawer */}
          {mobileOpen && (
            <div className="xl:hidden py-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-semibold text-center transition ${
                      isActive
                        ? 'bg-gov-700 text-white shadow-sm'
                        : 'text-slate-700 bg-slate-50 hover:bg-slate-100'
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
    </>
  );
};
