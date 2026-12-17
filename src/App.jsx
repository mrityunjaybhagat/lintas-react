import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Quality from './pages/Quality.jsx';
import Products from './pages/Products.jsx';
import MetalProducts from './pages/MetalProducts.jsx';
import RawMaterials from './pages/RawMaterials.jsx';
import Moulds from './pages/Moulds.jsx';
import Accessories from './pages/Accessories.jsx';
import SmallCans from './pages/SmallCans.jsx';
import Clients from './pages/Clients.jsx';
import Contact from './pages/Contact.jsx';
import Feedback from './pages/Feedback.jsx';
import NotFound from './pages/NotFound.jsx';

function RouteEffects() {
  const {pathname, hash} = useLocation();
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    else window.scrollTo({top: 0, behavior: 'instant'});
    const page = pathname.replace(/\/$/,'').split('/').pop();
    document.title = page ? page.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase()) + ' | Lintas Packaging' : 'Lintas Packaging | Metal Packaging & Engineering';
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return <>
    <RouteEffects />
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/quality-policy" element={<Quality />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/metal-product" element={<MetalProducts />} />
        <Route path="/product/raw-materials" element={<RawMaterials />} />
        <Route path="/product/moulds" element={<Moulds />} />
        <Route path="/product/accessories" element={<Accessories />} />
        <Route path="/product/small-cans" element={<SmallCans />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
        {Object.entries({'/index.html':'/','/index.php':'/','/about-us.html':'/about-us','/quality-policy.html':'/quality-policy','/metal-product.html':'/product/metal-product','/clients.html':'/clients','/contact.html':'/contact-us','/contact':'/contact-us','/feedback.html':'/feedback'}).map(([from,to])=><Route key={from} path={from} element={<Navigate to={to} replace />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>;
}
