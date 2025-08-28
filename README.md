
# Next.js CRUD Application

A sample CRUD (Create, Read, Update, Delete) application built with Next.js 14, featuring the latest App Router, TypeScript, and Tailwind CSS.

## Project Structure

```
nextjs-crud/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── orders/
│   │   │       └── route.ts
│   │   ├── orders/
│   │   │   ├── [id]/
│   │   │   │   ├── edit/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── loading.tsx
│   │   │   ├── create/
│   │   │   │   └── page.tsx
│   │   │   ├── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── error.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ClientComponent.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ServerComponent.tsx
│   │   ├── OrderForm.tsx
│   │   ├── OrderList.tsx
│   │   └── OrderCard.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   └── types.ts
│   └── middleware.ts
├── public/
│   └── nextjs-logo.png
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .env.local
└── README.md
```

## Getting Started

Create a new Next.js application with the following command:

```bash
npx create-next-app@latest nextjs-crud --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

**Flag breakdown:**
- `--typescript` or `--ts`: Use TypeScript
- `--tailwind` or `--tw`: Use Tailwind CSS
- `--eslint`: Use ESLint
- `--app`: Use the App Router (new)
- `--src-dir`: Use src/ directory
- `--import-alias "@/*"`: Set up import aliases

When prompted for Turbopack, select "Yes".

## Components

- **OrderStats (Server Component)**: Shows order statistics with data fetched on the server
- **OrderActions (Client Component)**: Provides interactive order management features with state and event handlers
- **Not Found Component**: A user-friendly 404 page with multiple navigation options
- **Loading component** provides:
  - Spinner Animation: A rotating spinner using Tailwind's animate-spin class
  - Loading Text: Clear messaging to let users know the app is loading
  - Progress Bar: A partially filled progress bar with pulse animation
  - Bouncing Dots: Three dots that bounce sequentially for additional visual interest
  - Centered Layout: Everything is vertically and horizontally centered
  - Consistent Styling: Uses the same blue color scheme as your application

## Key Next.js Features Demonstrated

This implementation showcases all the important Next.js features:

### App Router
Modern file-based routing with `/app` directory
- `src/app/` - Main app directory
- `src/app/page.tsx` - Root route (`/`)
- `src/app/orders/page.tsx` - Orders list route (`/orders`)
- `src/app/orders/[id]/page.tsx` - Dynamic order detail route (`/orders/[id]`)
- `src/app/orders/create/page.tsx` - Order creation route (`/orders/create`)
- `src/app/orders/[id]/edit/page.tsx` - Order edit route (`/orders/[id]/edit`)

### Server Components
Default components that render on the server
- `src/app/page.tsx` - Home page (async function, no 'use client')
- `src/app/orders/page.tsx` - Orders page (async function, no 'use client')
- `src/app/orders/[id]/page.tsx` - Order detail page (async function, no 'use client')
- `src/components/OrderStats.tsx` - Order statistics component (no 'use client')

### Client Components
Interactive components with 'use client' directive
- `src/app/orders/create/page.tsx` - Order creation page ('use client' directive)
- `src/app/orders/[id]/edit/page.tsx` - Order edit page ('use client' directive)
- `src/components/OrderActions.tsx` - Order actions component ('use client' directive)
- `src/components/OrderForm.tsx` - Order form component ('use client' directive)
- `src/components/OrderList.tsx` - Order list component ('use client' directive)
- `src/components/OrderCard.tsx` - Order card component ('use client' directive)
- `src/components/ApiStatus.tsx` - API status component ('use client' directive)

### Data Fetching
SSR, CSR, and ISR with revalidation
- `src/app/page.tsx` - Home page (SSR with await orderApi.getAll())
- `src/app/orders/page.tsx` - Orders page (SSR with await orderApi.getAll())
- `src/app/orders/[id]/page.tsx` - Order detail (SSR with await orderApi.getOne())
- `src/app/api/orders/route.ts` - API route (ISR with revalidate: 60)
- `src/app/page.tsx` - Home page (ISR with export const revalidate = 60)
- `src/components/OrderActions.tsx` - Client-side data fetching with useEffect

### API Routes
Custom API endpoints in `/app/api`
- `src/app/api/orders/route.ts` - Main orders API endpoint
- `src/app/api/orders/route.ts::GET()` - GET handler for fetching orders
- `src/app/api/orders/route.ts::POST()` - POST handler for creating orders
- `src/app/api/orders/route.ts::OPTIONS()` - OPTIONS handler for CORS

### Middleware
Authentication and CORS handling
- `src/middleware.ts` - Main middleware file
- `src/middleware.ts::middleware()` - Middleware function for auth and CORS
- `src/middleware.ts::config` - Middleware configuration for routes

### Image Optimization
Using Next.js Image component
- `src/app/page.tsx` - Home page (`<Image src="/nextjs-logo.png" ... />`)

### Loading UI
With loading.tsx files
- `src/app/loading.tsx` - Global loading component
- `src/app/orders/loading.tsx` - Orders page loading
- `src/app/orders/[id]/loading.tsx` - Order detail loading

### Error Handling
With error.tsx error boundaries
- `src/app/orders/error.tsx` - Orders page error boundary
- `src/app/orders/error.tsx::OrdersError()` - Error component with reset functionality

### SEO Optimization
With metadata API
- `src/app/layout.tsx::metadata` - Global metadata
- `src/app/orders/page.tsx::metadata` - Orders page metadata
- `src/app/orders/[id]/page.tsx::generateMetadata()` - Dynamic metadata for order details

### Dynamic Routes
For order details and editing
- `src/app/orders/[id]/page.tsx` - Dynamic route for order details
- `src/app/orders/[id]/edit/page.tsx` - Dynamic route for order editing
- `src/app/orders/[id]/page.tsx::params` - Accessing route parameters

### Static Generation
With generateStaticParams
- `src/app/orders/[id]/page.tsx::generateStaticParams()` - Function for generating static params

### Navigation
Using Next.js Link and router
- `src/app/page.tsx` - Home page (`<Link href="/orders">`)
- `src/app/orders/[id]/page.tsx` - Order detail (`<Link href="/orders">`, `<Link href={`/orders/${order.id}/edit`}>`)
- `src/components/OrderActions.tsx::useRouter()` - Programmatic navigation with useRouter()
- `src/app/orders/create/page.tsx::useRouter()` - Programmatic navigation

### Styling
With Tailwind CSS and CSS Modules
- `src/app/globals.css` - Global Tailwind CSS styles
- `tailwind.config.js` - Tailwind configuration
- All component files using Tailwind classes (e.g., `className="bg-blue-500"`)
- `src/app/globals.css::@tailwind` - Tailwind directives

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```env
# BE API base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

# Next.js specific configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-here

# Optional: API routes cache time (in seconds)
NEXT_PUBLIC_CACHE_TIME=60
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

5. Build for production:
```bash
npm run build
```

6. Start production server:
```bash
npm start
```

=========================================================================
# Default Redme
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
