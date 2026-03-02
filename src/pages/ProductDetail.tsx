import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Truck, Shield, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import { getProductByHandle, getProductsByCollection } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { handle } = useParams<{ handle: string }>();
  const product = getProductByHandle(handle || '');
  const [selectedVariant, setSelectedVariant] = useState(0);

  if (!product) {
    return (
      <section className="pt-32 pb-24 text-center">
        <h1 className="font-serif text-4xl text-bamboo-900 mb-4">Product not found</h1>
        <Link to="/shop" className="text-bamboo-600 hover:text-bamboo-900 transition-colors">
          Back to Shop
        </Link>
      </section>
    );
  }

  const variant = product.variants[selectedVariant];
  const hasVariants = product.variants.length > 1 || product.variants[0].optionValue !== 'Default Title';
  const related = getProductsByCollection(product.collection)
    .filter(p => p.handle !== product.handle)
    .slice(0, 3);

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="aspect-square overflow-hidden rounded-2xl bg-earth-100"
          >
            <img
              src={product.image}
              alt={product.imageAlt}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-xs text-bamboo-500 uppercase tracking-widest mb-2">
              <Link to={`/collections/${product.collection.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="hover:text-bamboo-900 transition-colors">
                {product.collection}
              </Link>
            </p>
            <h1 className="font-serif text-3xl md:text-4xl text-bamboo-900 mb-4">{product.title}</h1>
            <p className="text-2xl text-bamboo-800 font-medium mb-8">${variant.price.toFixed(2)} AUD</p>

            {/* Variant selector */}
            {hasVariants && (
              <div className="mb-8">
                <p className="text-sm uppercase tracking-widest text-bamboo-700 mb-3">{product.variants[0].optionName}</p>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((v, i) => (
                    <button
                      key={v.sku}
                      onClick={() => setSelectedVariant(i)}
                      className={`px-5 py-2 rounded-full text-sm uppercase tracking-widest transition-colors ${
                        selectedVariant === i
                          ? 'bg-bamboo-900 text-earth-50'
                          : 'border border-bamboo-300 text-bamboo-700 hover:border-bamboo-900'
                      }`}
                    >
                      {v.optionValue}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <button className="w-full bg-bamboo-900 text-earth-50 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-bamboo-800 transition-colors mb-8">
              Add to Cart
            </button>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-earth-200 mb-8">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-bamboo-500" strokeWidth={1.5} />
                <span className="text-xs text-bamboo-600">Free shipping over $99</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield size={20} className="text-bamboo-500" strokeWidth={1.5} />
                <span className="text-xs text-bamboo-600">30-day returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Leaf size={20} className="text-bamboo-500" strokeWidth={1.5} />
                <span className="text-xs text-bamboo-600">Sustainably sourced</span>
              </div>
            </div>

            {/* Description */}
            <div
              className="text-bamboo-700 font-light leading-relaxed space-y-4 [&_p]:mb-4"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-24 pt-16 border-t border-earth-200">
            <h2 className="font-serif text-3xl text-bamboo-900 mb-12">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {related.map((p, i) => (
                <ProductCard key={p.handle} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
