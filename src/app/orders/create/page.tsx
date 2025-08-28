// Next.js Client Component - Required for interactive functionality
// Next.js App Router - Order creation route (/orders/create)
'use client';

// Next.js Client Component - Uses React hooks and browser APIs
import { useState } from 'react';
// Next.js Navigation - useRouter for programmatic navigation
import { useRouter } from 'next/navigation';
import OrderForm from '@/components/orders/OrderForm';
import { CreateOrderRequest } from '@/lib/types';
import { orderApi } from '@/lib/api';
import React from 'react';

// Next.js Client Component - Create order page with interactive form
export default function CreateOrderPage() {
  // Next.js Navigation - useRouter hook for programmatic navigation
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleSubmit = async (orderData: CreateOrderRequest) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const response = await orderApi.create(orderData);
      if (!response.success) {
        throw new Error(response.message || 'Failed to create order');
      }
      
      // Next.js Navigation - Programmatic navigation after successful creation
      router.push('/orders');
      router.refresh(); // Refresh to show updated data
    } catch (err) {
      console.error('Error creating order:', err);
      setError(err instanceof Error ? err.message : 'Failed to create order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Create New Order</h1>
        <button
          onClick={() => router.back()}
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        >
          Cancel
        </button>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <OrderForm 
        onSubmit={handleSubmit} 
        isSubmitting={isSubmitting} 
      />
    </div>
  );
}