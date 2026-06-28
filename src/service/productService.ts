import { BASE_URL } from '../utils/urls';
import { getToken } from './authService';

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
  // TODO: Replace with actual backend endpoint
  // const response = await fetch(`${BASE_URL}/products`, {
  //   headers: { 'Authorization': `Bearer ${getToken()}` },
  // });
  // if (!response.ok) throw new Error('Failed to fetch products');
  // return await response.json();

  return [];
}

export async function fetchProductById(id: string): Promise<Product | null> {
  // TODO: Replace with actual backend endpoint
  return null;
}

export async function fetchCategories(): Promise<Category[]> {
  // TODO: Replace with actual backend endpoint
  return [];
}
