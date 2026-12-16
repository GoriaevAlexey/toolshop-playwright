import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { ENV } from '../config/env';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface PaginatedProducts {
  current_page: number;
  data: Product[];
  total: number;
}

export class ProductsApi {
  constructor(private readonly request: APIRequestContext) {}

  list(params: Record<string, string | number> = {}): Promise<APIResponse> {
    return this.request.get(`${ENV.apiUrl}/products`, { params });
  }

  getById(id: string): Promise<APIResponse> {
    return this.request.get(`${ENV.apiUrl}/products/${id}`);
  }

  search(query: string): Promise<APIResponse> {
    return this.request.get(`${ENV.apiUrl}/products/search`, { params: { q: query } });
  }
}
