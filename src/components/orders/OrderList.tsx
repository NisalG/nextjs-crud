// Next.js Client Component - Required for interactive functionality
'use client';

// Next.js Client Component - Uses React hooks and browser APIs
import { useState } from 'react';
import Link from 'next/link';
// Next.js Navigation - useRouter for programmatic navigation
import { useRouter } from 'next/navigation';
import { Order, OrderItem } from '@/lib/types';
import { orderApi } from '@/lib/api';

interface OrderListProps {
  initialData: Order[];
  currentPage: number;
  totalPages?: number;
}

// Next.js Client Component - Interactive order list with 'use client' directive
// Receives server data as props and provides interactive features
export default function OrderList({ initialData, currentPage, totalPages = 1 }: OrderListProps) {
  // Next.js Navigation - useRouter hook for programmatic navigation
  const router = useRouter();
  console.log('initialData', initialData);
  const [orders, setOrders] = useState(initialData || []);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this order?')) return;
    
    setIsDeleting(id);
    
    try {
      await orderApi.delete(id);
      // Optimistically update the UI
      setOrders(orders.filter(order => order.id !== id));
    } catch (error) {
      console.error('Error deleting order:', error);
      alert('Failed to delete order. Please try again.');
    } finally {
      setIsDeleting(null);
    }
  };
  
  // Handle case where initialData might be undefined or empty
  if (!initialData || initialData.length === 0) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <p className="text-gray-500">No orders found.</p>
        {/* Next.js Navigation - Link to create order page */}
        <Link
          href="/orders/create"
          className="inline-block mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Create Your First Order
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <div key={order.id} className="bg-white shadow rounded-lg overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Order #{order.id}</h3>
              <p className="text-sm text-gray-500">Customer: {order.customer_name}</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 text-xs rounded-full ${
                order.status === 'completed' ? 'bg-green-100 text-green-800' :
                order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {order.status}
              </span>
              <button
                onClick={() => handleDelete(order.id)}
                disabled={isDeleting === order.id}
                className="text-red-500 hover:text-red-700 disabled:opacity-50"
                title="Delete order"
              >
                {isDeleting === order.id ? 'Deleting...' : '🗑️'}
              </button>
            </div>
          </div>
          
          <div className="p-4">
            <h4 className="font-medium mb-2">Order Items</h4>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{item.product_name}</p>
                    <p className="text-sm text-gray-500">SKU: {item.product_sku}</p>
                    <p className="text-sm">Qty: {item.quantity} × {item.unit_price.formatted}</p>
                    {item.description && (
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    )}
                  </div>
                  <span className="font-medium">{item.total_price.formatted}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t flex justify-between items-center">
              <span className="text-sm text-gray-500">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-lg font-bold">{order.total_price.formatted}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    
      
      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <div className="flex space-x-2">
            {currentPage > 1 && (
              <Link
                href={`/orders?page=${currentPage - 1}`}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Previous
              </Link>
            )}
            
            {/* Next.js Navigation - Pagination with Link components */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Link
                key={page}
                href={`/orders?page=${page}`}
                className={`px-4 py-2 rounded ${
                  page === currentPage
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {page}
              </Link>
            ))}
            
            {currentPage < totalPages && (
              <Link
                href={`/orders?page=${currentPage + 1}`}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}