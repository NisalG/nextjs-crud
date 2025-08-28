// Next.js Client Component - Required for error boundaries
'use client';

import { useEffect } from 'react';

// Next.js Error Handling - Error boundary for orders route (src/app/orders/error.tsx)
// This error boundary catches errors in the orders page and provides recovery options
export default function OrdersError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Orders error:', error);
  }, [error]);
  
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
      <h2 className="font-bold text-lg mb-2">Something went wrong!</h2>
      <p className="mb-4">{error.message}</p>
      <button
        onClick={reset}
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
      >
        Try again
      </button>
    </div>
  );
}