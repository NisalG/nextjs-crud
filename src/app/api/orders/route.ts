// Next.js API Routes - Custom API endpoint (src/app/api/orders/route.ts)
// This file creates API endpoints at /api/orders with different HTTP methods
import { NextRequest, NextResponse } from 'next/server';
import { orderApi } from '@/lib/api';
import { CreateOrderRequest } from '@/lib/types';

// Next.js API Routes - GET handler for fetching orders
// Next.js Data Fetching - ISR with revalidation for caching
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const perPage = parseInt(searchParams.get('per_page') || '10');
    
    // Fetch orders from the BE API
    const orders = await orderApi.getAll(page, perPage);
    console.log('Orders response:', orders);
  
    // Next.js API Routes - Response with ISR caching headers
    // ISR (Incremental Static Regeneration): Cache for 60 seconds
    return NextResponse.json(orders, {
      headers: {
        // Cache for 60 seconds, then revalidate (ISR)
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

// Next.js API Routes - POST handler for creating orders
export async function POST(request: NextRequest) {
  try {
    // Change this from Omit<Order, 'id'> to CreateOrderRequest
    const orderData: CreateOrderRequest = await request.json();
    
    // Validate required fields
    if (!orderData.customer_name || !orderData.items || orderData.items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields: customer_name and at least one order item are required' },
        { status: 400 }
      );
    }
    
    // Validate each order item
    for (const item of orderData.items) {
      if (!item.product_name || !item.quantity || item.unit_price == null) {
        return NextResponse.json(
          { error: 'Each order item must have product_name, quantity, and unit_price' },
          { status: 400 }
        );
      }
    }
    
    // Proxying to the BE API - this should now work since both expect CreateOrderRequest
    const newOrder = await orderApi.create(orderData);
    
    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

// Next.js API Routes - OPTIONS handler for CORS preflight requests
export async function OPTIONS() {
  return new NextResponse(null, { status: 200 });
}