// Price type for displaying formatted prices in the UI
export interface Price {
  amount: number;
  currency: string;
  formatted: string;
  toFixed?(digits: number): string;
}

// Request types (for creating/updating orders)
export interface CreateOrderItemRequest {
  product_id: number;
  quantity: number;
  product_name: string;
  product_sku?: string;
  description?: string;
  unit_price: number; // Added as a float
}

export interface CreateOrderRequest {
  customer_name: string;
  customer_email?: string;
  customer_first_name?: string;
  customer_last_name?: string;
  customer_initials?: string;
  items: CreateOrderItemRequest[];
  total_price: number | Price;
  status?: 'pending' | 'processing' | 'completed' | 'cancelled';
  product_name?: string;
  quantity?: number;
}

// Response types (for data coming from the API)
export interface OrderItemResponse {
  id: string;
  product_id: number;
  quantity: number;
  product_name: string;
  product_sku?: string;
  description?: string;
  unit_price: Price;
  total_price: Price;
}

// creates a new type that takes all properties from CreateOrderRequest except the items and total_price properties.
export interface OrderResponse extends Omit<CreateOrderRequest, 'items' | 'total_price'> {
  id: number;
  items: OrderItemResponse[];
  total_price: Price;
  customer_email: string;
  customer_first_name: string;
  customer_last_name: string;
  customer_initials: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

// Backward compatible types (for components that haven't been updated yet)
export type OrderItem = OrderItemResponse;
export type Order = OrderResponse;

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  [key: string]: any; // Allow additional properties
}