import PageHero from '../components/PageHero.jsx';
import Gallery from '../components/Gallery.jsx';
import Awards from '../components/Awards.jsx';
import CTA from '../components/CTA.jsx';
import {CheckCircle2} from 'lucide-react';
const associations=['Engineering Export Promotion Council of India (EEPC)','Indian Institute of Packaging (IIP)','Federation of Association of Cottage & Small Industries (FACSI)','Indian Paint Association (IPA)','The Can Maker Gold Club (UK)','Indian Small Scale Paints Association (ISSPA)','Confederation of Indian Industry (CII)','Indian Chamber of Commerce (ICC)','Bengal Chamber of Commerce & Industries (BCC&I)'];
const photos=['workshop1','workshop3','DSCN0123','DSCN0111','DSCN0136','DSCN0138'].map((f,i)=>({src:`/images/${f}.webp`,alt:`Lintas factory workshop photograph ${i+1}`}));
export default function About(){return <>
  <PageHero title="About us" description="Industrial packaging expertise, backed by an experienced team and manufacturing infrastructure." image="/images/workshop1.webp"/>
  <section className="section"><div className="container intro-grid about-intro">
    <div className="about-copy"><span className="eyebrow">Who we are</span><h2>Made with care. Built on relationships.</h2><p>Lintas Packaging Private Limited was established with a vision to become an emerging company in India. Today, the company manufactures metal products for customers in paint, chemicals, adhesives and related industries.</p><p>Our infrastructure can accommodate customised packaging requirements. The Managing Director is supported by experienced and technically qualified professionals committed to customer satisfaction and excellence in their work.</p><p>In 2019, the company achieved ISO 9001:2015 certification, according to its original company profile.</p></div>
    <div className="about-image"><img src="/images/workshop3.webp" alt="Worker with stacks of metal sheets at Lintas Packaging"/></div>
  </div></section>
  <section className="section section-soft" id="fw"><div className="container"><div className="section-header"><div><span className="eyebrow">Manufacturing</span><h2>Inside our factory workshop</h2><p>A look at our original workshop photographs and equipment.</p></div></div><Gallery images={photos} title="Factory workshop" className="workshop-gallery"/></div></section>
  <section className="section" id="wmc"><div className="container two-col"><div><h2>Why metal containers?</h2><p>Steel is a widely recycled packaging material and a practical long-term packaging choice. Metal containers have a number of advantages:</p></div><ul className="check-list">{['Airtight packaging with suitable closures','Long shelf life for compatible contents','Durability for transportation','Protection for packaged contents','Interior coating options to improve performance','Efficient storage and handling','Convenient opening and closing of lids','Recyclability and versatility','Suitable for graphics and colours'].map(item=><li key={item}><CheckCircle2 size={19}/>{item}</li>)}</ul></div></section>
  <section className="section section-soft"><div className="container"><h2>Industry associations</h2><p>The following memberships were listed in our original company profile.</p><ul className="association-list">{associations.map(a=><li key={a}>{a}</li>)}</ul></div></section>
  <Awards/><CTA/>
</>;}
