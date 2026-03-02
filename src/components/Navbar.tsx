import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-earth-50/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <button
            className="md:hidden text-bamboo-900 hover:text-bamboo-600 transition-colors"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/shop" className="text-sm uppercase tracking-widest text-bamboo-800 hover:text-bamboo-500 transition-colors">Shop</Link>
            <Link to="/about" className="text-sm uppercase tracking-widest text-bamboo-800 hover:text-bamboo-500 transition-colors">Our Story</Link>
            <Link to="/sustainability" className="text-sm uppercase tracking-widest text-bamboo-800 hover:text-bamboo-500 transition-colors">Sustainability</Link>
          </nav>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-center">
            <h1 className="font-serif text-2xl md:text-3xl tracking-wide text-bamboo-900">
              A World of Bamboo
            </h1>
          </Link>

          <div className="flex items-center gap-5">
            <Link to="/faq" className="hidden md:block text-sm uppercase tracking-widest text-bamboo-800 hover:text-bamboo-500 transition-colors">FAQ</Link>
            <button className="text-bamboo-900 hover:text-bamboo-600 transition-colors relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-bamboo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-earth-50">
          <div className="flex justify-end p-6">
            <button onClick={() => setMobileOpen(false)} className="text-bamboo-900">
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex flex-col items-center gap-8 mt-12">
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="font-serif text-3xl text-bamboo-900">Shop</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="font-serif text-3xl text-bamboo-900">Our Story</Link>
            <Link to="/sustainability" onClick={() => setMobileOpen(false)} className="font-serif text-3xl text-bamboo-900">Sustainability</Link>
            <Link to="/faq" onClick={() => setMobileOpen(false)} className="font-serif text-3xl text-bamboo-900">FAQ</Link>
            <Link to="/shipping-returns" onClick={() => setMobileOpen(false)} className="font-serif text-3xl text-bamboo-900">Shipping & Returns</Link>
          </nav>
        </div>
      )}
    </>
  );
}
