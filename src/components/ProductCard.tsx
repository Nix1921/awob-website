import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const price = product.variants[0].price;
  const hasVariants = product.variants.length > 1 || product.variants[0].optionValue !== 'Default Title';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group"
    >
      <Link to={`/products/${product.handle}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-earth-100">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span className="block w-full bg-earth-50/90 backdrop-blur-sm text-bamboo-900 py-3 rounded-full text-sm uppercase tracking-widest text-center">
              View Product
            </span>
          </div>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-bamboo-500 uppercase tracking-widest mb-1">{product.collection}</p>
            <h3 className="font-serif text-xl text-bamboo-900">{product.title}</h3>
          </div>
          <div className="text-right">
            <span className="text-bamboo-800 font-medium">${price.toFixed(2)}</span>
            {hasVariants && (
              <p className="text-xs text-bamboo-500 mt-0.5">
                {product.variants.map(v => v.optionValue).join(' / ')}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
