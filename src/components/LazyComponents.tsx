"use client";

import { lazy } from "react";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
  </div>
);

// Lazy load heavy components
export const LazyCheckout = lazy(() => import("@/app/checkout/page").then(module => ({ default: module.default })));
export const LazyOrders = lazy(() => import("@/app/orders/page").then(module => ({ default: module.default })));
export const LazyWishlist = lazy(() => import("@/app/wishlist/page").then(module => ({ default: module.default })));

// Wrapper components with Suspense
export const LazyCheckoutWrapper = () => (
  <Suspense fallback={<LoadingSpinner />}>
    <LazyCheckout />
  </Suspense>
);

export const LazyOrdersWrapper = () => (
  <Suspense fallback={<LoadingSpinner />}>
    <LazyOrders />
  </Suspense>
);

export const LazyWishlistWrapper = () => (
  <Suspense fallback={<LoadingSpinner />}>
    <LazyWishlist />
  </Suspense>
);
