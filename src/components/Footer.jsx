import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import Brand from './Brand.jsx';
export default function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div className="footer-brand-col"><Brand footer/><p>Manufacturer and exporter of metal packaging and engineering products. Supporting paint, chemical and adhesive industries with dependable packaging solutions.</p><Link to="/quality-policy" className="footer-quality">Our quality policy <ArrowUpRight size={15}/></Link></div>
      <div><h3>Company</h3><Link to="/about-us">About us</Link><Link to="/quality-policy">Quality policy</Link><Link to="/clients">Our clients</Link><Link to="/contact-us">Contact us</Link><Link to="/feedback">Feedback</Link></div>
      <div><h3>Products</h3><Link to="/product/metal-product">Metal products</Link><Link to="/product/raw-materials">Raw materials</Link><Link to="/product/moulds">Moulds</Link><Link to="/product/accessories">Accessories</Link><Link to="/product/small-cans">Small cans</Link></div>
      <div className="footer-contact"><h3>Head office</h3><p><MapPin size={18}/> <span>S-53, Phase III, Kasba Industrial Estate, Kolkata – 700107, India</span></p><a href="tel:+913324422521"><Phone size={17}/> +91 33 2442 2521</a><a href="tel:+919038030709"><Phone size={17}/> +91 90380 30709</a><a href="mailto:info@lintaspackaging.com"><Mail size={17}/> info@lintaspackaging.com</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Lintas Packaging Private Limited. All rights reserved.</span><Link to="/contact-us">Contact &amp; support <ArrowUpRight size={14}/></Link></div>
  </div></footer>;
}
