import { ShieldCheck, RefreshCw, UsersRound, Handshake, TrendingUp } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Awards from '../components/Awards.jsx';
import CTA from '../components/CTA.jsx';
const pillars=[
  [RefreshCw,'Continuous improvement','Continually improve our manufacturing and supply processes.'],
  [UsersRound,'Personnel development','Support the growth of our team to improve business productivity and performance.'],
  [Handshake,'Mutual relationships','Maintain mutual benefit and develop relationships with suppliers and customers.'],
  [TrendingUp,'Quality management','Continually improve the effectiveness of our quality management system, based on ISO 9001:2015 standards.']
];
export default function Quality(){return <>
  <PageHero title="Quality policy" description="A commitment to reliability, innovation, cost effectiveness and customer satisfaction." image="/images/DSCN0136.webp"/>
  <section className="section"><div className="container two-col quality-policy-intro"><div><span className="eyebrow">Our commitment</span><h2>Quality at the heart of our work.</h2><p>Lintas Packaging Private Limited is engaged in manufacturing and supplying mild steel and galvanised iron drums and kegs, with a commitment to satisfying customers by offering quality products.</p><p>Our manufacturing infrastructure enables us to handle bulk orders and customised specifications. Experienced and technically qualified professionals support our commitment to qualitative products and reliable deliveries.</p></div><div className="certificate-card"><ShieldCheck size={45}/><h3>ISO 9001:2015</h3><p>Our original company profile records certification by UKAS Quality Management in 2019, certificate number 17951.</p><small>Current certification status should be confirmed with the company.</small></div></div></section>
  <section className="section section-soft"><div className="container"><div className="section-header"><div><h2>How we pursue quality</h2><p>Four core commitments in our quality policy.</p></div></div><div className="quality-pillars">{pillars.map(([Icon,title,desc])=><article key={title}><Icon size={32}/><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
  <Awards/><CTA/>
</>;}
