export const API_MODE: 'local' | 'production' = 'local';

const LOCAL_API_BASE_URL = 'http://localhost:5000';
const PRODUCTION_API_BASE_URL = 'https://api.ecraft.com';

export const API_BASE_URL =
  API_MODE === 'local' ? LOCAL_API_BASE_URL : PRODUCTION_API_BASE_URL;

function createApiUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export const API_URLS = {
  admins: createApiUrl('/api/admins'),
  adminById: (id: string | number) => createApiUrl(`/api/admins/${id}`),
  customers: createApiUrl('/api/customers'),
  customerById: (id: string | number) => createApiUrl(`/api/customers/${id}`),
  orders: createApiUrl('/api/orders'),
  orderById: (id: string | number) => createApiUrl(`/api/orders/${id}`),
  products: createApiUrl('/api/products'),
  productById: (id: string | number) => createApiUrl(`/api/products/${id}`),
  categories: createApiUrl('/api/categories'),
};

export const BASE_URL = createApiUrl('/api');
