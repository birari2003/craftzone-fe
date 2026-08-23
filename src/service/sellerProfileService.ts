import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface SellerProfile {
  id: number;
  userId: number;
  storeName: string;
  storeDescription: string | null;
  upiId: string | null;
  gstNumber: string | null;
  qrImageUrl: string | null;
  user: { id: number; name: string; email: string };
}

// Public endpoint — no auth required. Used during checkout to show a seller's
// UPI ID / QR code for the online-payment step, one seller at a time.
export async function fetchSellerProfile(sellerId: number): Promise<SellerProfile> {
  return apiRequest<SellerProfile>(API_URLS.sellerProfile(sellerId), { token: null });
}
