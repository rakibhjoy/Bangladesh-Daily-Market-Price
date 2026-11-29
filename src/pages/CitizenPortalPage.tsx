import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Bell,
  Heart,
  AlertOctagon,
  Search,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { markets } from '../data/locations';
import { formatCurrency } from '../data/i18n';
import { VerificationBadge } from '../components/ui/Badges';
import { PriceType } from '../types';

export const CitizenPortalPage: React.FC = () => {
  const {
    lang,
    t,
    citizenSubmissions,
    complaints,
    priceAlerts,
    favoriteProductIds,
    favoriteMarketIds,
    toggleFavoriteProduct,
    toggleFavoriteMarket,
    addCitizenSubmission,
    addComplaint,
    addPriceAlert,
    togglePriceAlert,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'submit' | 'complaint' | 'track' | 'saved'>('submit');

  // Price Submission Form
  const [subMarket, setSubMarket] = useState(markets[0].id);
  const [subProduct, setSubProduct] = useState(products[0].id);
  const [subPrice, setSubPrice] = useState('');
  const [subType, setSubType] = useState<PriceType>('retail');
  const [subReporter, setSubReporter] = useState('');
  const [subPhoto, setSubPhoto] = useState<string>('');
  const [subNotes, setSubNotes] = useState('');
  const [subConfirmation, setSubConfirmation] = useState<string | null>(null);

  // Complaint Form
  const [cmpMarket, setCmpMarket] = useState(markets[0].id);
  const [cmpProduct, setCmpProduct] = useState(products[0].id);
  const [cmpIssue, setCmpIssue] = useState<'overpricing' | 'hoarding' | 'no_price_board' | 'quality_issue'>('overpricing');
  const [cmpDesc, setCmpDesc] = useState('');
  const [cmpConfirmation, setCmpConfirmation] = useState<string | null>(null);

  // Tracking Search
  const [trackQuery, setTrackQuery] = useState('');

  // Alert Form
  const [alertProd, setAlertProd] = useState(products[0].id);
  const [alertPrice, setAlertPrice] = useState('55');
  const [alertCond, setAlertCond] = useState<'below' | 'above'>('below');

  const productMap = new Map(products.map((p) => [p.id, p]));
  const marketMap = new Map(markets.map((m) => [m.id, m]));

  const handlePriceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(subPrice);
    if (!numeric || numeric <= 0) return;
    const created = addCitizenSubmission({
      marketId: subMarket,
      productId: subProduct,
      price: numeric,
      priceType: subType,
      reporterName: subReporter.trim() || 'Anonymous Citizen',
      photoAttached: Boolean(subPhoto),
      photoName: subPhoto || undefined,
      notes: subNotes.trim() || 'Citizen field report',
    });
    setSubConfirmation(created.trackingCode);
    setSubPrice('');
    setSubNotes('');
    setSubPhoto('');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmpDesc.trim()) return;
    const created = addComplaint({
      marketId: cmpMarket,
      productId: cmpProduct,
      issueType: cmpIssue,
      description: cmpDesc.trim(),
    });
    setCmpConfirmation(created.trackingCode);
    setCmpDesc('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('citizenReporting')}</h1>
        <p className="text-sm text-slate-600 mt-1">
          {lang === 'bn'
            ? 'বাজারদর তথ্য প্রদান করুন, অভিযোগ দায়ের করুন, মূল্য সতর্কতা সেট করুন এবং প্রিয় তালিকা পরিচালনা করুন'
            : 'Submit observed market prices, file consumer complaints, manage price alerts, and track your reports.'}
        </p>
      </div>

      {/* Integrity Notice */}
      <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3 text-xs text-sky-900">
        <ShieldAlert className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
        <div>
          <strong>{lang === 'bn' ? 'গুরুত্বপূর্ণ নীতি:' : 'Verification Policy:'}</strong>{' '}
          {lang === 'bn'
            ? 'নাগরিকদের পাঠানো বাজারদর অনুমোদিত কর্মকর্তার যাচাই সম্পন্ন না হওয়া পর্যন্ত সরকারিভাবে যাচাইকৃত হিসেবে প্রদর্শিত হয় না।'
            : 'Citizen-submitted prices are clearly labeled as unverified and are never shown as officially verified until reviewed by an authorized Data Verifier or Market Inspector.'}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'submit', en: 'Submit Market Price', bn: 'বাজারদর তথ্য দিন' },
          { id: 'complaint', en: 'File Complaint', bn: 'অভিযোগ করুন' },
          { id: 'track', en: 'Track Submissions & Complaints', bn: 'তথ্য ও অভিযোগ ট্র্যাক' },
          { id: 'saved', en: 'Alerts & Favorites', bn: 'সতর্কতা ও প্রিয় তালিকা' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === tab.id
                ? 'bg-gov-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {lang === 'bn' ? tab.bn : tab.en}
          </button>
        ))}
      </div>

      {/* Tab 1: Submit Price */}
      {activeTab === 'submit' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm max-w-2xl">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{t('submitPrice')}</h2>
          {subConfirmation && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>
                {lang === 'bn' ? 'তথ্য গৃহীত হয়েছে! ট্র্যাকিং কোড:' : 'Submitted! Tracking Code:'}{' '}
                <strong>{subConfirmation}</strong>
              </span>
            </div>
          )}
          <form onSubmit={handlePriceSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t('market')}</label>
                <select
                  value={subMarket}
                  onChange={(e) => setSubMarket(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {markets.map((m) => (
                    <option key={m.id} value={m.id}>
                      {lang === 'bn' ? m.nameBn : m.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t('product')}</label>
                <select
                  value={subProduct}
                  onChange={(e) => setSubProduct(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.emoji} {lang === 'bn' ? p.nameBn : p.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'দাম (৳)' : 'Observed Price (৳)'} *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={subPrice}
                  onChange={(e) => setSubPrice(e.target.value)}
                  placeholder="e.g. 65"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'দরের ধরন' : 'Price Type'}
                </label>
                <select
                  value={subType}
                  onChange={(e) => setSubType(e.target.value as PriceType)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="retail">{t('retail')}</option>
                  <option value="wholesale">{t('wholesale')}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'আপনার নাম (ঐচ্ছিক)' : 'Your Name (Optional)'}
                </label>
                <input
                  type="text"
                  value={subReporter}
                  onChange={(e) => setSubReporter(e.target.value)}
                  placeholder={lang === 'bn' ? 'নাম লিখুন' : 'Full name'}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'bn' ? 'ছবি বা রসিদ সংযুক্তি (ঐচ্ছিক)' : 'Optional Photo Evidence'}
              </label>
              <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 cursor-pointer hover:bg-slate-100 text-xs text-slate-600">
                <Camera className="w-4 h-4 text-gov-700" />
                <span>{subPhoto ? subPhoto : lang === 'bn' ? 'ছবি নির্বাচন করুন...' : 'Choose image file...'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setSubPhoto(e.target.files?.[0]?.name ?? '')}
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'bn' ? 'মন্তব্য' : 'Notes'}
              </label>
              <textarea
                rows={2}
                value={subNotes}
                onChange={(e) => setSubNotes(e.target.value)}
                placeholder={lang === 'bn' ? 'দোকান নম্বর বা পণ্যের মান সম্পর্কে লিখুন' : 'Shop location, quality, etc.'}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-gov-700 hover:bg-gov-800 text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              {t('submitPrice')}
            </button>
          </form>
        </div>
      )}

      {/* Tab 2: Complaint */}
      {activeTab === 'complaint' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm max-w-2xl">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-bdred-500" />
            {t('submitComplaint')}
          </h2>
          {cmpConfirmation && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
              {lang === 'bn' ? 'অভিযোগ নথিভুক্ত হয়েছে! ট্র্যাকিং কোড:' : 'Complaint filed! Tracking Code:'}{' '}
              <strong>{cmpConfirmation}</strong>
            </div>
          )}
          <form onSubmit={handleComplaintSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t('market')}</label>
                <select
                  value={cmpMarket}
                  onChange={(e) => setCmpMarket(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {markets.map((m) => (
                    <option key={m.id} value={m.id}>
                      {lang === 'bn' ? m.nameBn : m.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t('product')}</label>
                <select
                  value={cmpProduct}
                  onChange={(e) => setCmpProduct(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {lang === 'bn' ? p.nameBn : p.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'bn' ? 'অভিযোগের ধরন' : 'Issue Type'}
              </label>
              <select
                value={cmpIssue}
                onChange={(e) => setCmpIssue(e.target.value as typeof cmpIssue)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="overpricing">{lang === 'bn' ? 'অতিরিক্ত দাম আদায়' : 'Overpricing above MRP/Gov Rate'}</option>
                <option value="no_price_board">{lang === 'bn' ? 'মূল্য তালিকা না থাকা' : 'No Daily Price Board Displayed'}</option>
                <option value="hoarding">{lang === 'bn' ? 'মজুদদারি / কৃত্রিম সংকট' : 'Suspected Hoarding'}</option>
                <option value="quality_issue">{lang === 'bn' ? 'পণ্য ভেজাল বা নিম্নমান' : 'Quality / Adulteration Issue'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'bn' ? 'বিস্তারিত বিবরণ' : 'Complaint Description'} *
              </label>
              <textarea
                required
                rows={3}
                value={cmpDesc}
                onChange={(e) => setCmpDesc(e.target.value)}
                placeholder={lang === 'bn' ? 'দোকানের নাম/নম্বর এবং ঘটনার বিবরণ লিখুন...' : 'Describe shop number, quoted price, and details...'}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-bdred-500 hover:bg-bdred-600 text-white text-sm font-semibold"
            >
              {t('submitComplaint')}
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: Tracking */}
      {activeTab === 'track' && (
        <div className="space-y-6">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={trackQuery}
              onChange={(e) => setTrackQuery(e.target.value)}
              placeholder={lang === 'bn' ? 'ট্র্যাকিং কোড দিয়ে খুঁজুন (যেমন: BD-SUB...)' : 'Filter by tracking code (e.g., BD-SUB...)'}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-3">
                {lang === 'bn' ? 'নাগরিক বাজারদর তথ্য' : 'Citizen Price Submissions'}
              </h3>
              <div className="space-y-3">
                {citizenSubmissions
                  .filter((s) => !trackQuery || s.trackingCode.toLowerCase().includes(trackQuery.toLowerCase()))
                  .map((s) => {
                    const p = productMap.get(s.productId);
                    const m = marketMap.get(s.marketId);
                    return (
                      <div key={s.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-gov-800">{s.trackingCode}</span>
                          <VerificationBadge status={s.status} />
                        </div>
                        <div className="text-sm font-semibold text-slate-900">
                          {p ? (lang === 'bn' ? p.nameBn : p.nameEn) : s.productId} —{' '}
                          {formatCurrency(s.price, lang)}
                        </div>
                        <div className="text-xs text-slate-500">
                          {m ? (lang === 'bn' ? m.nameBn : m.nameEn) : s.marketId} • {s.submittedAt}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-3">
                {lang === 'bn' ? 'ভোক্তা অভিযোগ তালিকা' : 'Filed Complaints'}
              </h3>
              <div className="space-y-3">
                {complaints
                  .filter((c) => !trackQuery || c.trackingCode.toLowerCase().includes(trackQuery.toLowerCase()))
                  .map((c) => {
                    const m = marketMap.get(c.marketId);
                    return (
                      <div key={c.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-slate-800">{c.trackingCode}</span>
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 uppercase">
                            {c.status.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-800 uppercase">{c.issueType.replace('_', ' ')}</div>
                        <p className="text-xs text-slate-600">{c.description}</p>
                        <div className="text-[11px] text-slate-500">
                          {m ? (lang === 'bn' ? m.nameBn : m.nameEn) : c.marketId} • {c.submittedAt}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Alerts & Favorites */}
      {activeTab === 'saved' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-gov-700" />
              {lang === 'bn' ? 'মূল্য সতর্কতা (Price Alerts)' : 'Price Alerts'}
            </h3>
            <div className="flex flex-wrap gap-2">
              <select
                value={alertProd}
                onChange={(e) => setAlertProd(e.target.value)}
                className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {lang === 'bn' ? p.nameBn : p.nameEn}
                  </option>
                ))}
              </select>
              <select
                value={alertCond}
                onChange={(e) => setAlertCond(e.target.value as 'below' | 'above')}
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              >
                <option value="below">{lang === 'bn' ? 'নিচে নামলে' : 'Drops below'}</option>
                <option value="above">{lang === 'bn' ? 'উপরে উঠলে' : 'Rises above'}</option>
              </select>
              <input
                type="number"
                value={alertPrice}
                onChange={(e) => setAlertPrice(e.target.value)}
                className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  addPriceAlert({
                    productId: alertProd,
                    targetPrice: Number(alertPrice) || 50,
                    condition: alertCond,
                    active: true,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-gov-700 text-white text-xs font-semibold"
              >
                {lang === 'bn' ? 'যোগ' : 'Add'}
              </button>
            </div>
            <div className="space-y-2">
              {priceAlerts.map((al) => {
                const p = productMap.get(al.productId);
                return (
                  <div key={al.id} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 text-sm">
                    <span>
                      {p ? (lang === 'bn' ? p.nameBn : p.nameEn) : al.productId} ({al.condition}{' '}
                      {formatCurrency(al.targetPrice, lang)})
                    </span>
                    <button
                      type="button"
                      onClick={() => togglePriceAlert(al.id)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        al.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {al.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              {lang === 'bn' ? 'সংরক্ষিত প্রিয় পণ্য ও বাজার' : 'Saved Favorite Products & Markets'}
            </h3>
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 uppercase">
                {lang === 'bn' ? 'প্রিয় পণ্য' : 'Favorite Products'}
              </div>
              <div className="flex flex-wrap gap-2">
                {favoriteProductIds.map((pid) => {
                  const p = productMap.get(pid);
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => toggleFavoriteProduct(pid)}
                      className="px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-800"
                    >
                      {p.emoji} {lang === 'bn' ? p.nameBn : p.nameEn} ✕
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="text-xs font-semibold text-slate-500 uppercase">
                {lang === 'bn' ? 'প্রিয় বাজার' : 'Favorite Markets'}
              </div>
              <div className="flex flex-wrap gap-2">
                {markets.slice(0, 6).map((m) => {
                  const fav = favoriteMarketIds.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleFavoriteMarket(m.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${
                        fav
                          ? 'bg-gov-50 border-gov-300 text-gov-800 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {fav ? '★ ' : '☆ '}
                      {lang === 'bn' ? m.nameBn : m.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

