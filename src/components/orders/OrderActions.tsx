// Next.js Client Component - Required for interactive functionality
'use client';

// Next.js Client Component - Uses React hooks and browser APIs
import { useState } from 'react';
// Next.js Navigation - useRouter for programmatic navigation
import { useRouter } from 'next/navigation';
import { Order } from '@/lib/types';

interface OrderActionsProps {
  order: Order;
}

// Next.js Client Component - Handles interactive order actions with 'use client'
// Client Components can use React hooks, event handlers, and browser APIs
export default function OrderActions({ order }: OrderActionsProps) {
  // Next.js Navigation - useRouter hook for programmatic navigation
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState(order.status);
  
  const updateOrderStatus = async (newStatus: Order['status']) => {
    setIsProcessing(true);
    try {
      // Next.js API Routes - Client-side data fetching from API route
      const response = await fetch(`/api/orders/${order.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update order status');
      }
      
      setStatus(newStatus);
      // Next.js Navigation - Refresh to get updated server data
      router.refresh(); // Refresh the page to show updated data
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    } finally {
      setIsProcessing(false);
    }
  };
  
  const duplicateOrder = async () => {
    setIsProcessing(true);
    try {
      const { id, created_at, updated_at, ...orderData } = order;
      // Next.js API Routes - Client-side request to create duplicate
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...orderData,
          customer_name: `${order.customer_name} (Copy)`,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to duplicate order');
      }
      
      const result = await response.json();
      // Next.js Navigation - Programmatic navigation to new order
      router.push(`/orders/${result.data.id}`);
      router.refresh();
    } catch (error) {
      console.error('Error duplicating order:', error);
      alert('Failed to duplicate order');
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <div className="bg-green-50 p-6 rounded-lg mb-6">
      <h3 className="text-lg font-semibold mb-4">Order Actions</h3>
      
      <div className="space-y-4">
        {/* Status Update */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Update Status:
          </label>
          <div className="flex flex-wrap gap-2">
            {(['pending', 'processing', 'completed', 'cancelled'] as const).map((statusOption) => (
              <button
                key={statusOption}
                onClick={() => updateOrderStatus(statusOption)}
                disabled={isProcessing || status === statusOption}
                className={`px-3 py-2 rounded text-sm font-medium ${
                  status === statusOption
                    ? 'bg-gray-600 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {statusOption.charAt(0).toUpperCase() + statusOption.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        {/* Additional Actions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Other Actions:
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={duplicateOrder}
              disabled={isProcessing}
              className="bg-purple-600 text-white px-3 py-2 rounded text-sm font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Duplicate Order
            </button>
            
            <button
              onClick={() => window.print()}
              className="bg-gray-600 text-white px-3 py-2 rounded text-sm font-medium hover:bg-gray-700"
            >
              Print Order
            </button>
          </div>
        </div>
      </div>
      
      <p className="text-sm text-green-600 mt-4">
        This is a client component with interactive elements and React hooks.
      </p>
    </div>
  );
}