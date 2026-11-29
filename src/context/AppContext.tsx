import React, { createContext, useContext, useState } from 'react';
import {
  Language,
  UserRole,
  MarketPriceRecord,
  CitizenSubmission,
  ComplaintRecord,
  PriceAlert,
  AuditLog,
  VerificationStatus,
} from '../types';
import { translations } from '../data/i18n';
import {
  initialMarketPriceRecords,
  initialCitizenSubmissions,
  initialComplaints,
  initialPriceAlerts,
  initialAuditLogs,
} from '../data/mockMarketData';

export interface BasketItem {
  productId: string;
  quantity: number;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  elderlyMode: boolean;
  setElderlyMode: (v: boolean) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  marketRecords: MarketPriceRecord[];
  citizenSubmissions: CitizenSubmission[];
  complaints: ComplaintRecord[];
  priceAlerts: PriceAlert[];
  auditLogs: AuditLog[];
  favoriteProductIds: string[];
  favoriteMarketIds: string[];
  shoppingBasket: BasketItem[];
  toggleFavoriteProduct: (productId: string) => void;
  toggleFavoriteMarket: (marketId: string) => void;
  addToBasket: (productId: string, quantity?: number) => void;
  updateBasketQty: (productId: string, quantity: number) => void;
  removeFromBasket: (productId: string) => void;
  addCitizenSubmission: (sub: Omit<CitizenSubmission, 'id' | 'trackingCode' | 'submittedAt' | 'status'>) => CitizenSubmission;
  addComplaint: (cmp: Omit<ComplaintRecord, 'id' | 'trackingCode' | 'submittedAt' | 'status'>) => ComplaintRecord;
  addPriceAlert: (alert: Omit<PriceAlert, 'id'>) => void;
  togglePriceAlert: (id: string) => void;
  verifyPriceRecord: (recordId: string, status: VerificationStatus) => void;
  addAdminPriceRecord: (rec: Omit<MarketPriceRecord, 'id'>) => void;
  verifyCitizenSubmission: (id: string, status: VerificationStatus) => void;
  updateComplaintStatus: (id: string, status: ComplaintRecord['status']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');
  const [elderlyMode, setElderlyMode] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('citizen');

  const [marketRecords, setMarketRecords] = useState<MarketPriceRecord[]>(initialMarketPriceRecords);
  const [citizenSubmissions, setCitizenSubmissions] = useState<CitizenSubmission[]>(initialCitizenSubmissions);
  const [complaints, setComplaints] = useState<ComplaintRecord[]>(initialComplaints);
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>(initialPriceAlerts);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  const [favoriteProductIds, setFavoriteProductIds] = useState<string[]>(['potato', 'onion_local', 'miniket_rice', 'soybean_oil']);
  const [favoriteMarketIds, setFavoriteMarketIds] = useState<string[]>(['karwan_bazar', 'mirpur_1']);
  const [shoppingBasket, setShoppingBasket] = useState<BasketItem[]>([
    { productId: 'miniket_rice', quantity: 5 },
    { productId: 'potato', quantity: 2 },
    { productId: 'onion_local', quantity: 1 },
    { productId: 'soybean_oil', quantity: 1 },
    { productId: 'broiler_chicken', quantity: 1 },
    { productId: 'eggs', quantity: 1 },
  ]);

  const t = (key: string) => translations[lang][key] ?? key;

  const logAction = (action: string, target: string, details: string) => {
    setAuditLogs((prev) => [
      {
        id: `log_${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userName: `Active User (${currentRole})`,
        role: currentRole,
        action,
        target,
        details,
      },
      ...prev,
    ]);
  };

  const toggleFavoriteProduct = (productId: string) => {
    setFavoriteProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const toggleFavoriteMarket = (marketId: string) => {
    setFavoriteMarketIds((prev) =>
      prev.includes(marketId) ? prev.filter((id) => id !== marketId) : [...prev, marketId]
    );
  };

  const addToBasket = (productId: string, quantity = 1) => {
    setShoppingBasket((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const updateBasketQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBasket(productId);
      return;
    }
    setShoppingBasket((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromBasket = (productId: string) => {
    setShoppingBasket((prev) => prev.filter((item) => item.productId !== productId));
  };

  const addCitizenSubmission: AppContextValue['addCitizenSubmission'] = (sub) => {
    const newSub: CitizenSubmission = {
      ...sub,
      id: `cs_${Date.now()}`,
      trackingCode: `BD-SUB-2026-${Math.floor(1050 + Math.random() * 8900)}`,
      submittedAt: '2026-11-29 Just now',
      status: 'submitted',
    };
    setCitizenSubmissions((prev) => [newSub, ...prev]);
    logAction('CITIZEN_SUBMIT', newSub.trackingCode, `Price ৳${newSub.price} reported for ${newSub.productId}`);
    return newSub;
  };

  const addComplaint: AppContextValue['addComplaint'] = (cmp) => {
    const newCmp: ComplaintRecord = {
      ...cmp,
      id: `cmp_${Date.now()}`,
      trackingCode: `BD-CMP-2026-${Math.floor(4500 + Math.random() * 5000)}`,
      submittedAt: '2026-11-29 Just now',
      status: 'submitted',
    };
    setComplaints((prev) => [newCmp, ...prev]);
    logAction('COMPLAINT_FILED', newCmp.trackingCode, `Issue: ${newCmp.issueType}`);
    return newCmp;
  };

  const addPriceAlert = (alert: Omit<PriceAlert, 'id'>) => {
    setPriceAlerts((prev) => [{ ...alert, id: `al_${Date.now()}` }, ...prev]);
  };

  const togglePriceAlert = (id: string) => {
    setPriceAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)));
  };

  const verifyPriceRecord = (recordId: string, status: VerificationStatus) => {
    setMarketRecords((prev) =>
      prev.map((r) => (r.id === recordId ? { ...r, verificationStatus: status } : r))
    );
    logAction('PRICE_VERIFICATION', recordId, `Changed status to ${status}`);
  };

  const addAdminPriceRecord = (rec: Omit<MarketPriceRecord, 'id'>) => {
    const newRec: MarketPriceRecord = { ...rec, id: `rec_${Date.now()}` };
    setMarketRecords((prev) => [newRec, ...prev]);
    logAction('ADMIN_PRICE_ENTRY', `${rec.marketId} • ${rec.productId}`, `Avg ৳${rec.avgPrice} (${rec.verificationStatus})`);
  };

  const verifyCitizenSubmission = (id: string, status: VerificationStatus) => {
    setCitizenSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    logAction('CITIZEN_REPORT_REVIEW', id, `Updated status to ${status}`);
  };

  const updateComplaintStatus = (id: string, status: ComplaintRecord['status']) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    logAction('COMPLAINT_UPDATE', id, `Updated status to ${status}`);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        elderlyMode,
        setElderlyMode,
        currentRole,
        setCurrentRole,
        marketRecords,
        citizenSubmissions,
        complaints,
        priceAlerts,
        auditLogs,
        favoriteProductIds,
        favoriteMarketIds,
        shoppingBasket,
        toggleFavoriteProduct,
        toggleFavoriteMarket,
        addToBasket,
        updateBasketQty,
        removeFromBasket,
        addCitizenSubmission,
        addComplaint,
        addPriceAlert,
        togglePriceAlert,
        verifyPriceRecord,
        addAdminPriceRecord,
        verifyCitizenSubmission,
        updateComplaintStatus,
      }}
    >
      <div className={elderlyMode ? 'elderly-mode' : ''}>{children}</div>
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

