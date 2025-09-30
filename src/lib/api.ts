import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  tags: string[];
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: Review[];
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  meta?: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  images?: string[];
  thumbnail?: string;
}

export interface Review {
  reviewerName: string;
  comment: string;
  rating: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const getProducts = async (limit = 30, skip = 0): Promise<ProductsResponse> => {
  const response = await axios.get(`${API_BASE_URL}/products?limit=${limit}&skip=${skip}`);
  return response.data;
};

export const searchProducts = async (query: string, limit = 30): Promise<ProductsResponse> => {
  const response = await axios.get(`${API_BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}`);
  return response.data;
};

export const getProductById = async (id: number): Promise<Product> => {
  const response = await axios.get(`${API_BASE_URL}/products/${id}`);
  return response.data;
};
