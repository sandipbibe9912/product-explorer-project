import { Product } from '@/model/product';

const BASE_URL = 'https://fakestoreapi.com/products';

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(BASE_URL);

  if (!res.ok) {
    throw new Error(`Unable to load products: ${res.status}`);
  }

  return res.json();
}

export async function getProductById(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/${id}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch product: ${res.status}`);
  }

  return res.json();
}
