import React, { useMemo, useState } from 'react';
import { FileDown, Printer, FileSpreadsheet, FileText } from 'lucide-react';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../data/i18n';
import { PriceChangeBadge, VerificationBadge } from '../components/ui/Badges';

type ReportType =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'district_comparison'
  | 'division_comparison'
  | 'price_increase'
  | 'price_decrease'
  | 'essential_basket';

export const ReportsPage: React.FC = () => {
  const { lang, t } = useApp();
  const [reportType, setReportType] = useState<ReportType>('daily');

  const reportOptions: { id: ReportType; en: string; bn: string }[] = [
    { id: 'daily', en: 'Daily Market Report', bn: 'দৈনিক বাজার প্রতিবেদন' },
    { id: 'weekly', en: 'Weekly Price Report', bn: 'সাপ্তাহিক মূল্য প্রতিবেদন' },
    { id: 'monthly', en: 'Monthly Commodity Report', bn: 'মাসিক পণ্য প্রতিবেদন' },
    { id: 'district_comparison', en: 'District Comparison Report', bn: 'জেলাভিত্তিক তুলনা প্রতিবেদন' },
    { id: 'division_comparison', en: 'Division Comparison Report', bn: 'বিভাগীয় তুলনা প্রতিবেদন' },
    { id: 'price_increase', en: 'Price Increase Report', bn: 'মূল্য বৃদ্ধি প্রতিবেদন' },
    { id: 'price_decrease', en: 'Price Decrease Report', bn: 'মূল্য হ্রাস প্রতিবেদন' },
    { id: 'essential_basket', en: 'Essential Commodity Basket Report', bn: 'নিত্যপণ্যের ঝুড়ি প্রতিবেদন' },
  ];

  const reportRows = useMemo(() => {
    if (reportType === 'price_increase') return products.filter((p) => p.avgPrice > p.prevPrice);
    if (reportType === 'price_decrease') return products.filter((p) => p.avgPrice < p.prevPrice);
    if (reportType === 'essential_basket') return products.filter((p) => p.isEssential);
    return products;
  }, [reportType]);

  const exportCsv = () => {
    const headers = ['Product (EN)', 'Product (BN)', 'Unit', 'Min Price', 'Avg Price', 'Max Price', 'Prev Price', 'Status', 'Source', 'Collected At'];
    const rows = reportRows.map((p) => [
      `"${p.nameEn}"`,
      `"${p.nameBn}"`,
      p.unitEn,
      p.minPrice,
      p.avgPrice,
      p.maxPrice,
      p.prevPrice,
      p.verificationStatus,
      `"${p.sourceEn}"`,
      `"${p.collectedAt}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bd-market-report-${reportType}-2026-11-29.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportExcel = () => {
    const rowsHtml = reportRows
      .map(
        (p) =>
          `<tr><td>${p.nameEn}</td><td>${p.nameBn}</td><td>${p.unitEn}</td><td>${p.minPrice}</td><td>${p.avgPrice}</td><td>${p.maxPrice}</td><td>${p.prevPrice}</td><td>${p.verificationStatus}</td></tr>`
      )
      .join('');
    const html = `<html><head><meta charset="utf-8"/></head><body><table border="1"><tr><th>Product (EN)</th><th>Product (BN)</th><th>Unit</th><th>Min</th><th>Avg</th><th>Max</th><th>Prev</th><th>Status</th></tr>${rowsHtml}</table></body></html>`;
    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bd-market-report-${reportType}-2026-11-29.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-gov-700" />
            {t('dailyGovReports')}
          </h1>
          <p className="text-sm text-slate-600">
            {lang === 'bn'
              ? 'সরকারি বাজার প্রতিবেদন তৈরি করুন এবং PDF, Excel বা CSV ফরম্যাটে সংরক্ষণ করুন'
              : 'Generate official-style market reports and export to PDF, Excel, or CSV'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <FileDown className="w-4 h-4 text-gov-700" />
            {t('exportCsv')}
          </button>
          <button
            type="button"
            onClick={exportExcel}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
            {t('exportExcel')}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-lg bg-gov-700 hover:bg-gov-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            {t('exportPdf')}
          </button>
        </div>
      </div>

      {/* Report Selector Tabs */}
      <div className="flex flex-wrap gap-2 no-print">
        {reportOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setReportType(opt.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              reportType === opt.id
                ? 'bg-gov-700 text-white border-gov-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {lang === 'bn' ? opt.bn : opt.en}
          </button>
        ))}
      </div>

      {/* Printable Official Report Sheet */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-gov-700 uppercase">
              {t('siteTitle')} • {t('siteTitleBn')}
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'bn'
                ? reportOptions.find((o) => o.id === reportType)?.bn
                : reportOptions.find((o) => o.id === reportType)?.en}
            </h2>
          </div>
          <div className="text-xs text-slate-500 text-right">
            <div>{lang === 'bn' ? 'তারিখ: ২৯ নভেম্বর ২০২৬' : 'Date: November 29, 2026'}</div>
            <div>{lang === 'bn' ? 'তথ্যের ধরন: ডেমো প্রতিবেদন' : 'Dataset: Demo Prototype Feed'}</div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <tr>
                <th className="py-2.5 px-3">{t('product')}</th>
                <th className="py-2.5 px-3">{t('unit')}</th>
                <th className="py-2.5 px-3">{t('minPrice')}</th>
                <th className="py-2.5 px-3">{t('avgPrice')}</th>
                <th className="py-2.5 px-3">{t('maxPrice')}</th>
                <th className="py-2.5 px-3">{t('prevPrice')}</th>
                <th className="py-2.5 px-3">{t('change')}</th>
                <th className="py-2.5 px-3">{t('status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reportRows.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 px-3 font-medium text-slate-900">
                    {p.emoji} {lang === 'bn' ? p.nameBn : p.nameEn}
                  </td>
                  <td className="py-2.5 px-3 text-xs text-slate-600">
                    {lang === 'bn' ? p.unitBn : p.unitEn}
                  </td>
                  <td className="py-2.5 px-3">{formatCurrency(p.minPrice, lang)}</td>
                  <td className="py-2.5 px-3 font-bold">{formatCurrency(p.avgPrice, lang)}</td>
                  <td className="py-2.5 px-3">{formatCurrency(p.maxPrice, lang)}</td>
                  <td className="py-2.5 px-3 text-slate-500">{formatCurrency(p.prevPrice, lang)}</td>
                  <td className="py-2.5 px-3">
                    <PriceChangeBadge current={p.avgPrice} previous={p.prevPrice} status={p.verificationStatus} />
                  </td>
                  <td className="py-2.5 px-3">
                    <VerificationBadge status={p.verificationStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

