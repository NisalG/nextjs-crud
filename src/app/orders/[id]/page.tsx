// Next.js App Router - Dynamic route for individual order details (/orders/[id])
// Located in src/app/orders/[id]/page.tsx - [id] creates a dynamic route segment
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { orderApi } from '@/lib/api';
import { OrderResponse } from '@/lib/types';
// import React from 'react';
import OrderActions from '@/components/orders/OrderActions';

// Next.js Server Component - Dynamic route with server-side rendering
// Next.js Dynamic Routes - params.id contains the dynamic route parameter
export default async function OrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  try {
    // Next.js Data Fetching - Server-side data fetching with dynamic params
    // params.id is automatically provided by App Router from the URL segment
    const orderResponse = await orderApi.getOne(parseInt(params.id));
    const order = orderResponse.data;
    
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Order #{order.id}</h1>
          <div className="space-x-2">
            {/* Next.js Navigation - Link components for client-side routing */}
            <Link
              href="/orders"
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
            >
              Back to Orders
            </Link>
            {/* Next.js Dynamic Routes - Link to nested dynamic route */}
            <Link
              href={`/orders/${order.id}/edit`}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Edit Order
            </Link>
          </div>
        </div>
        
        {/* Next.js Client Component - Interactive component with 'use client' */}
        {/* Server Component passes data to Client Component as props */}
        <OrderActions order={order} />

        <div className="bg-white shadow rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">Order Details</h2>
              <dl className="space-y-2">
                <div>
                  <dt className="font-medium">Product</dt>
                  <dd>{order.items[0]?.product_name || 'N/A'}</dd>
                </div>
                <div>
                  <dt className="font-medium">Quantity</dt>
                  <dd>{order.items[0]?.quantity || 'N/A'}</dd>
                </div>
                <div>
                  <dt className="font-medium">Total Price</dt>
                  <dd>$
                    {(() => {
                      const amount = typeof order.total_price === 'number' 
                        ? order.total_price 
                        : (order.total_price as any)?.amount || 0;
                      return typeof amount === 'number' ? amount.toFixed(2) : '0.00';
                    })()}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">Status</dt>
                  <dd>
                    <span className={`px-2 py-1 rounded text-xs ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold mb-2">Customer Details</h2>
              <dl className="space-y-2">
                <div>
                  <dt className="font-medium">Name</dt>
                  <dd>{order.customer_name}</dd>
                </div>
                <div>
                  <dt className="font-medium">Email</dt>
                  <dd>{order.customer_email}</dd>
                </div>
              </dl>
            </div>
          </div>
          
          {order.created_at && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Created: {new Date(order.created_at).toLocaleDateString()}
              </p>
              {order.updated_at && order.updated_at !== order.created_at && (
                <p className="text-sm text-gray-500">
                  Updated: {new Date(order.updated_at).toLocaleDateString()}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}

// Next.js SEO Optimization - Dynamic metadata generation using generateMetadata
// This function runs on the server and generates metadata based on the dynamic route
export async function generateMetadata({
  params,
}: {
  params: { id: string };
}) {
  try {
    const orderResponse = await orderApi.getOne(parseInt(params.id));
    const order = orderResponse.data;
    
    return {
      title: `Order #${order.id} - ${order.product_name}`,
      description: `Order details for ${order.product_name} purchased by ${order.customer_name}`,
    };
  } catch (error) {
    return {
      title: 'Order Not Found',
      description: 'The requested order could not be found.',
    };
  }
}

// Next.js Static Generation - generateStaticParams for pre-rendering dynamic routes
// This function can be used to generate static pages at build time for known IDs
// Currently returns empty array to use Server-Side Rendering (SSR) instead
export async function generateStaticParams() {
  // You can fetch all order IDs for static generation
  // For now, we'll return an empty array and rely on SSR
  return [];
}
