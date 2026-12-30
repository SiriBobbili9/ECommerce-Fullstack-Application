import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { data: products = [], isLoading, isError, error, refetch, isFetching } = useProducts();

  const categories = useMemo(
    () => ['All', ...new Set(products.map((product) => product.category))],
    [products]
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return <div className="py-24 text-center text-slate-600">Loading products...</div>;
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-2xl py-24 text-center">
        <h2 className="text-xl font-bold">Could not load products</h2>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <button onClick={() => refetch()} className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-white">Try again</button>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <section className="mb-9 rounded-3xl bg-slate-900 px-7 py-10 text-white md:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">Discover your next favourite</p>
        <h1 className="mt-3 max-w-2xl text-3xl font-black md:text-5xl">Everything you need, in one place.</h1>
        <p className="mt-4 max-w-xl text-slate-300">A hands-on full-stack e-commerce project. Browse the sample catalogue and add items to your cart.</p>
      </section>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-black">Featured products</h2>
          <p className="mt-1 text-sm text-slate-500">{filteredProducts.length} products found {isFetching ? '· Updating…' : ''}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <Search size={18} className="text-slate-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" className="w-full outline-none sm:w-48" />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>

      {filteredProducts.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      ) : (
        <p className="rounded-xl bg-white p-10 text-center text-slate-500">No products match your search.</p>
      )}
    </main>
  );
}
