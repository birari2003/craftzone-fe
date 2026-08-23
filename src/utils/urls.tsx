export const API_MODE: 'local' | 'production' = 'local';

const LOCAL_API_BASE_URL = 'http://localhost:5000';
const PRODUCTION_API_BASE_URL = 'https://api.craftzone.com';

export const API_BASE_URL =
  API_MODE === 'local' ? LOCAL_API_BASE_URL : PRODUCTION_API_BASE_URL;

function createApiUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export const API_URLS = {
  register: createApiUrl('/api/auth/register'),
  login: createApiUrl('/api/auth/login'),
  me: createApiUrl('/api/auth/me'),
  changePassword: createApiUrl('/api/auth/change-password'),

  users: createApiUrl('/api/users'),
  userById: (id: string | number) => createApiUrl(`/api/users/${id}`),

  categories: createApiUrl('/api/categories'),
  categoryById: (id: string | number) => createApiUrl(`/api/categories/${id}`),
  subCategories: createApiUrl('/api/subcategories'),
  subCategoryById: (id: string | number) => createApiUrl(`/api/subcategories/${id}`),

  products: createApiUrl('/api/products'),
  productById: (idOrSlug: string | number) => createApiUrl(`/api/products/${idOrSlug}`),

  addresses: createApiUrl('/api/addresses'),
  addressById: (id: string | number) => createApiUrl(`/api/addresses/${id}`),

  cart: createApiUrl('/api/cart'),
  cartItems: createApiUrl('/api/cart/items'),
  cartItemById: (id: string | number) => createApiUrl(`/api/cart/items/${id}`),

  orders: createApiUrl('/api/orders'),
  orderById: (id: string | number) => createApiUrl(`/api/orders/${id}`),
  orderStatus: (id: string | number) => createApiUrl(`/api/orders/${id}/status`),
  orderCancel: (id: string | number) => createApiUrl(`/api/orders/${id}/cancel`),
  orderPayment: (id: string | number) => createApiUrl(`/api/orders/${id}/payment`),
  orderPaymentReview: (id: string | number) => createApiUrl(`/api/orders/${id}/payment/review`),

  shippingAreaCheck: createApiUrl('/api/shipping-areas/check'),

  sellerProfile: (sellerId: string | number) => createApiUrl(`/api/seller-profile/${sellerId}`),

  productReviews: (productId: string | number) => createApiUrl(`/api/products/${productId}/reviews`),
  reviewById: (id: string | number) => createApiUrl(`/api/reviews/${id}`),

  wishlist: createApiUrl('/api/wishlist'),
  wishlistById: (id: string | number) => createApiUrl(`/api/wishlist/${id}`),

  validateCoupon: (code: string, sellerId: string | number, orderAmount: number) =>
    createApiUrl(`/api/coupons/validate?code=${encodeURIComponent(code)}&sellerId=${sellerId}&orderAmount=${orderAmount}`),
};

export const BASE_URL = createApiUrl('/api');

// The Floral seller/admin panel (separate codebase). Sellers and admins
// manage their store and register there, not on the customer-facing site.
export const SELLER_PANEL_BASE_URL = 'http://localhost:3000';
export const SELLER_PANEL_LOGIN_URL = `${SELLER_PANEL_BASE_URL}/login`;
export const SELLER_PANEL_REGISTER_URL = `${SELLER_PANEL_BASE_URL}/register`;
