import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import ToastContainer from './components/ToastContainer';
import StoreLayout from './components/StoreLayout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import FavoritesPage from './pages/FavoritesPage';
import OrdersPage from './pages/OrdersPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminPromos from './pages/admin/AdminPromos';
import AdminSettings from './pages/admin/AdminSettings';

function NotFound() {
  return (
    <div className="container" style={{ paddingTop: '72px', textAlign: 'center' }}>
      <div className="surface-panel" style={{ padding: '60px 24px' }}>
        <div className="font-mono" style={{ color: 'var(--accent)', fontSize: '14px' }}>
          404 ERROR
        </div>
        <h1 className="font-display" style={{ fontSize: '36px', margin: '10px 0' }}>
          Sahifa topilmadi
        </h1>
        <Link to="/" className="btn btn-accent">
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <div className="nexus-backdrop" />
      <BrowserRouter>
        <Routes>
          <Route element={<StoreLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:category" element={<CatalogPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="promos" element={<AdminPromos />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </StoreProvider>
  );
}
