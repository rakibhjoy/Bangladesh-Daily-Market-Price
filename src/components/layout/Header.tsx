import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Globe,
  Menu,
  X,
  ShieldCheck,
  Type,
  ShoppingBasket,
  AlertTriangle,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Header: React.FC = () => {
  const { lang, setLang, t, elderlyMode, setElderlyMode, shoppingBasket, currentRole } = useApp();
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
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm no-print">
      {/* Demo / Data Integrity Notice Bar */}
      <div className="bg-gov-50 border-b border-gov-200 text-gov-900 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <AlertTriangle className="w-4 h-4 text-gov-700 shrink-0" />
            <span>{t('demoBanner')}</span>
          </div>
          <span className="hidden md:inline-flex items-center gap-1.5 font-bold text-gov-800 shrink-0">
            <PhoneCall className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'হেল্পলাইন: ১৬১২১' : 'Helpline: 16121'}
          </span>
        </div>
      </div>

      {/* Top Official Gov Bar */}
      <div className="bg-gov-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            {/* Bangladesh National Emblem-Inspired Crest */}
            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-sm border-2 border-gov-200 shrink-0">
              <div className="w-6 h-6 rounded-full bg-bdred-500 flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">BD</span>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight leading-tight">
                  {t('siteTitle')}
                </h1>
                <span className="text-xs sm:text-sm font-medium text-gov-100">
                  ({t('siteTitleBn')})
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-gov-100/90">{t('govSubtitle')}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {/* Elderly / Large Text Accessibility Toggle */}
            <button
              type="button"
              onClick={() => setElderlyMode(!elderlyMode)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                elderlyMode
                  ? 'bg-white text-gov-800 border-white'
                  : 'bg-gov-800/70 text-white border-gov-600 hover:bg-gov-800'
              }`}
              title={elderlyMode ? t('normalMode') : t('elderlyMode')}
            >
              <Type className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{elderlyMode ? t('normalMode') : t('elderlyMode')}</span>
            </button>

            {/* Language Selector */}
            <div className="inline-flex rounded-lg bg-gov-800/80 p-0.5 border border-gov-600">
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition ${
                  lang === 'bn' ? 'bg-white text-gov-800 shadow-sm' : 'text-gov-100 hover:text-white'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition flex items-center gap-1 ${
                  lang === 'en' ? 'bg-white text-gov-800 shadow-sm' : 'text-gov-100 hover:text-white'
                }`}
              >
                <Globe className="w-3 h-3" />
                EN
              </button>
            </div>

            {/* Shopping Basket Quick Link */}
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gov-800/70 hover:bg-gov-800 border border-gov-600 text-xs font-medium"
            >
              <ShoppingBasket className="w-3.5 h-3.5" />
              <span>{shoppingBasket.length}</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5 rounded-lg bg-gov-800 text-white"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="hidden lg:flex items-center justify-between h-11">
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-md text-sm font-medium transition ${
                      isActive
                        ? 'bg-gov-50 text-gov-700 font-semibold border border-gov-200'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-gov-700" />
              <span>
                {lang === 'bn' ? 'ভূমিকা:' : 'Role:'}{' '}
                <strong className="text-gov-800 uppercase">{currentRole.replace('_', ' ')}</strong>
              </span>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="lg:hidden py-3 space-y-1 border-t border-slate-100">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-sm font-medium ${
                      isActive ? 'bg-gov-50 text-gov-700 font-semibold' : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

