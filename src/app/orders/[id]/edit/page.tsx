// Next.js Client Component - Required for interactive functionality
// Next.js Dynamic Routes - Edit page for specific order (/orders/[id]/edit)
'use client';

// Next.js Client Component - Uses React hooks and browser APIs
import { useState, useEffect } from 'react';
// Next.js Navigation - useRouter for programmatic navigation
import { useRouter } from 'next/navigation';
import OrderForm from '@/components/orders/OrderForm';
import { Order, CreateOrderRequest, Price } from '@/lib/types';

// conversion function
const convertOrderToCreateRequest = (order: Order): CreateOrderRequest => {
  return {
    customer_name: order.customer_name,
    customer_email: order.customer_email,
    customer_first_name: order.customer_first_name,
    customer_last_name: order.customer_last_name,
    customer_initials: order.customer_initials,
    status: order.status,
    items: order.items.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      product_name: item.product_name,
      product_sku: item.product_sku,
      description: item.description,
      unit_price: typeof item.unit_price === 'object' 
        ? (item.unit_price as Price).amount 
        : item.unit_price
    })),
    total_price: typeof order.total_price === 'object' 
      ? (order.total_price as Price).amount 
      : order.total_price,
    product_name: order.product_name,
    quantity: order.quantity
  };
};

// Next.js Dynamic Routes - Edit order page with dynamic route parameter
export default function EditOrderPage({
  params, // Next.js automatically provides params from the URL
}: {
  params: { id: string };
}) {
  // Next.js Navigation - useRouter hook for programmatic navigation
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        // Next.js API Routes - Client-side data fetching from our API route
        const response = await fetch(`/api/orders/${params.id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch order');
        }
        const result = await response.json();
        setOrder(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchOrder();
  }, [params.id]);
  
  const handleSubmit = async (orderData: CreateOrderRequest) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Next.js API Routes - Client-side update via API route
      const response = await fetch(`/api/orders/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update order');
      }
      
      // Next.js Navigation - Programmatic navigation after successful update
      router.push(`/orders/${params.id}`);
      router.refresh(); // Refresh to get updated data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="bg-white shadow rounded-lg p-6">
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (error || !order) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <h2 className="font-bold text-lg mb-2">Error</h2>
        <p className="mb-4">{error || 'Order not found'}</p>
        <button
          onClick={() => router.back()}
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Order #{order.id}</h1>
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
        initialData={order ? convertOrderToCreateRequest(order) : undefined}
      />
    </div>
  );
}