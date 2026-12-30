import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<main className="p-12 text-center">Page not found</main>} />
      </Routes>
      <footer className="mt-16 border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        ShopSphere · React + TanStack Query learning project
      </footer>
    </div>
  );
}
