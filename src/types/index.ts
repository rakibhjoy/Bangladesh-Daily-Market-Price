export type Language = 'en' | 'bn';

export type UserRole =
  | 'super_admin'
  | 'national_admin'
  | 'division_admin'
  | 'district_officer'
  | 'market_inspector'
  | 'data_verifier'
  | 'analyst'
  | 'citizen';

export type VerificationStatus =
  | 'verified'
  | 'pending'
  | 'submitted'
  | 'rejected'
  | 'outdated';

export type PriceType = 'retail' | 'wholesale';

export type CategoryId =
  | 'vegetables'
  | 'fish'
  | 'meat_poultry'
  | 'rice_grains'
  | 'oil'
  | 'grocery'
  | 'fruits'
  | 'dairy'
  | 'household'
  | 'seasonal'
  | 'imported';

export interface Division {
  id: string;
  nameEn: string;
  nameBn: string;
  lat: number;
  lng: number;
  coveragePercent: number;
  monitoredMarkets: number;
}

export interface District {
  id: string;
  divisionId: string;
  nameEn: string;
  nameBn: string;
  lat: number;
  lng: number;
}

export interface Upazila {
  id: string;
  districtId: string;
  nameEn: string;
  nameBn: string;
}

export interface Market {
  id: string;
  divisionId: string;
  districtId: string;
  upazilaId: string;
  nameEn: string;
  nameBn: string;
  addressEn: string;
  addressBn: string;
  type: 'wholesale_retail' | 'retail' | 'wholesale';
  lat: number;
  lng: number;
  coveragePercent: number;
  inspectorName: string;
  lastUpdated: string;
}

export interface Category {
  id: CategoryId;
  nameEn: string;
  nameBn: string;
  icon: string;
  descriptionEn: string;
  descriptionBn: string;
}

export interface HistoricalPoint {
  date: string;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  nameEn: string;
  nameBn: string;
  varietyEn: string;
  varietyBn: string;
  qualityEn: string;
  qualityBn: string;
  unitEn: string;
  unitBn: string;
  emoji: string;
  accentBg: string;
  minPrice: number;
  avgPrice: number;
  maxPrice: number;
  prevPrice: number;
  priceType: PriceType;
  sourceEn: string;
  sourceBn: string;
  collectedAt: string;
  verificationStatus: VerificationStatus;
  isEssential: boolean;
  history: HistoricalPoint[];
}

export interface MarketPriceRecord {
  id: string;
  productId: string;
  marketId: string;
  minPrice: number;
  avgPrice: number;
  maxPrice: number;
  prevPrice: number;
  priceType: PriceType;
  sourceEn: string;
  sourceBn: string;
  collectorName: string;
  collectedAt: string;
  verificationStatus: VerificationStatus;
  validationFlags?: string[];
}

export interface CitizenSubmission {
  id: string;
  trackingCode: string;
  marketId: string;
  productId: string;
  price: number;
  priceType: PriceType;
  submittedAt: string;
  reporterName: string;
  photoAttached: boolean;
  photoName?: string;
  notes: string;
  status: VerificationStatus;
}

export interface ComplaintRecord {
  id: string;
  trackingCode: string;
  marketId: string;
  productId: string;
  issueType: 'overpricing' | 'hoarding' | 'no_price_board' | 'quality_issue';
  description: string;
  submittedAt: string;
  status: 'submitted' | 'under_review' | 'resolved' | 'dismissed';
}

export interface PriceAlert {
  id: string;
  productId: string;
  targetPrice: number;
  condition: 'below' | 'above';
  active: boolean;
}

export interface Announcement {
  id: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  date: string;
  departmentEn: string;
  departmentBn: string;
  priority: 'high' | 'normal';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userName: string;
  role: UserRole;
  action: string;
  target: string;
  details: string;
}

