import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export const categories = [
  {title:'Metal Products', description:'Durable steel containers, drums and kegs for paint, chemicals and other industrial applications.', image:'metal-container', url:'/product/metal-product'},
  {title:'Small Cans', description:'Compact paint tin cans from ½ to 4 litres. Contact our team for availability.', image:'small-cans', url:'/product/small-cans'},
  {title:'Raw Materials', description:'Mild steel and galvanised raw materials for diverse industrial requirements.', image:'raw-meterial', url:'/product/raw-materials'},
  {title:'Moulds & Engineering', description:'Explore engineering items and metal components in our supplied catalogue.', image:'products/ex-div-eng-4', url:'/product/moulds'},
  {title:'Accessories', description:'A range of metal packaging and engineering accessories.', image:'products/ex-div-acc-7', url:'/product/accessories'},
];
export default function ProductCards({limit}) {
  return <div className="product-cards">{categories.slice(0,limit??categories.length).map(item=><Link to={item.url} key={item.url} className="product-card"><div className="product-card-image"><img src={`/images/${item.image}.webp`} alt={item.title} loading="lazy"/></div><div className="product-card-info"><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="card-arrow"><ArrowUpRight size={20}/></span></div></Link>)}</div>;
}
