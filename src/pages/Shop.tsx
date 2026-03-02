import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products, collections } from '../data/products';

export default function Shop() {
  const [activeCollection, setActiveCollection] = useState<string | null>(null);

  const filtered = activeCollection
    ? products.filter(p => p.collection === activeCollection)
    : products;

  return (
    <section className="pt-32 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-bamboo-900 mb-4">All Products</h1>
          <p className="text-bamboo-700 text-lg font-light max-w-lg mx-auto">
            Our complete range of sustainable bamboo homewares, bedding, and apparel.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          <button
            onClick={() => setActiveCollection(null)}
            className={`px-5 py-2 rounded-full text-sm uppercase tracking-widest transition-colors ${
              !activeCollection
                ? 'bg-bamboo-900 text-earth-50'
                : 'border border-bamboo-300 text-bamboo-700 hover:border-bamboo-900 hover:text-bamboo-900'
            }`}
          >
            All
          </button>
          {collections.map(col => (
            <button
              key={col.slug}
              onClick={() => setActiveCollection(col.name)}
              className={`px-5 py-2 rounded-full text-sm uppercase tracking-widest transition-colors ${
                activeCollection === col.name
                  ? 'bg-bamboo-900 text-earth-50'
                  : 'border border-bamboo-300 text-bamboo-700 hover:border-bamboo-900 hover:text-bamboo-900'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filtered.map((product, index) => (
            <ProductCard key={product.handle} product={product} index={index} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-bamboo-500 text-lg mt-8">No products found in this category.</p>
        )}
      </div>
    </section>
  );
}
