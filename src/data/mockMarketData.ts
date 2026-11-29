import {
  MarketPriceRecord,
  CitizenSubmission,
  ComplaintRecord,
  Announcement,
  AuditLog,
  PriceAlert,
} from '../types';
import { products } from './products';
import { markets } from './locations';

// Deterministically generate realistic market-level retail & wholesale records for all products across key markets
const marketModifiers: Record<string, number> = {
  karwan_bazar: -0.04,
  mirpur_1: 0.03,
  jatrabari_market: -0.05,
  town_hall: 0.05,
  khatunganj: -0.02,
  shaheb_bazar: -0.06,
  boro_bazar_khulna: -0.03,
  bandar_bazar_sylhet: 0.04,
  city_bazar_rangpur: -0.07,
  barishal_port_road: -0.02,
  mechhua_bazar_mym: -0.04,
};

export const initialMarketPriceRecords: MarketPriceRecord[] = (() => {
  const records: MarketPriceRecord[] = [];
  let idx = 1;

  // For the essential products, populate all 11 markets; for others, populate first 6 markets
  products.forEach((product) => {
    const targetMarkets = product.isEssential ? markets : markets.slice(0, 6);
    targetMarkets.forEach((mkt) => {
      const mod = marketModifiers[mkt.id] ?? 0;
      const retailAvg = Math.round(product.avgPrice * (1 + mod));
      const retailMin = Math.max(10, Math.round(product.minPrice * (1 + mod)));
      const retailMax = Math.round(product.maxPrice * (1 + mod));
      const retailPrev = Math.round(product.prevPrice * (1 + mod));

      records.push({
        id: `rec_${idx++}`,
        productId: product.id,
        marketId: mkt.id,
        minPrice: retailMin,
        avgPrice: retailAvg,
        maxPrice: retailMax,
        prevPrice: retailPrev,
        priceType: 'retail',
        sourceEn: product.sourceEn,
        sourceBn: product.sourceBn,
        collectorName: mkt.inspectorName,
        collectedAt: mkt.lastUpdated,
        verificationStatus: product.verificationStatus,
      });

      // Add wholesale record for wholesale_retail markets on essential goods
      if (mkt.type === 'wholesale_retail' && product.isEssential) {
        const wAvg = Math.round(retailAvg * 0.88);
        records.push({
          id: `rec_${idx++}`,
          productId: product.id,
          marketId: mkt.id,
          minPrice: Math.round(wAvg * 0.95),
          avgPrice: wAvg,
          maxPrice: Math.round(wAvg * 1.05),
          prevPrice: Math.round(retailPrev * 0.88),
          priceType: 'wholesale',
          sourceEn: 'Wholesale Market Desk (Demo)',
          sourceBn: 'পাইকারি বাজার ডেস্ক (ডেমো)',
          collectorName: mkt.inspectorName,
          collectedAt: mkt.lastUpdated,
          verificationStatus: 'verified',
        });
      }
    });
  });

  return records;
})();

export const initialCitizenSubmissions: CitizenSubmission[] = [
  {
    id: 'cs_1',
    trackingCode: 'BD-SUB-2026-1042',
    marketId: 'mirpur_1',
    productId: 'onion_local',
    price: 125,
    priceType: 'retail',
    submittedAt: '2026-11-29 09:42 AM',
    reporterName: 'Kamal Uddin',
    photoAttached: true,
    photoName: 'mirpur_onion_receipt.jpg',
    notes: 'Retailer selling at ৳125/kg near Gate 2.',
    status: 'submitted',
  },
  {
    id: 'cs_2',
    trackingCode: 'BD-SUB-2026-1039',
    marketId: 'town_hall',
    productId: 'potato',
    price: 68,
    priceType: 'retail',
    submittedAt: '2026-11-29 08:55 AM',
    reporterName: 'Salma Begum',
    photoAttached: false,
    notes: 'Grade A potato quoted at ৳68.',
    status: 'pending',
  },
  {
    id: 'cs_3',
    trackingCode: 'BD-SUB-2026-1018',
    marketId: 'karwan_bazar',
    productId: 'broiler_chicken',
    price: 180,
    priceType: 'retail',
    submittedAt: '2026-11-28 05:10 PM',
    reporterName: 'Tanvir Ahmed',
    photoAttached: true,
    photoName: 'chicken_board.jpg',
    notes: 'Matches posted price board.',
    status: 'verified',
  },
];

