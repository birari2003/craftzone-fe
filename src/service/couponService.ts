import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface CouponValidation {
  valid: boolean;
  discountAmount: number;
  coupon: { code: string; discountType: 'flat' | 'percent'; discountValue: string };
}

// Validates a coupon against ONE seller's order-group amount (orders are split per seller,
// so a mixed-seller cart needs this called once per seller group at checkout time).
export async function validateCoupon(code: string, sellerId: number, orderAmount: number): Promise<CouponValidation> {
  return apiRequest<CouponValidation>(API_URLS.validateCoupon(code, sellerId, orderAmount));
}
