import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-48 items-center justify-center bg-slate-100 p-5">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{product.category}</p>
        <h2 className="mt-2 min-h-12 text-base font-bold text-slate-900">{product.name}</h2>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-black text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
          <button
            onClick={() => addItem(product)}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
