import { useEffect, useState, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import Brand from './Brand.jsx';

const products = [
  ['All products','/products'],
  ['Metal products','/product/metal-product'],
  ['Raw materials','/product/raw-materials'],
  ['Moulds / engineering items','/product/moulds'],
  ['Accessories','/product/accessories'],
  ['Small cans','/product/small-cans'],
];

export default function Header() {
  const [mobile, setMobile] = useState(false);
  const [drop, setDrop] = useState(false);
  const {pathname} = useLocation();
  const header = useRef(null);
  useEffect(() => { setMobile(false); setDrop(false); }, [pathname]);
  useEffect(() => {
    function outside(e) { if (!header.current?.contains(e.target)) {setDrop(false); setMobile(false);} }
    function escape(e) { if(e.key === 'Escape') {setDrop(false); setMobile(false);} }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape);};
  }, []);
  return <header ref={header} className="site-header">
    <div className="topbar"><div className="container topbar-inner">
      <span><MapPin size={14}/> Kolkata, West Bengal, India</span>
      <div><a href="mailto:info@lintaspackaging.com"><Mail size={14}/> info@lintaspackaging.com</a><a href="tel:+919038030709"><Phone size={14}/> +91 90380 30709</a></div>
    </div></div>
    <div className="container nav-inner">
      <Brand />
      <button className="mobile-toggle icon-btn" aria-label={mobile?'Close navigation':'Open navigation'} aria-expanded={mobile} aria-controls="site-nav" onClick={()=>{setMobile(!mobile);setDrop(false);}}>{mobile?<X/>:<Menu/>}</button>
      <nav id="site-nav" className={`nav ${mobile?'nav-open':''}`} aria-label="Main navigation" onClick={e=>{if(e.target.closest('a')){setMobile(false);setDrop(false);}}}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about-us">About Us</NavLink>
        <NavLink to="/quality-policy">Quality</NavLink>
        <div className="dropdown" onMouseLeave={()=>{if(!mobile) setDrop(false);}}>
          <button className={`nav-trigger ${pathname.startsWith('/product')?'active':''}`} aria-haspopup="true" aria-expanded={drop} onClick={e=>setDrop(current=>mobile||e.detail===0?!current:true)} onMouseEnter={()=>{if(!mobile&&window.matchMedia('(hover: hover)').matches)setDrop(true);}}>Products <ChevronDown size={15}/></button>
          {drop && <div className="dropdown-menu">{products.map(([name,url])=><NavLink key={url} to={url} onClick={()=>{setDrop(false);setMobile(false);}}>{name}</NavLink>)}</div>}
        </div>
        <NavLink to="/clients">Clients</NavLink>
        <NavLink to="/contact-us">Contact</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
        <Link to="/feedback" className="btn btn-primary nav-cta">Get a quote <ArrowUpRight size={17}/></Link>
      </nav>
    </div>
  </header>;
}
