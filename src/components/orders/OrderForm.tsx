// Next.js Client Component - Required for interactive form functionality
'use client';

// Next.js Client Component - Uses React hooks for form state management
import { useState } from 'react';
import { CreateOrderRequest, CreateOrderItemRequest, Price } from '@/lib/types';

interface OrderFormProps {
  onSubmit: (order: CreateOrderRequest) => void;
  isSubmitting?: boolean;
  initialData?: CreateOrderRequest;
}

// Next.js Client Component - Order form with 'use client' directive
// Handles form state, validation, and submission
export default function OrderForm({ 
  onSubmit, 
  isSubmitting = false, 
  initialData 
}: OrderFormProps) {
  interface FormData {
    customer_name: string;
    customer_email: string;
    customer_first_name: string;
    customer_last_name: string;
    customer_initials: string;
    product_name: string;
    quantity: number;
    total_price: number;
    status: string;
  }

  const [formData, setFormData] = useState<FormData>({
    customer_name: initialData?.customer_name || '',
    customer_email: initialData?.customer_email || '',
    customer_first_name: initialData?.customer_first_name || '',
    customer_last_name: initialData?.customer_last_name || '',
    customer_initials: initialData?.customer_initials || '',
    product_name: initialData?.items?.[0]?.product_name || '',
    quantity: initialData?.items?.[0]?.quantity || 1,
    total_price: typeof initialData?.total_price === 'object' 
      ? initialData.total_price.amount 
      : initialData?.total_price || 0,
    status: initialData?.status || 'pending',
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'total_price' ? Number(value) : value,
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create a new order object with the required payload format
    const newOrder: CreateOrderRequest = {
      customer_name: formData.customer_name,
      customer_email: formData.customer_email || undefined,
      customer_first_name: formData.customer_first_name || undefined,
      customer_last_name: formData.customer_last_name || undefined,
      customer_initials: formData.customer_initials || undefined,
      status: formData.status as any,
      items: [
        {
          product_id: 123, // You might want to make this dynamic
          quantity: formData.quantity,
          product_name: formData.product_name || 'Sample Product',
          product_sku: 'SKU-123', // You might want to make this dynamic
          description: formData.product_name ? `${formData.product_name} - Sample Item` : 'Sample Product',
          // unit_price: typeof formData.total_price === 'number' 
          //   ? formData.total_price / (formData.quantity || 1) 
          //   : formData.total_price.amount / (formData.quantity || 1)
          unit_price: formData.total_price / (formData.quantity || 1),
        }
      ],
      total_price: formData.total_price,
      product_name: formData.product_name,
      quantity: formData.quantity
    };
    
    // Log the data being sent for debugging
    console.log('Submitting order:', JSON.stringify(newOrder, null, 2));
    
    // Submit the order data
    onSubmit(newOrder);
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Customer Information</h3>
          
          <div className="mb-4">
            <label htmlFor="customer_name" className="block text-sm font-medium text-gray-700 mb-1">
              Customer Name *
            </label>
            <input
              type="text"
              id="customer_name"
              name="customer_name"
              value={formData.customer_name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="customer_email" className="block text-sm font-medium text-gray-700 mb-1">
              Customer Email
            </label>
            <input
              type="email"
              id="customer_email"
              name="customer_email"
              value={formData.customer_email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Order Details</h3>
          
          <div className="mb-4">
            <label htmlFor="product_name" className="block text-sm font-medium text-gray-700 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              id="product_name"
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Quantity *
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label htmlFor="total_price" className="block text-sm font-medium text-gray-700 mb-1">
                Total Price ($)
              </label>
              <input
                type="number"
                id="total_price"
                name="total_price"
                min="0"
                step="0.01"
                value={formData.total_price}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : (initialData ? 'Update Order' : 'Create Order')}
        </button>
      </div>
    </form>
  );
}