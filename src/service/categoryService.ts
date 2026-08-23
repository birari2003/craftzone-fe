import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface SubCategory {
  id: number;
  categoryId: number;
  name: string;
  slug: string | null;
  status: 'active' | 'inactive';
}

export interface Category {
  id: number;
  name: string;
  slug: string | null;
  description: string | null;
  status: 'active' | 'inactive';
  sellerId: number;
  subCategories?: SubCategory[];
}

export async function fetchCategories(): Promise<Category[]> {
  return apiRequest<Category[]>(API_URLS.categories, { token: null });
}

export async function fetchSubCategories(categoryId?: number | string): Promise<SubCategory[]> {
  const url = categoryId ? `${API_URLS.subCategories}?categoryId=${categoryId}` : API_URLS.subCategories;
  return apiRequest<SubCategory[]>(url, { token: null });
}
