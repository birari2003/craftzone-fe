import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface Review {
  id: number;
  productId: number;
  customerId: number;
  orderId: number | null;
  rating: number;
  comment: string | null;
  createdAt: string;
  customer: { id: number; name: string };
}

export interface ReviewsResponse {
  reviews: Review[];
  count: number;
  averageRating: number | null;
}

export async function fetchProductReviews(productId: number): Promise<ReviewsResponse> {
  return apiRequest<ReviewsResponse>(API_URLS.productReviews(productId), { token: null });
}

// Only allowed if the customer has a delivered order containing this product.
export async function addReview(productId: number, rating: number, comment?: string): Promise<Review> {
  return apiRequest<Review>(API_URLS.productReviews(productId), {
    method: 'POST',
    body: { rating, comment },
  });
}

export async function deleteReview(id: number): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(API_URLS.reviewById(id), { method: 'DELETE' });
}
