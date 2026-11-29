import React, { useMemo, useState } from 'react';
import {
  Shield,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  PlusCircle,
  ClipboardList,
  Users,
  Settings,
  FileCheck2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { markets, divisions, districts } from '../data/locations';
import { formatCurrency } from '../data/i18n';
import { VerificationBadge } from '../components/ui/Badges';
import { PriceType, UserRole, VerificationStatus } from '../types';

const roleLabels: { id: UserRole; label: string; permissions: string[] }[] = [
  { id: 'super_admin', label: 'Super Administrator', permissions: ['all'] },
  { id: 'national_admin', label: 'National Administrator', permissions: ['price_entry', 'verify', 'complaints', 'catalog', 'reports', 'users'] },
  { id: 'division_admin', label: 'Division Administrator', permissions: ['price_entry', 'verify', 'complaints', 'reports'] },
  { id: 'district_officer', label: 'District Officer', permissions: ['price_entry', 'verify', 'complaints'] },
  { id: 'market_inspector', label: 'Market Inspector', permissions: ['price_entry', 'inspections'] },
  { id: 'data_verifier', label: 'Data Verifier', permissions: ['verify', 'citizen_verify'] },
  { id: 'analyst', label: 'Analyst', permissions: ['reports', 'analytics'] },
  { id: 'citizen', label: 'Citizen', permissions: ['public_only'] },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    lang,
    currentRole,
    setCurrentRole,
    marketRecords,
    citizenSubmissions,
    complaints,
    auditLogs,
    verifyPriceRecord,
    addAdminPriceRecord,
    verifyCitizenSubmission,
    updateComplaintStatus,
  } = useApp();

  const [tab, setTab] = useState<'overview' | 'entry' | 'verify' | 'citizen' | 'complaints' | 'catalog' | 'rbac'>('overview');

  // Admin Price Entry Form + Automated Validation
  const [entryMarket, setEntryMarket] = useState(markets[0].id);
  const [entryProduct, setEntryProduct] = useState(products[0].id);
  const [entryMin, setEntryMin] = useState('55');
  const [entryAvg, setEntryAvg] = useState('60');
  const [entryMax, setEntryMax] = useState('65');
  const [entryType, setEntryType] = useState<PriceType>('retail');
  const [entryMsg, setEntryMsg] = useState<string | null>(null);

  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), []);
  const marketMap = useMemo(() => new Map(markets.map((m) => [m.id, m])), []);

  const canPerform = (perm: string) => {
    const r = roleLabels.find((x) => x.id === currentRole);
    if (!r) return false;
    return r.permissions.includes('all') || r.permissions.includes(perm);
  };

  // Validation checks for Admin Price Entry
  const validationWarnings = useMemo(() => {
    const warnings: string[] = [];
    const min = Number(entryMin);
    const avg = Number(entryAvg);
    const max = Number(entryMax);
    const prod = productMap.get(entryProduct);

    if (!min || !avg || !max || min <= 0 || avg <= 0 || max <= 0) {
      warnings.push('Missing or non-positive price fields.');
    }
    if (min > avg || avg > max) {
      warnings.push('Abnormal range: Min price should be ≤ Avg ≤ Max.');
    }
    if (prod && Math.abs(avg - prod.avgPrice) / prod.avgPrice > 0.25) {
      warnings.push(`Suspicious >25% price deviation from national baseline (৳${prod.avgPrice}).`);
    }
    const dup = marketRecords.some(
      (r) => r.marketId === entryMarket && r.productId === entryProduct && r.priceType === entryType && r.collectedAt.includes('2026-11-29')
    );
    if (dup) {
      warnings.push('Duplicate check: A record for this market/product/type already exists today.');
    }
    return warnings;
  }, [entryMin, entryAvg, entryMax, entryProduct, entryMarket, entryType, marketRecords, productMap]);

  const handleAdminPriceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = productMap.get(entryProduct);
    addAdminPriceRecord({
      marketId: entryMarket,
      productId: entryProduct,
      minPrice: Number(entryMin),
      avgPrice: Number(entryAvg),
      maxPrice: Number(entryMax),
      prevPrice: prod?.avgPrice ?? Number(entryAvg),
      priceType: entryType,
      sourceEn: `Official Entry (${currentRole})`,
      sourceBn: `সরকারি এন্ট্রি (${currentRole})`,
      collectorName: 'Active Officer',
      collectedAt: '2026-11-29 Just now',
      verificationStatus: validationWarnings.length > 0 ? 'pending' : 'verified',
      validationFlags: validationWarnings,
    });
    setEntryMsg(
      validationWarnings.length > 0
        ? 'Submitted to Verification Queue (flagged for review).'
        : 'Price record published as Verified.'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Header + Role Switcher */}
      <div className="bg-slate-900 text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-gov-300 text-xs font-semibold uppercase">
            <Shield className="w-4 h-4" />
            {lang === 'bn' ? 'নিরাপদ প্রশাসনিক ও তদারকি পোর্টাল' : 'Secure Admin & Monitoring Portal (RBAC Demo)'}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold mt-1">
            {lang === 'bn' ? 'বাজার তদারকি ও যাচাই ড্যাশবোর্ড' : 'National Market Governance Dashboard'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-300">Simulate Role:</label>
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value as UserRole)}
            className="rounded-lg bg-slate-800 border border-slate-700 px-3 py-1.5 text-sm text-white"
          >
            {roleLabels.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {currentRole === 'citizen' && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            You are currently viewing as <strong>Citizen</strong>. Switch the simulated role above (e.g., Super Administrator or Data Verifier) to test restricted admin actions.
          </span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'overview', label: 'Overview & Stats' },
          { id: 'entry', label: 'Price Entry & Validation' },
          { id: 'verify', label: 'Price Verification' },
          { id: 'citizen', label: 'Citizen Reports' },
          { id: 'complaints', label: 'Complaints' },
          { id: 'catalog', label: 'Products, Markets & Officers' },
          { id: 'rbac', label: 'RBAC & Audit Logs' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              tab === item.id
                ? 'bg-gov-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xs text-slate-500">Total Price Records</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{marketRecords.length}</div>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm">
            <div className="text-xs text-amber-700 font-semibold">Pending Verifications</div>
            <div className="text-2xl font-bold text-amber-800 mt-1">
              {marketRecords.filter((r) => r.verificationStatus === 'pending').length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-sky-200 p-4 shadow-sm">
            <div className="text-xs text-sky-700 font-semibold">Unverified Citizen Reports</div>
            <div className="text-2xl font-bold text-sky-800 mt-1">
              {citizenSubmissions.filter((s) => s.status !== 'verified').length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-red-200 p-4 shadow-sm">
            <div className="text-xs text-red-700 font-semibold">Open Complaints</div>
            <div className="text-2xl font-bold text-red-700 mt-1">
              {complaints.filter((c) => c.status !== 'resolved' && c.status !== 'dismissed').length}
            </div>
          </div>
        </div>
      )}

      {/* Price Entry & Automated Validation */}
      {tab === 'entry' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm max-w-2xl space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-gov-700" />
            Official Price Entry & Anomaly Validation
          </h2>
          {!canPerform('price_entry') ? (
            <p className="text-sm text-red-600">Access denied for role: {currentRole}</p>
          ) : (
            <form onSubmit={handleAdminPriceSubmit} className="space-y-4">
              {entryMsg && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                  {entryMsg}
                </div>
              )}
              {validationWarnings.length > 0 && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
                  <div className="font-bold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> Validation Warnings:
                  </div>
                  <ul className="list-disc pl-5">
                    {validationWarnings.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Market</label>
                  <select
                    value={entryMarket}
                    onChange={(e) => setEntryMarket(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {markets.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Product</label>
                  <select
                    value={entryProduct}
                    onChange={(e) => setEntryProduct(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Min (৳)</label>
                  <input type="number" value={entryMin} onChange={(e) => setEntryMin(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Avg (৳)</label>
                  <input type="number" value={entryAvg} onChange={(e) => setEntryAvg(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Max (৳)</label>
                  <input type="number" value={entryMax} onChange={(e) => setEntryMax(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Type</label>
                  <select value={entryType} onChange={(e) => setEntryType(e.target.value as PriceType)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    <option value="retail">Retail</option>
                    <option value="wholesale">Wholesale</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="px-5 py-2 rounded-lg bg-gov-700 hover:bg-gov-800 text-white text-sm font-semibold">
                Save Price Record
              </button>
            </form>
          )}
        </div>
      )}

      {/* Price Verification Queue */}
      {tab === 'verify' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <tr>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-3">Market</th>
                <th className="py-3 px-3">Avg Price</th>
                <th className="py-3 px-3">Collector</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {marketRecords.slice(0, 15).map((rec) => {
                const p = productMap.get(rec.productId);
                const m = marketMap.get(rec.marketId);
                return (
                  <tr key={rec.id}>
                    <td className="py-2.5 px-4 font-medium">{p?.nameEn}</td>
                    <td className="py-2.5 px-3 text-xs text-slate-600">{m?.nameEn}</td>
                    <td className="py-2.5 px-3 font-bold">{formatCurrency(rec.avgPrice, lang)}</td>
                    <td className="py-2.5 px-3 text-xs">{rec.collectorName}</td>
                    <td className="py-2.5 px-3"><VerificationBadge status={rec.verificationStatus} /></td>
                    <td className="py-2.5 px-3 text-right space-x-1">
                      {canPerform('verify') && (
                        <>
                          <button onClick={() => verifyPriceRecord(rec.id, 'verified')} className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100">Verify</button>
                          <button onClick={() => verifyPriceRecord(rec.id, 'rejected')} className="px-2 py-1 rounded bg-red-50 text-red-700 text-xs font-semibold hover:bg-red-100">Reject</button>
                          <button onClick={() => verifyPriceRecord(rec.id, 'outdated')} className="px-2 py-1 rounded bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200">Outdated</button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Citizen Reports Verification */}
      {tab === 'citizen' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-gov-700" />
            Citizen Report Verification Queue
          </h2>
          {citizenSubmissions.map((s) => (
            <div key={s.id} className="p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-bold text-gov-800">{s.trackingCode}</div>
                <div className="text-sm font-semibold">
                  {productMap.get(s.productId)?.nameEn} — {formatCurrency(s.price, lang)} at {marketMap.get(s.marketId)?.nameEn}
                </div>
                <div className="text-xs text-slate-500">Reporter: {s.reporterName} • {s.notes}</div>
              </div>
              <div className="flex items-center gap-2">
                <VerificationBadge status={s.status} />
                {canPerform('verify') && (
                  <>
                    <button onClick={() => verifyCitizenSubmission(s.id, 'verified')} className="p-1.5 rounded bg-emerald-50 text-emerald-700" title="Approve">
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => verifyCitizenSubmission(s.id, 'rejected')} className="p-1.5 rounded bg-red-50 text-red-700" title="Reject">
                      <XCircle className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Complaints Management */}
      {tab === 'complaints' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h2 className="font-bold text-slate-900">Consumer Complaints Management</h2>
          {complaints.map((c) => (
            <div key={c.id} className="p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-bold">{c.trackingCode} • {c.issueType.toUpperCase()}</div>
                <p className="text-sm text-slate-800 mt-0.5">{c.description}</p>
                <div className="text-xs text-slate-500">{marketMap.get(c.marketId)?.nameEn} • {c.submittedAt}</div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  disabled={!canPerform('complaints')}
                  value={c.status}
                  onChange={(e) => updateComplaintStatus(c.id, e.target.value as typeof c.status)}
                  className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold"
                >
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under Review</option>
                  <option value="resolved">Resolved</option>
                  <option value="dismissed">Dismissed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Catalog & Officers */}
      {tab === 'catalog' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 mb-2">Tracked Catalog</h3>
            <p className="text-xs text-slate-600">{products.length} Products • {categories.length} Categories</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 mb-2">Administrative Coverage</h3>
            <p className="text-xs text-slate-600">{divisions.length} Divisions • {districts.length} Districts • {markets.length} Sample Markets</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 mb-2">Active Monitoring Officers</h3>
            <p className="text-xs text-slate-600">{markets.length} Assigned Inspectors • 98% Daily SLA</p>
          </div>
        </div>
      )}

      {/* RBAC & Audit Logs */}
      {tab === 'rbac' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-gov-700" />
              Role & Permission Matrix
            </h3>
            <div className="space-y-2 text-xs">
              {roleLabels.map((r) => (
                <div key={r.id} className="p-2.5 rounded-lg border border-slate-100 bg-slate-50 flex justify-between">
                  <span className="font-semibold text-slate-900">{r.label}</span>
                  <span className="text-slate-600">{r.permissions.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
              <ClipboardList className="w-5 h-5 text-gov-700" />
              System Audit Logs
            </h3>
            <div className="space-y-2 max-h-80 overflow-y-auto text-xs">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-2.5 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex justify-between font-semibold text-slate-800">
                    <span>{log.action}</span>
                    <span className="text-slate-400">{log.timestamp}</span>
                  </div>
                  <div className="text-slate-700 mt-0.5">{log.target} — {log.details}</div>
                  <div className="text-slate-500 mt-0.5">By: {log.userName} ({log.role})</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

