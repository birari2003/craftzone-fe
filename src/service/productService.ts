import { API_URLS } from '../utils/urls';
import { apiRequest, isMissingEndpointError } from './apiClient';

export interface Product {
  id: string;
  name: string;
  emoji: string;
  category: string;
  price: string;
  tag: string;
  tagColor: string;
  tagText: string;
  img: string;
  desc: string;
  options: string[];
}

export interface Category {
  id: string;
  name: string;
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    return await apiRequest<Product[]>(API_URLS.products);
  } catch (error) {
    if (isMissingEndpointError(error)) return [];
    throw error;
  }
}

export async function fetchProductById(id: string): Promise<Product | null> {
  try {
    return await apiRequest<Product>(API_URLS.productById(id));
  } catch (error) {
    if (isMissingEndpointError(error)) return null;
    throw error;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    return await apiRequest<Category[]>(API_URLS.categories);
  } catch (error) {
    if (isMissingEndpointError(error)) return [];
    throw error;
  }
}
