import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, PackageCheck, Factory, Settings2, ShieldCheck, Layers3, Globe2 } from 'lucide-react';
import ProductCards from '../components/ProductCards.jsx';
import ClientLogos from '../components/ClientLogos.jsx';
import CTA from '../components/CTA.jsx';

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="hero-photo" aria-hidden="true"></div>
      <div className="container hero-content">
        <span className="hero-kicker"><span/> Manufacturer &amp; exporter</span>
        <h1>Metal packaging.<br/>Built to <em>perform.</em></h1>
        <p>Reliable metal containers, packaging accessories and engineering products for industrial applications — made to meet your requirements.</p>
        <div className="hero-actions"><Link className="btn btn-primary" to="/products">Explore our products <ArrowRight size={20}/></Link><Link className="btn btn-outline-white" to="/contact-us">Contact our team <ArrowUpRight size={18}/></Link></div>
      </div>
      <div className="hero-caption">Illustrative metal packaging</div>
    </section>
    <section className="capabilities"><div className="container capabilities-grid">
      <div><PackageCheck/><span><strong>½–100 L</strong><small>Metal container range</small></span></div>
      <div><Settings2/><span><strong>Custom packaging</strong><small>Built to specifications</small></span></div>
      <div><Factory/><span><strong>Industrial expertise</strong><small>Manufacturing &amp; engineering</small></span></div>
      <div><Globe2/><span><strong>India &amp; beyond</strong><small>Domestic and export markets</small></span></div>
    </div></section>
    <section className="section"><div className="container">
      <div className="section-header"><div><span className="eyebrow">Our product range</span><h2>Packaging that works harder.</h2><p>Discover metal packaging solutions, raw materials and engineering components.</p></div><Link to="/products" className="text-link">View all products <ArrowUpRight size={18}/></Link></div>
      <ProductCards limit={3}/>
    </div></section>
    <section className="section section-soft"><div className="container intro-grid">
      <div className="intro-visual"><img className="intro-main" src="/images/DSCN0123.webp" alt="Metalworking at the Lintas factory" loading="lazy"/><img className="intro-inset" src="/images/workshop1.webp" alt="Lintas Packaging factory building" loading="lazy"/><div className="intro-photo-caption">Our manufacturing workshop</div></div>
      <div className="intro-copy"><span className="eyebrow">About Lintas Packaging</span><h2>Experience in metal.<br/>Commitment to quality.</h2><p>Lintas Packaging Private Limited is a manufacturer and exporter of metal packaging and engineering products, based in Kolkata, India.</p><p>Our products serve customers across the paint, chemical and adhesive industries. With an experienced team and manufacturing infrastructure, we work to meet customised requirements and provide reliable deliveries.</p><Link to="/about-us" className="text-link">Get to know us <ArrowUpRight size={18}/></Link></div>
    </div></section>
    <section className="section"><div className="container quality-home">
      <div><span className="eyebrow">Quality in every detail</span><h2>Built around customer requirements.</h2><p>Our quality policy focuses on continued improvement, professional expertise and customer satisfaction.</p><Link to="/quality-policy" className="text-link">Read our quality policy <ArrowUpRight size={18}/></Link></div>
      <div className="quality-mini-grid">
        {[[ShieldCheck,'Reliable quality','A focus on consistent manufacturing and supply.'],[Settings2,'Custom requirements','Solutions tailored to customer specifications.'],[Layers3,'Versatile materials','Mild steel, galvanised steel and metal packaging.']].map(([Icon,title,desc])=><div key={title}><Icon size={29}/><h3>{title}</h3><p>{desc}</p></div>)}
      </div>
    </div></section>
    <ClientLogos/>
    <CTA/>
  </>;
}
