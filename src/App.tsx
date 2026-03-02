import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import SustainabilityPage from './pages/SustainabilityPage';
import FAQ from './pages/FAQ';
import ShippingReturns from './pages/ShippingReturns';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/collections/:slug" element={<Collection />} />
        <Route path="/products/:handle" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/sustainability" element={<SustainabilityPage />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/shipping-returns" element={<ShippingReturns />} />
      </Route>
    </Routes>
  );
}
