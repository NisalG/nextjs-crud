// Next.js App Router - Orders list route (/orders)
// Located in src/app/orders/page.tsx following App Router conventions
import Link from 'next/link';
import { orderApi } from '@/lib/api';
import OrderList from '@/components/orders/OrderList';
import { Order, PaginatedResponse } from '@/lib/types';

// Helper function to parse search params
function parseSearchParams(searchParams: { [key: string]: string | string[] | undefined }) {
  const pageParam = searchParams.page;
  let page = 1;
  
  if (Array.isArray(pageParam)) {
    page = pageParam[0] ? parseInt(pageParam[0], 10) : 1;
  } else if (pageParam) {
    page = parseInt(pageParam, 10) || 1;
  }
  
  return { page: isNaN(page) ? 1 : Math.max(1, page) };
}

// Next.js Server Component - Orders page with Server-Side Rendering (SSR)
// This async function runs on the server and fetches data during request time
export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Await the searchParams promise first
  const resolvedSearchParams = await searchParams;
  
  // Parse search params
  const { page } = parseSearchParams(resolvedSearchParams);
  
  // Next.js Data Fetching - Server-side data fetching in Server Component
  // Data is fetched on the server before the page is sent to the client
  const response = await orderApi.getAll(page, 10);
  console.log('Orders response:', response);
  
  // The API returns the array directly, not wrapped in a PaginatedResponse
  const orders = Array.isArray(response) ? response : [];
  // Since we don't have pagination info from the API, we'll use a default
  const totalPages = 1;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Orders</h1>
        {/* Next.js Navigation - Link to create order page */}
        <Link
          href="/orders/create"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Create New Order
        </Link>
      </div>
      
      {/* Next.js Client Component - Interactive order list with 'use client' */}
      {/* Server data is passed as initialData to the client component */}
      <OrderList 
        initialData={orders} 
        currentPage={page} 
        totalPages={totalPages} 
      />
    </div>
  );
}

// Next.js SEO Optimization - Page-specific metadata using Metadata API
// This metadata overrides the global metadata from layout.tsx for this route
export const metadata = {
  title: 'Orders - Order Management System',
  description: 'Browse and manage all orders',
};
