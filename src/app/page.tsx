// Next.js App Router - This file represents the root route (/)
// Located in src/app/page.tsx following App Router file-based routing conventions
import Link from 'next/link';
import Image from 'next/image';
import { orderApi } from '@/lib/api';
import OrderStats from '@/components/orders/OrderStats';

// Next.js Server Component - This is a Server Component by default (no 'use client' directive)
// Server Components render on the server, can use async/await, and have access to backend resources
export default async function HomePage() {
  // Next.js Data Fetching - Server-Side Rendering (SSR) with ISR
  // This async function runs on the server and fetches data during build/request time
  // ISR (Incremental Static Regeneration): Combined with 'export const revalidate = 60'
  const orders = await orderApi.getAll(1, 5);
  console.log('Orders response:', orders);
  
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Welcome to Order Management</h2>
        <p className="mb-4">
          This application demonstrates Next.js features with a backend.
        </p>
        {/* Next.js Navigation - Using Link component for client-side navigation */}
        {/* Link component provides prefetching and optimized routing */}
        <Link 
          href="/orders" 
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          View All Orders
        </Link>
      </div>
      
      {/* Next.js Image Optimization - Using next/image for automatic optimization */}
      {/* Features: lazy loading, responsive images, WebP conversion, size optimization */}
      <div className="mb-8">
        <Image
          src="/nextjs-logo.png"
          alt="Next.js Logo"
          width={200}
          height={100}
          className="mb-4"
        />
        <p>Next.js provides automatic image optimization</p>
      </div>
      
      {/* Next.js Server Component Example - OrderStats renders on the server */}
      {/* Server Components can access backend resources directly without API calls */}
      <OrderStats />

    {/* Recent orders (SSR with ISR) */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
        {orders.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {orders.map((order) => (
              <li key={order.id} className="py-3">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Order #{order.id}</p>
                    <p className="text-gray-600">{order.customer_name}</p>
                    <p className="text-sm text-gray-500">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.total_price.formatted}</p>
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
              </li>
            ))}
          </ul>
        ) : (
          <p>No orders found.</p>
        )}
        {/* Next.js Navigation - Another Link component for client-side routing */}
        <Link 
          href="/orders" 
          className="text-blue-500 hover:text-blue-700 mt-4 inline-block"
        >
          View all orders →
        </Link>
      </div>
    </div>
  );
}

// Next.js ISR (Incremental Static Regeneration) - Revalidate this page every 60 seconds
// This enables static generation with automatic revalidation for fresh data
// Combined with Server Components, this provides optimal performance and fresh data
export const revalidate = 60;
