import PageHero from '../components/PageHero.jsx';
import ProductCards from '../components/ProductCards.jsx';
import CTA from '../components/CTA.jsx';
export default function Products(){return <><PageHero title="Our products" description="Explore our range of metal containers, raw materials and engineering components." image="/images/hero-metal.webp"/><section className="section"><div className="container"><div className="section-header"><div><h2>Find the right packaging solution.</h2><p>Browse a category to see the corresponding product photographs.</p></div></div><ProductCards/></div></section><CTA/></>;}
