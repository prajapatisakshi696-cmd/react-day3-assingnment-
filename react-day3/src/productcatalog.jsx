import React, { useState, useEffect } from "react";

const sampleProducts = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299, inStock: true, image: '/laptop.jpg' },
  { id: 2, name: 'Cotton T-Shirt', category: 'Clothing', price: 29, inStock: false, image: '/tshirt.jpg' },
  { id: 3, name: 'React Handbook', category: 'Books', price: 39, inStock: true, image: '/book.jpg' }
];

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-3 shadow-sm flex flex-col" key={product.id}>
      <div className="h-40 flex items-center justify-center overflow-hidden mb-3">
        <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
      </div>
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.category}</p>
      <div className="mt-auto flex items-center justify-between">
        <span className="font-bold">${product.price}</span>
        <span className={`text-xs px-2 py-1 rounded ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {product.inStock ? 'In stock' : 'Out of stock'}
        </span>
      </div>
    </div>
  );
}

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const categories = ['All', ...Array.from(new Set(sampleProducts.map(p => p.category)))];

  const filtered = products.filter(p => {
    if (category !== 'All' && p.category !== category) return false;
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dynamic Product Catalog</h1>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded ${category === cat ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          aria-label="search"
          placeholder="Search products by name"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="border px-3 py-1 rounded" 
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin h-8 w-8 border-4 border-gray-300 border-t-blue-600 rounded-full" />
        </div>
      ) : (
        <>
          {filtered.length === 0 ? (
            <div className="text-center text-gray-600 py-10">No products found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
