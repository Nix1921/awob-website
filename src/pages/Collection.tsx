import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getCollectionBySlug, getProductsByCollection } from '../data/products';

export default function Collection() {
  const { slug } = useParams<{ slug: string }>();
  const collection = getCollectionBySlug(slug || '');

  if (!collection) {
    return (
      <section className="pt-32 pb-24 text-center">
        <h1 className="font-serif text-4xl text-bamboo-900 mb-4">Collection not found</h1>
        <Link to="/shop" className="text-bamboo-600 hover:text-bamboo-900 transition-colors">
          Back to Shop
        </Link>
      </section>
    );
  }

  const collectionProducts = getProductsByCollection(collection.name);

  return (
    <section className="pt-32 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-bamboo-600 hover:text-bamboo-900 transition-colors mb-12"
        >
          <ArrowLeft size={16} />
          All Products
        </Link>

        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-bamboo-900 mb-4">{collection.name}</h1>
          <p className="text-bamboo-700 text-lg font-light max-w-2xl mx-auto">
            {collection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {collectionProducts.map((product, index) => (
            <ProductCard key={product.handle} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
