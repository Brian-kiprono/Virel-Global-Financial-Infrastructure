import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { MarketingLayout } from './components/layout/MarketingLayout';
import { DashboardLayout } from './dashboard/layout/DashboardLayout';

// Lazy-loaded Public Pages
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const ProductDetail = lazy(() =>
  import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail })),
);
const GlobalPayments = lazy(() =>
  import('./pages/GlobalPayments').then((m) => ({ default: m.GlobalPayments })),
);
const Pricing = lazy(() => import('./pages/Pricing').then((m) => ({ default: m.Pricing })));
const Developers = lazy(() => import('./pages/Developers').then((m) => ({ default: m.Developers })));
const ApiExplorer = lazy(() =>
  import('./pages/ApiExplorer').then((m) => ({ default: m.ApiExplorer })),
);
const PaymentDemo = lazy(() =>
  import('./pages/PaymentDemo').then((m) => ({ default: m.PaymentDemo })),
);
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Support = lazy(() => import('./pages/Support').then((m) => ({ default: m.Support })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

// Lazy-loaded Merchant Dashboard Pages
const Overview = lazy(() =>
  import('./dashboard/pages/Overview').then((m) => ({ default: m.Overview })),
);
const Analytics = lazy(() =>
  import('./dashboard/pages/Analytics').then((m) => ({ default: m.Analytics })),
);
const Transactions = lazy(() =>
  import('./dashboard/pages/Transactions').then((m) => ({ default: m.Transactions })),
);
const Customers = lazy(() =>
  import('./dashboard/pages/Customers').then((m) => ({ default: m.Customers })),
);
const Payments = lazy(() =>
  import('./dashboard/pages/Payments').then((m) => ({ default: m.Payments })),
);
const Payouts = lazy(() =>
  import('./dashboard/pages/Payouts').then((m) => ({ default: m.Payouts })),
);
const Billing = lazy(() =>
  import('./dashboard/pages/Billing').then((m) => ({ default: m.Billing })),
);
const Disputes = lazy(() =>
  import('./dashboard/pages/Disputes').then((m) => ({ default: m.Disputes })),
);
const Reports = lazy(() =>
  import('./dashboard/pages/Reports').then((m) => ({ default: m.Reports })),
);
const Settings = lazy(() =>
  import('./dashboard/pages/Settings').then((m) => ({ default: m.Settings })),
);

const RouteFallback: React.FC = () => (
  <div className="min-h-[50vh] flex items-center justify-center p-8">
    <div className="w-full max-w-md space-y-3">
      <div className="h-4 bg-[#E2E6EE] rounded animate-pulse w-1/2" />
      <div className="h-3 bg-[#E2E6EE] rounded animate-pulse w-full" />
      <div className="h-3 bg-[#E2E6EE] rounded animate-pulse w-4/5" />
    </div>
  </div>
);

export function App() {
  return (
    <PlatformProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Public & Marketing Ecosystem */}
            <Route
              path="/"
              element={
                <MarketingLayout>
                  <Home />
                </MarketingLayout>
              }
            />
            <Route
              path="/products"
              element={
                <MarketingLayout>
                  <Products />
                </MarketingLayout>
              }
            />
            <Route
              path="/products/:slug"
              element={
                <MarketingLayout>
                  <ProductDetail />
                </MarketingLayout>
              }
            />
            <Route
              path="/global-payments"
              element={
                <MarketingLayout>
                  <GlobalPayments />
                </MarketingLayout>
              }
            />
            <Route
              path="/pricing"
              element={
                <MarketingLayout>
                  <Pricing />
                </MarketingLayout>
              }
            />
            <Route
              path="/developers"
              element={
                <MarketingLayout>
                  <Developers />
                </MarketingLayout>
              }
            />
            <Route
              path="/developers/:sectionId"
              element={
                <MarketingLayout>
                  <Developers />
                </MarketingLayout>
              }
            />
            <Route
              path="/api-explorer"
              element={
                <MarketingLayout>
                  <ApiExplorer />
                </MarketingLayout>
              }
            />
            <Route
              path="/payment-demo"
              element={
                <MarketingLayout>
                  <PaymentDemo />
                </MarketingLayout>
              }
            />
            <Route
              path="/about"
              element={
                <MarketingLayout>
                  <About />
                </MarketingLayout>
              }
            />
            <Route
              path="/support"
              element={
                <MarketingLayout>
                  <Support />
                </MarketingLayout>
              }
            />
            <Route
              path="/legal/:docType"
              element={
                <MarketingLayout>
                  <LegalPage />
                </MarketingLayout>
              }
            />

            {/* Merchant Dashboard Application */}
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Overview />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="transactions" element={<Transactions />} />
              <Route path="customers" element={<Customers />} />
              <Route path="payments" element={<Payments />} />
              <Route path="payouts" element={<Payouts />} />
              <Route path="billing" element={<Billing />} />
              <Route path="disputes" element={<Disputes />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </PlatformProvider>
  );
}

export default App;
