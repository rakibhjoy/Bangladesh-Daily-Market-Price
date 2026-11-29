import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Shield, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { lang, t } = useApp();

  return (
    <footer className="bg-white border-t-2 border-gov-700 mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#006a4e" />
              <circle cx="16.5" cy="18" r="7.5" fill="#da291c" />
            </svg>
            <div>
              <h3 className="font-display text-ink-950 font-extrabold text-base tracking-tight">
                {lang === 'bn' ? t('siteTitleBn') : t('siteTitle')}
              </h3>
              <p className="text-xs text-ink-500">{t('govInfo')}</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-ink-700 max-w-md">
            {lang === 'bn'
              ? 'সারা বাংলাদেশের খুচরা ও পাইকারি নিত্যপ্রয়োজনীয় পণ্যের দৈনিক বাজারদর, মূল্য বিশ্লেষণ এবং ভোক্তা অধিকার স্বচ্ছতা নিশ্চিত করার জন্য একটি আধুনিক ডিজিটাল জনসেবা প্ল্যাটফর্ম।'
              : 'A national digital public-service platform designed for retail and wholesale commodity price transparency across Bangladesh.'}
          </p>

          <div className="p-3.5 rounded-lg bg-[#f4f7f5] border-l-[3px] border-l-gov-700 border border-slate-200 text-xs text-ink-700 max-w-md">
            <strong className="text-ink-950">
              {lang === 'bn' ? 'তথ্যের স্বচ্ছতা নোট:' : 'Data Integrity Notice:'}
            </strong>{' '}
            {t('demoBanner')}
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-ink-950 font-bold text-xs uppercase tracking-widest mb-4">
            {lang === 'bn' ? 'বিভাগসমূহ' : 'Directory'}
          </h4>
          <ul className="space-y-2.5 text-sm text-ink-700">
            <li><Link to="/prices" className="hover:text-gov-700 transition">{t('navPrices')}</Link></li>
            <li><Link to="/compare" className="hover:text-gov-700 transition">{t('navCompare')}</Link></li>
            <li><Link to="/analytics" className="hover:text-gov-700 transition">{t('navAnalytics')}</Link></li>
            <li><Link to="/map" className="hover:text-gov-700 transition">{t('navMap')}</Link></li>
            <li><Link to="/reports" className="hover:text-gov-700 transition">{t('navReports')}</Link></li>
            <li><Link to="/citizen" className="hover:text-gov-700 transition">{t('navCitizen')}</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-ink-950 font-bold text-xs uppercase tracking-widest mb-4">
            {lang === 'bn' ? 'যোগাযোগ ও নীতিমালা' : 'Public Support'}
          </h4>
          <ul className="space-y-3 text-sm text-ink-700">
            <li className="flex items-center gap-2.5 font-semibold text-ink-950">
              <Phone className="w-4 h-4 text-gov-700 shrink-0" />
              <span>{t('contact')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gov-700 shrink-0" />
              <span>support@bazardor-demo.gov.bd</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Shield className="w-4 h-4 text-gov-700 shrink-0" />
              <span>{t('privacyPolicy')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ExternalLink className="w-4 h-4 text-gov-700 shrink-0" />
              <span>{t('accessibility')} • {t('disclaimer')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f7f8f7] py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-500">
          <span>{t('copyright')}</span>
          <span>
            {lang === 'bn'
              ? 'জাতীয় মূল্য স্বচ্ছতা উদ্যোগ • ডেমো সংস্করণ'
              : 'National Commodity Price Transparency Initiative • Demo Edition'}
          </span>
        </div>
      </div>
    </footer>
  );
};
