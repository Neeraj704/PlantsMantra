import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartSync } from "@/components/CartSync";
import { ScrollToTop } from "@/components/ScrollToTop";
import PageLoader from "./components/PageLoader";
import Layout from "./components/Layout";
import AdminLayout from "./components/admin/AdminLayout";
import AdminRoute from "./components/AdminRoute";
import Home from "./pages/Home";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";

const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart = lazy(() => import("./pages/Cart"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Auth = lazy(() => import("./pages/Auth"));
const Account = lazy(() => import("./pages/Account"));
const OrderDetail = lazy(() => import("./pages/OrderDetail"));
const Checkout = lazy(() => import("./pages/Checkout"));
const CareGuides = lazy(() => import("./pages/CareGuides"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const ShippingInfo = lazy(() => import("./pages/ShippingInfo"));
const Returns = lazy(() => import("./pages/Returns"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Guarantee = lazy(() => import("./pages/Guarantee"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const PlantFinder = lazy(() => import("./pages/PlantFinder"));
const BulkOrders = lazy(() => import("./pages/BulkOrders"));
const SaleCampaign = lazy(() => import("./pages/SaleCampaign"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AdminAuth = lazy(() => import("./pages/admin/AdminAuth"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Analytics = lazy(() => import("./pages/admin/Analytics"));
const Products = lazy(() => import("./pages/admin/Products"));
const Orders = lazy(() => import("./pages/admin/Orders"));
const AdminOrderDetail = lazy(() => import("./pages/admin/AdminOrderDetail"));
const Customers = lazy(() => import("./pages/admin/Customers"));
const Categories = lazy(() => import("./pages/admin/Categories"));
const Coupons = lazy(() => import("./pages/admin/Coupons"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));
const AdminFarmerPayouts = lazy(() => import("./pages/admin/AdminFarmerPayouts"));
const AdminCombos = lazy(() => import("./pages/admin/AdminCombos"));
const AdminSales = lazy(() => import("./pages/admin/AdminSales"));
const Banners = lazy(() => import("./pages/admin/Banners"));
const Reviews = lazy(() => import("./pages/admin/Reviews"));
const AdminProductReviews = lazy(() => import("./pages/admin/AdminProductReviews"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <VercelAnalytics />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <CartSync />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/*  Public Routes  */}
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:slug" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/account" element={<Account />} />
                <Route path="/order/:orderId" element={<OrderDetail />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/care-guides" element={<CareGuides />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/bulk-orders" element={<BulkOrders />} />
                <Route path="/sale" element={<SaleCampaign />} />
                <Route path="/sale/:slug" element={<SaleCampaign />} />
                <Route path="/about" element={<About />} />
                <Route path="/shipping" element={<ShippingInfo />} />
                <Route path="/returns" element={<Returns />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/guarantee" element={<Guarantee />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/plant-finder" element={<PlantFinder />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin/auth" element={<AdminAuth />} />
              <Route element={<AdminRoute><AdminLayout /></AdminRoute>}>
                <Route path="/admin" element={<Dashboard />} />
                <Route path="/admin/analytics" element={<Analytics />} />
                <Route path="/admin/products" element={<Products />} />
                <Route path="/admin/orders" element={<Orders />} />
                <Route path="/admin/orders/:id" element={<AdminOrderDetail />} />
                <Route path="/admin/payouts" element={<AdminFarmerPayouts />} />
                <Route path="/admin/combos" element={<AdminCombos />} />
                <Route path="/admin/sales" element={<AdminSales />} />
                <Route path="/admin/customers" element={<Customers />} />
                <Route path="/admin/categories" element={<Categories />} />
                <Route path="/admin/coupons" element={<Coupons />} />
                <Route path="/admin/banners" element={<Banners />} />
                <Route path="/admin/reviews" element={<Reviews />} />
                <Route path="/admin/reviews/:productId" element={<AdminProductReviews />} />
                <Route path="/admin/settings" element={<AdminSettings />} />

              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
