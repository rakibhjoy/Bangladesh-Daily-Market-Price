import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, ExternalLink, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { lang, t } = useApp();

  return (
    <footer className="bg-gov-950 text-emerald-100/80 mt-20 border-t border-gov-900 no-print">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Mission */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gov-700 flex items-center justify-center ring-2 ring-emerald-400/20 shrink-0">
              <div className="w-4 h-4 rounded-full bg-bdred-500 ring-2 ring-white/90" />
            </div>
            <div>
              <h3 className="text-white font-extrabold text-base tracking-tight">
                {lang === 'bn' ? t('siteTitleBn') : t('siteTitle')}
              </h3>
              <p className="text-xs text-emerald-300/80">{t('govInfo')}</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-emerald-100/75 max-w-md">
            {lang === 'bn'
              ? 'সারা বাংলাদেশের খুচরা ও পাইকারি নিত্যপ্রয়োজনীয় পণ্যের দৈনিক বাজারদর, মূল্য বিশ্লেষণ এবং ভোক্তা অধিকার স্বচ্ছতা নিশ্চিত করার জন্য একটি আধুনিক ডিজিটাল জনসেবা প্ল্যাটফর্ম।'
              : 'A national digital public-service platform designed to bring price transparency for essential commodities across retail and wholesale markets in Bangladesh.'}
          </p>

          <div className="p-3.5 rounded-xl bg-gov-900/80 border border-gov-800 text-xs text-emerald-100/90 flex items-start gap-2.5 max-w-md">
            <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">
                {lang === 'bn' ? 'তথ্যের স্বচ্ছতা নোট:' : 'Data Integrity Notice:'}
              </strong>{' '}
              {t('demoBanner')}
            </span>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="md:col-span-3">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
            {lang === 'bn' ? 'দ্রুত লিংক' : 'Platform'}
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/prices" className="hover:text-white transition">
                {t('navPrices')}
              </Link>
            </li>
            <li>
              <Link to="/compare" className="hover:text-white transition">
                {t('navCompare')}
              </Link>
            </li>
            <li>
              <Link to="/analytics" className="hover:text-white transition">
                {t('navAnalytics')}
              </Link>
            </li>
            <li>
              <Link to="/map" className="hover:text-white transition">
                {t('navMap')}
              </Link>
            </li>
            <li>
              <Link to="/reports" className="hover:text-white transition">
                {t('navReports')}
              </Link>
            </li>
            <li>
              <Link to="/citizen" className="hover:text-white transition">
                {t('navCitizen')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Governance & Contact */}
        <div className="md:col-span-4">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
            {lang === 'bn' ? 'যোগাযোগ ও নীতিমালা' : 'Governance & Support'}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gov-900 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-emerald-400" />
              </span>
              <span className="text-white font-semibold">{t('contact')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gov-900 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-emerald-400" />
              </span>
              <span>support@bazardor-demo.gov.bd</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gov-900 flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4 text-emerald-400" />
              </span>
              <span>{t('privacyPolicy')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gov-900 flex items-center justify-center shrink-0">
                <ExternalLink className="w-4 h-4 text-emerald-400" />
              </span>
              <span>
                {t('accessibility')} • {t('disclaimer')}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gov-900 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-200/60">
          <span>{t('copyright')}</span>
          <span>
            {lang === 'bn'
              ? 'সবুজ ও সাদা ডিজিটাল জনসেবা ইন্টারফেস'
              : 'Public Price Transparency Initiative • Demo Frontend'}
          </span>
        </div>
      </div>
    </footer>
  );
};
