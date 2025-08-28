// Next.js Server Component - Order statistics component (no 'use client' directive)
// This component renders on the server and can directly access backend resources
import { orderApi } from '@/lib/api';
import { Order } from '@/lib/types';

// Next.js Server Component - Fetches and displays order statistics
// Server Components can use async/await and access backend APIs directly
export default async function OrderStats() {
  // Next.js Data Fetching - Direct server-side data fetching (no API route needed)
  // This runs on the server only - no JavaScript sent to client
  const orders: Order[] = await orderApi.getAll(1, 100); // Get first 100 orders for stats
  
  const stats = {
    total: orders.length,
    completed: orders.filter((order: Order) => order.status === 'completed').length,
    pending: orders.filter((order: Order) => order.status === 'pending').length,
    processing: orders.filter((order: Order) => order.status === 'processing').length,
    cancelled: orders.filter((order: Order) => order.status === 'cancelled').length,
    totalRevenue: orders
      .filter((order: Order) => order.status === 'completed')
      .reduce((sum: number, order: Order) => sum + (order.total_price?.amount || 0), 0)
  };
  
  return (
    <div className="bg-blue-50 p-6 rounded-lg mb-6">
      <h3 className="text-lg font-semibold mb-4">Order Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Orders</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-2xl font-bold text-blue-600">{stats.processing}</div>
          <div className="text-sm text-gray-600">Processing</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
          <div className="text-sm text-gray-600">Cancelled</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-2xl font-bold text-purple-600">${stats.totalRevenue.toFixed(2)}</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>
      </div>
      <p className="text-sm text-blue-600 mt-4">
        This component is rendered on the server - no JavaScript is sent to the client.
      </p>
    </div>
  );
}