export const initialComplaints: ComplaintRecord[] = [
  {
    id: 'cmp_1',
    trackingCode: 'BD-CMP-2026-4412',
    marketId: 'town_hall',
    productId: 'eggs',
    issueType: 'no_price_board',
    description: 'Shop #14 is not displaying the daily government-mandated price chart.',
    submittedAt: '2026-11-29 09:10 AM',
    status: 'under_review',
  },
  {
    id: 'cmp_2',
    trackingCode: 'BD-CMP-2026-4390',
    marketId: 'mirpur_1',
    productId: 'soybean_oil',
    issueType: 'overpricing',
    description: 'Charging ৳180 for 1L bottled soybean oil above MRP.',
    submittedAt: '2026-11-28 03:20 PM',
    status: 'resolved',
  },
];

export const initialPriceAlerts: PriceAlert[] = [
  { id: 'al_1', productId: 'potato', targetPrice: 55, condition: 'below', active: true },
  { id: 'al_2', productId: 'onion_local', targetPrice: 120, condition: 'above', active: true },
];

export const announcements: Announcement[] = [
  {
    id: 'ann_1',
    titleEn: 'Special Winter Vegetable Monitoring Drive Across 64 Districts',
    titleBn: '৬৪ জেলায় শীতকালীন সবজির বিশেষ বাজার তদারকি অভিযান শুরু',
    summaryEn:
      'Market inspectors have been deployed to verify wholesale-to-retail price margins for potatoes, onions, tomatoes, and green chilies.',
    summaryBn:
      'আলু, পেঁয়াজ, টমেটো ও কাঁচা মরিচের পাইকারি ও খুচরা দরের ব্যবধান যাচাইয়ে বাজার পরিদর্শক দল মাঠ পর্যায়ে কাজ করছে।',
    date: '2026-11-29',
    departmentEn: 'Directorate of National Consumer Rights Protection',
    departmentBn: 'জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর',
    priority: 'high',
  },
  {
    id: 'ann_2',
    titleEn: 'Mandatory Price Display Board Notice for Retail & Wholesale Traders',
    titleBn: 'খুচরা ও পাইকারি বিক্রেতাদের জন্য মূল্য তালিকা প্রদর্শন বাধ্যতামূলক',
    summaryEn:
      'All essential commodity vendors must display updated daily prices visibly. Citizens can report missing boards via the Citizen Portal or Helpline 16121.',
    summaryBn:
      'সকল নিত্যপণ্যের দোকানে দৃশ্যমান স্থানে হালনাগাদ মূল্য তালিকা ঝুলিয়ে রাখতে হবে। ব্যত্যয় ঘটলে নাগরিক সেবা পোর্টাল বা ১৬১২১ নম্বরে অভিযোগ করা যাবে।',
    date: '2026-11-27',
    departmentEn: 'Ministry of Commerce',
    departmentBn: 'বাণিজ্য মন্ত্রণালয়',
    priority: 'normal',
  },
  {
    id: 'ann_3',
    titleEn: 'Weekly Essential Commodity Basket Report Published',
    titleBn: 'সাপ্তাহিক নিত্যপ্রয়োজনীয় পণ্যের ঝুড়ি প্রতিবেদন প্রকাশিত',
    summaryEn:
      'Average national basket cost decreased by 1.8% this week driven by lower winter vegetable and poultry prices.',
    summaryBn:
      'শীতকালীন সবজি ও মুরগির দাম কমায় এ সপ্তাহে জাতীয় গড় বাজার ঝুড়ির খরচ ১.৮% কমেছে।',
    date: '2026-11-25',
    departmentEn: 'Directorate of Agricultural Marketing (DAM)',
    departmentBn: 'কৃষি বিপণন অধিদপ্তর',
    priority: 'normal',
  },
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log_1',
    timestamp: '2026-11-29 09:35 AM',
    userName: 'Md. Rafiqul Islam',
    role: 'market_inspector',
    action: 'PRICE_SUBMIT',
    target: 'Karwan Bazar • Potato',
    details: 'Submitted retail price ৳58/kg (within ±10% threshold)',
  },
  {
    id: 'log_2',
    timestamp: '2026-11-29 09:40 AM',
    userName: 'Farhana Yasmin',
    role: 'data_verifier',
    action: 'PRICE_VERIFY',
    target: 'Dhaka Division • 18 records',
    details: 'Approved verified daily price batch for Nov 29',
  },
  {
    id: 'log_3',
    timestamp: '2026-11-29 09:50 AM',
    userName: 'System Validator',
    role: 'super_admin',
    action: 'ANOMALY_FLAG',
    target: 'Citizen Report BD-SUB-2026-1039',
    details: 'Flagged for review: +13% variance vs division average',
  },
];

