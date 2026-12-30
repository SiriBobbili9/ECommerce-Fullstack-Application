import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="mx-auto max-w-4xl px-5 py-10">
      <h1 className="text-3xl font-black">Your cart</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-white p-10 text-center">
          <p className="text-slate-500">Your cart is empty.</p>
          <Link to="/" className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white">Continue shopping</Link>
        </div>
      ) : (
        <div className="mt-7 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg bg-slate-100 object-contain p-2" />
              <div className="min-w-0 flex-1">
                <h2 className="font-bold">{item.name}</h2>
                <p className="mt-1 text-sm text-slate-500">Quantity: {item.quantity}</p>
                <p className="mt-1 font-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
              </div>
              <button onClick={() => removeItem(item._id)} aria-label={`Remove ${item.name}`} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"><Trash2 size={19} /></button>
            </div>
          ))}
          <div className="rounded-2xl bg-white p-6 text-right">
            <p className="text-sm text-slate-500">Cart total</p>
            <p className="mt-1 text-2xl font-black">₹{total.toLocaleString('en-IN')}</p>
            <p className="mt-2 text-xs text-slate-400">Checkout will be added in a later project phase.</p>
          </div>
        </div>
      )}
    </main>
  );
}
