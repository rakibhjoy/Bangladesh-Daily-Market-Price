import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { lang, t } = useApp();

  return (
    <footer className="bg-gov-900 text-gov-100 mt-14 border-t-4 border-gov-600 no-print">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-gov-300">
              <div className="w-5 h-5 rounded-full bg-bdred-500" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base">{t('siteTitle')}</h3>
              <p className="text-xs text-gov-200">{t('govInfo')}</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-gov-100/90">
            {lang === 'bn'
              ? 'সারা বাংলাদেশের খুচরা ও পাইকারি নিত্যপ্রয়োজনীয় পণ্যের দৈনিক বাজারদর, মূল্য বিশ্লেষণ এবং ভোক্তা অধিকার স্বচ্ছতা নিশ্চিত করার জন্য একটি আধুনিক ডিজিটাল জনসেবা প্ল্যাটফর্ম।'
              : 'A national digital public-service platform designed to bring price transparency for essential commodities across retail and wholesale markets in Bangladesh.'}
          </p>
          <div className="p-3 rounded-xl bg-gov-800 border border-gov-700 text-xs text-gov-100">
            <strong>{lang === 'bn' ? 'তথ্যের স্বচ্ছতা নোট:' : 'Data Integrity Notice:'}</strong>{' '}
            {t('demoBanner')}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">
            {lang === 'bn' ? 'গুরুত্বপূর্ণ লিংক' : 'Quick Links'}
          </h4>
          <ul className="space-y-2 text-xs">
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

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">
            {lang === 'bn' ? 'সরকারি নীতিমালা ও যোগাযোগ' : 'Governance & Contact'}
          </h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-gov-400" />
              <span>{t('contact')}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-gov-400" />
              <span>support@bazardor-demo.gov.bd</span>
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-gov-400" />
              <span>{t('privacyPolicy')}</span>
            </li>
            <li className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-gov-400" />
              <span>{t('accessibility')} • {t('disclaimer')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-400">
        {t('copyright')}
      </div>
    </footer>
  );
};

