// Next.js App Router - Root layout component (src/app/layout.tsx)
// This layout wraps all pages in the application and defines the HTML structure
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Next.js Styling - Global CSS with Tailwind directives

const inter = Inter({ subsets: ['latin'] });

// Next.js SEO Optimization - Global metadata using the Metadata API
// This metadata is applied to all pages unless overridden
export const metadata: Metadata = {
  title: 'Order Management System',
  description: 'Next.js CRUD application with backend',
  keywords: 'nextjs, react, crud, orders,backend',
};

// Next.js Server Component - Root layout is a Server Component by default
// Debug log to check environment variables
console.log('NEXT_PUBLIC_API_BASE_URL:', process.env.NEXT_PUBLIC_API_BASE_URL);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-blue-600 text-white p-4">
          <div className="container mx-auto">
            <h1 className="text-2xl font-bold">Order Management System</h1>
          </div>
        </header>
        <main className="container mx-auto p-4">
          {children}
        </main>
        <footer className="bg-gray-100 p-4 mt-8">
          <div className="container mx-auto text-center text-gray-600">
            Built with Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}