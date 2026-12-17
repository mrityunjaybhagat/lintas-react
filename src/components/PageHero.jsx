import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
export default function PageHero({title, description, image, parent}) {
  return <section className="page-hero"><div className="container page-hero-inner">
    <div className="page-hero-copy"><div className="breadcrumb"><Link to="/">Home</Link><ChevronRight size={14}/>{parent&&<><Link to="/products">Products</Link><ChevronRight size={14}/></>}<span>{title}</span></div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {image && <div className="page-hero-image"><img src={image} alt="" /></div>}
  </div></section>;
}
