// Next.js Client Component - Required for interactive functionality
'use client';

import Link from 'next/link';
import { Order } from '@/lib/types';

interface OrderCardProps {
  order: Order;
  onDelete: (id: number) => void;
  isDeleting?: boolean;
}

// Next.js Client Component - Order card with 'use client' directive
// Provides interactive delete functionality and navigation
export default function OrderCard({ order, onDelete, isDeleting = false }: OrderCardProps) {
  return (
    <div className="bg-white shadow rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{order.product_name}</h3>
          <p className="text-gray-600">{order.customer_name}</p>
          <div className="mt-2 flex items-center space-x-4">
            <span className="text-sm text-gray-500">Qty: {order.quantity}</span>
            <span className="text-sm text-gray-500">
              Total: ${order.total_price?.toFixed?.(2) ?? '0.00'}
            </span>
            <span className={`px-2 py-1 rounded text-xs ${
              order.status === 'completed' ? 'bg-green-100 text-green-800' :
              order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
              order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {order.status}
            </span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {/* Next.js Navigation - Link components for client-side routing */}
          <Link
            href={`/orders/${order.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            View
          </Link>
          {/* Next.js Dynamic Routes - Link to edit page */}
          <Link
            href={`/orders/${order.id}/edit`}
            className="text-green-500 hover:text-green-700"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(order.id!)}
            disabled={isDeleting}
            className="text-red-500 hover:text-red-700 disabled:opacity-50"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}