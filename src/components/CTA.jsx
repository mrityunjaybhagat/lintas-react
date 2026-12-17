import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
export default function CTA() {
  return <section className="quote-section"><div className="container quote-inner"><div><h2>Let's discuss your packaging needs.</h2><p>Tell us your product specifications and our team can help you find the right solution.</p></div><div className="quote-actions"><Link className="btn btn-white" to="/feedback">Request a quote <ArrowUpRight size={19}/></Link><a className="quote-phone" href="tel:+919038030709"><Phone size={17}/> +91 90380 30709</a></div></div></section>;
}
