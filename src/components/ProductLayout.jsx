import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PageHero from './PageHero.jsx';
import Gallery from './Gallery.jsx';
import CTA from './CTA.jsx';
import {categories} from './ProductCards.jsx';

export const makeImages=(prefix,numbers,title)=>numbers.map(n=>({src:`/images/products/${prefix}-${n}.webp`,alt:`${title} sample ${n}`}));
export const range=n=>Array.from({length:n},(_,i)=>i+1);
export default function ProductLayout({title,description,cover,images,features=[],note}) {
  return <><PageHero title={title} description={description} image={cover} parent/><section className="section"><div className="container product-detail-layout">
    <aside className="product-sidebar"><h3>Product categories</h3>{categories.map(c=><Link className={c.title===title?'current':''} to={c.url} key={c.url}>{c.title}<ArrowUpRight size={15}/></Link>)}<div className="sidebar-help"><h3>Need a specification?</h3><p>Contact our team to discuss availability and requirements.</p><Link to="/feedback" className="btn btn-primary">Enquire now <ArrowUpRight size={16}/></Link></div></aside>
    <div><div className="section-header"><div><h2>Explore the catalogue</h2><p>Select an image to view it in detail.</p></div><span className="gallery-count">{images.length} images</span></div>{note&&<p className="info-note">{note}</p>}<Gallery images={images} title={title}/>{features.length>0&&<div className="product-benefits"><h2>Product benefits</h2><ul className="check-list">{features.map(f=><li key={f}><CheckCircle2 size={19}/>{f}</li>)}</ul></div>}</div>
  </div></section><CTA/></>;
}
