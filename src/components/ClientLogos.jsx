import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export const clients = [
  ['Berger Paints India Limited','berger'], ['Asian Paints Ltd.','asianpaint'], ['Tata Pigments Ltd.','tatapigment'], ['Wacker Metroark Chemicals Pvt. Ltd.','wackerneuson'], ['DIC India Limited','dic'], ['Weilberger Innovative Coatings','weilberger'], ['Nerolac Paints Ltd.','nerolac'], ['Sicpa India Limited','sicpa'], ['Asian PPG','asianppg'], ['Pidilite','pidilite'], ['Nippon Paint','nippon'], ['P. C. Chandra','pcchandra'],
];
export default function ClientLogos({full=false}) {
  return <section className={`section clients-section ${full?'':'section-soft'}`}><div className="container">
    {!full && <div className="section-header"><div><span className="eyebrow">Our relationships</span><h2>Trusted by our clients.</h2><p>We value the long-standing relationships we have built with our customers.</p></div><Link to="/clients" className="text-link">View all clients <ArrowUpRight size={18}/></Link></div>}
    <div className={`clients-grid ${full?'clients-full':''}`}>{(full?clients:clients.slice(0,6)).map(([name,img])=><div key={img} className="client-logo"><img src={`/images/${img}.webp`} alt={name} loading="lazy"/>{full&&<p>{name}</p>}</div>)}</div>
  </div></section>;
}
