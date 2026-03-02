import { motion } from 'motion/react';
import { Truck, Package, RefreshCw, Clock } from 'lucide-react';

export default function ShippingReturns() {
  return (
    <section className="pt-32 pb-24 md:pb-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-bamboo-500 mb-4">Policies</p>
          <h1 className="font-serif text-4xl md:text-5xl text-bamboo-900">Shipping & Returns</h1>
        </motion.div>

        {/* Shipping */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="font-serif text-3xl text-bamboo-900 mb-8">Shipping</h2>
          <p className="text-bamboo-700 font-light text-lg mb-8">
            We ship Australia-wide with care.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-earth-100 rounded-2xl p-6 flex gap-4">
              <Truck size={24} className="text-bamboo-500 shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-bamboo-900 mb-1">Free Shipping</h3>
                <p className="text-bamboo-700 font-light text-sm">On all orders over $99 AUD</p>
              </div>
            </div>
            <div className="bg-earth-100 rounded-2xl p-6 flex gap-4">
              <Package size={24} className="text-bamboo-500 shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-bamboo-900 mb-1">Flat Rate $9.95</h3>
                <p className="text-bamboo-700 font-light text-sm">For orders under $99 AUD</p>
              </div>
            </div>
            <div className="bg-earth-100 rounded-2xl p-6 flex gap-4">
              <Clock size={24} className="text-bamboo-500 shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-bamboo-900 mb-1">3–7 Business Days</h3>
                <p className="text-bamboo-700 font-light text-sm">Standard delivery timeframe</p>
              </div>
            </div>
            <div className="bg-earth-100 rounded-2xl p-6 flex gap-4">
              <RefreshCw size={24} className="text-bamboo-500 shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-bamboo-900 mb-1">Order Tracking</h3>
                <p className="text-bamboo-700 font-light text-sm">All orders include tracking</p>
              </div>
            </div>
          </div>

          <p className="text-bamboo-700 font-light leading-relaxed">
            Orders are dispatched within 1–2 business days. You'll receive a confirmation email with tracking details once your order is on its way.
          </p>
        </motion.div>

        {/* Returns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl text-bamboo-900 mb-8">Returns</h2>
          <p className="text-bamboo-700 font-light text-lg mb-8">
            We want you to love what you buy. If something isn't quite right:
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex gap-3 text-bamboo-700 font-light">
              <span className="text-bamboo-500">—</span>
              Returns accepted within <strong className="font-medium text-bamboo-900">30 days</strong> of purchase
            </li>
            <li className="flex gap-3 text-bamboo-700 font-light">
              <span className="text-bamboo-500">—</span>
              Items must be <strong className="font-medium text-bamboo-900">unused and in original packaging</strong>
            </li>
            <li className="flex gap-3 text-bamboo-700 font-light">
              <span className="text-bamboo-500">—</span>
              Contact us to arrange your return
            </li>
            <li className="flex gap-3 text-bamboo-700 font-light">
              <span className="text-bamboo-500">—</span>
              Refunds are processed within 5 business days of receiving your return
            </li>
          </ul>

          <div className="bg-bamboo-900 text-earth-50 rounded-2xl p-8 md:p-10">
            <p className="text-bamboo-200 font-light text-lg">
              <strong className="text-earth-50 font-medium">Faulty or damaged items?</strong> Let us know immediately and we'll sort it out — no questions asked.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
