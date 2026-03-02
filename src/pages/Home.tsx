import { motion } from 'motion/react';
import { ArrowRight, Leaf, Droplets, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts, collections } from '../data/products';

function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=2000"
          alt="Bamboo forest"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-earth-900/20"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-earth-50 text-sm md:text-base uppercase tracking-[0.2em] mb-6"
        >
          Sustainable Living
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-earth-50 font-light leading-tight mb-4"
        >
          Living Beautifully, <br className="hidden md:block" />
          <span className="italic">Naturally.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-earth-100/90 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10"
        >
          Sustainable bamboo homewares, bedding, and apparel — crafted for comfort, designed for the planet.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            to="/shop"
            className="inline-block bg-earth-50 text-bamboo-900 px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-bamboo-100 transition-colors duration-300"
          >
            Shop the Collection
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-earth-50 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-earth-50/30 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-1/2 bg-earth-50 absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = getFeaturedProducts();
  return (
    <section className="py-24 md:py-32 bg-earth-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-bamboo-900 mb-4">Curated Collection</h2>
            <p className="text-bamboo-700 max-w-md text-lg font-light">
              Handpicked sustainable bamboo products for a beautiful home and a healthier planet.
            </p>
          </div>
          <Link
            to="/shop"
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-bamboo-800 hover:text-bamboo-500 transition-colors"
          >
            View All Products
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {featured.map((product, index) => (
            <ProductCard key={product.handle} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section className="py-24 md:py-32 bg-earth-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-bamboo-900 mb-4">Shop by Category</h2>
          <p className="text-bamboo-700 text-lg font-light max-w-lg mx-auto">
            Explore our range of sustainable bamboo products, thoughtfully organised for easy browsing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link to={`/collections/${col.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-earth-200 mb-4">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-bamboo-900/30 group-hover:bg-bamboo-900/40 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="font-serif text-2xl md:text-3xl text-earth-50">{col.name}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SustainabilitySection() {
  return (
    <section className="py-24 md:py-32 bg-bamboo-900 text-earth-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-t-full overflow-hidden relative z-10">
              <img
                src="https://images.unsplash.com/photo-1550005809-91ad75fb315f?auto=format&fit=crop&q=80&w=1000"
                alt="Bamboo leaves"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-bamboo-700 rounded-full z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-bamboo-300 text-sm uppercase tracking-[0.2em] mb-4 block">Our Commitment</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              Why <span className="italic text-bamboo-200">Bamboo?</span>
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <Leaf size={24} className="text-bamboo-400 shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h3 className="text-xl font-medium mb-2 text-earth-100">Rapidly Renewable</h3>
                  <p className="text-bamboo-200 font-light leading-relaxed">
                    Bamboo grows up to 91cm in a single day and reaches harvest height in 3–5 years. It regrows from its own roots — no replanting needed.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Droplets size={24} className="text-bamboo-400 shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h3 className="text-xl font-medium mb-2 text-earth-100">Water-Wise</h3>
                  <p className="text-bamboo-200 font-light leading-relaxed">
                    Cotton uses ~10,000 litres per kilogram of fabric. Bamboo thrives on natural rainfall alone — no irrigation, no water stress.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Wind size={24} className="text-bamboo-400 shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h3 className="text-xl font-medium mb-2 text-earth-100">Carbon Negative</h3>
                  <p className="text-bamboo-200 font-light leading-relaxed">
                    A bamboo grove absorbs more CO₂ and releases 35% more oxygen than an equivalent stand of hardwood trees.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-bamboo-800">
              <Link
                to="/sustainability"
                className="inline-block border border-bamboo-400 text-earth-50 px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-bamboo-800 transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="py-24 md:py-32 bg-earth-50">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-bamboo-900 mb-4">Stay in the Loop</h2>
        <p className="text-bamboo-700 text-lg font-light mb-10">
          Subscribe for exclusive offers, new arrivals, and the occasional dose of bamboo wisdom. No spam, ever — just the good stuff.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-transparent border border-bamboo-300 rounded-full px-6 py-3 text-sm text-bamboo-900 placeholder:text-bamboo-400 focus:outline-none focus:border-bamboo-900 transition-colors"
          />
          <button
            type="submit"
            className="bg-bamboo-900 text-earth-50 px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-bamboo-800 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Collections />
      <SustainabilitySection />
      <Newsletter />
    </>
  );
}
