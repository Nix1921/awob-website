import { Instagram, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-earth-100 pt-20 pb-10 border-t border-earth-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h2 className="font-serif text-2xl text-bamboo-900 mb-6">A World of Bamboo</h2>
            <p className="text-bamboo-700 font-light text-sm leading-relaxed mb-6">
              Sustainable bamboo homewares, bedding, and apparel — crafted for comfort, designed for the planet.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-bamboo-600 hover:text-bamboo-900 transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
              <a href="#" className="text-bamboo-600 hover:text-bamboo-900 transition-colors"><Facebook size={20} strokeWidth={1.5} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-bamboo-900 font-medium mb-6">Shop</h3>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">All Products</Link></li>
              <li><Link to="/collections/bedding-quilts" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Bedding & Quilts</Link></li>
              <li><Link to="/collections/blankets-throws" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Blankets & Throws</Link></li>
              <li><Link to="/collections/home-living" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Home & Living</Link></li>
              <li><Link to="/collections/kitchen-dining" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Kitchen & Dining</Link></li>
              <li><Link to="/collections/clothing-apparel" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Clothing & Apparel</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-bamboo-900 font-medium mb-6">About</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Our Story</Link></li>
              <li><Link to="/sustainability" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Sustainability</Link></li>
              <li><Link to="/faq" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">FAQ</Link></li>
              <li><Link to="/shipping-returns" className="text-bamboo-700 hover:text-bamboo-900 text-sm transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-bamboo-900 font-medium mb-6">Stay in the Loop</h3>
            <p className="text-bamboo-700 font-light text-sm mb-4">
              Subscribe for exclusive offers, new arrivals, and the occasional dose of bamboo wisdom. No spam, ever.
            </p>
            <form className="flex flex-col gap-3" onSubmit={e => e.preventDefault()}>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full bg-transparent border-b border-bamboo-300 py-2 pl-2 pr-10 text-sm text-bamboo-900 placeholder:text-bamboo-400 focus:outline-none focus:border-bamboo-900 transition-colors"
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-bamboo-600 hover:text-bamboo-900 transition-colors">
                  <Mail size={18} strokeWidth={1.5} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-earth-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-bamboo-500 text-xs">
            &copy; {new Date().getFullYear()} A World of Bamboo. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/shipping-returns" className="text-bamboo-500 hover:text-bamboo-900 text-xs transition-colors">Shipping & Returns</Link>
            <Link to="/faq" className="text-bamboo-500 hover:text-bamboo-900 text-xs transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
