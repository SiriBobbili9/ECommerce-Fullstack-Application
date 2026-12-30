import { ShoppingBag, ShoppingCart } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function Header() {
  const items = useCartStore((state) => state.items);
  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900">
          <ShoppingBag className="text-indigo-600" /> ShopSphere
        </Link>
        <nav className="flex items-center gap-6 text-sm font-semibold text-slate-600">
          <NavLink to="/" className="hover:text-indigo-600">Products</NavLink>
          <Link to="/cart" className="relative flex items-center gap-2 hover:text-indigo-600">
            <ShoppingCart size={19} /> Cart
            <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
