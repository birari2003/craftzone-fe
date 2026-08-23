import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface ProductImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductVariant {
  id: number;
  variantType: string;
  variantValue: string;
  sku: string | null;
  stockQuantity: number;
  priceDelta: string;
  isActive: boolean;
}

export interface Product {
  id: number;
  sellerId: number;
  categoryId: number | null;
  subCategoryId: number | null;
  name: string;
  slug: string;
  sku: string | null;
  productCode: string | null;
  description: string | null;
  highlights: string[];
  specifications: Record<string, string>;
  tags: string[];
  basePrice: string;
  discountPercent: string | null;
  discountedPrice: string | null;
  isOnOffer: boolean;
  stockQuantity: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  productStatus: 'draft' | 'active' | 'inactive' | 'out_of_stock';
  deliveryTimeDays: number | null;
  freeShipping: boolean;
  shippingCharge: string | null;
  cashOnDeliveryAvailable: boolean;
  returnAvailable: boolean;
  returnWindowDays: number | null;
  category: { id: number; name: string; slug: string | null } | null;
  subCategory: { id: number; name: string; slug: string | null } | null;
  seller: { id: number; name: string; email: string; phone: string | null } | null;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface ProductListResponse {
  products: Product[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface ProductFilters {
  categoryId?: number | string;
  subCategoryId?: number | string;
  sellerId?: number | string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  page?: number;
  limit?: number;
}

function buildQuery(filters: ProductFilters = {}): string {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  });
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export async function fetchProducts(filters: ProductFilters = {}): Promise<ProductListResponse> {
  return apiRequest<ProductListResponse>(`${API_URLS.products}${buildQuery(filters)}`, { token: null });
}

export async function fetchProductBySlug(idOrSlug: string | number): Promise<Product> {
  return apiRequest<Product>(API_URLS.productById(idOrSlug), { token: null });
}
