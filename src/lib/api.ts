import { Order, ApiResponse, PaginatedResponse, CreateOrderRequest, OrderResponse } from './types';

// Debug environment variables
// console.log('All environment variables:', Object.keys(process.env).filter(key => key.startsWith('NEXT_PUBLIC_')));
// console.log('NEXT_PUBLIC_API_BASE_URL from process.env:', process.env.NEXT_PUBLIC_API_BASE_URL);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

// Custom fetch wrapper with error handling
// RequestInit - Defines options for a fetch request's initialization.
async function fetcher<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  // Construct the full URL
  const baseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const url = cleanPath.startsWith('http') ? cleanPath : `${baseUrl}/${cleanPath}`;
  
  console.log('API Request:', { 
    url, 
    method: options.method || 'GET',
    body: options.body ? JSON.parse(options.body as string) : null
  });
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    },
    ...options,
    // Ensure we don't cache POST requests
    cache: options.method === 'POST' ? 'no-store' : options.cache,
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error('API Error:', {
      status: response.status,
      statusText: response.statusText,
      url: response.url,
      error: errorData
    });
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  console.log('API Response:', {
    url: response.url,
    status: response.status,
    data: data
  });
  
  // Return the data as-is, let the caller handle the type
  return data as T;
}

// Order API methods
export const orderApi = {
  // Get all orders (with optional pagination)
  getAll: (page = 1, perPage = 10) => 
    fetcher<Order[]>(`api/orders?page=${page}&per_page=${perPage}`),
  
  // Get single order
  getOne: (id: number) => 
    fetcher<ApiResponse<Order>>(`api/orders/${id}`),
  
  // Create new order
  create: (order: CreateOrderRequest) =>
    fetcher<ApiResponse<OrderResponse>>('api/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    }),
    
  // Update existing order
  update: (id: number, order: Partial<Order>) => 
    fetcher<ApiResponse<Order>>(`api/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(order),
    }),
    
  // Delete order
  delete: (id: number) =>
    fetcher<{ success: boolean }>(`api/orders/${id}`, {
      method: 'DELETE',
    }),
};