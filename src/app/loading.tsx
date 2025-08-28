import LoadingSpinner from '@/components/LoadingSpinner';

// Next.js Loading UI - Global loading component (src/app/loading.tsx)
// This loading UI is shown when navigating between pages using App Router
// Automatically displayed during page transitions and data fetching
export default function Loading() {
  return <LoadingSpinner variant="full" message="Loading..." />;
}