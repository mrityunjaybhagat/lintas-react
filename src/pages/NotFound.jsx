import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
export default function NotFound(){return <><PageHero title="Page not found" description="The page you requested may have moved."/><section className="section"><div className="container"><Link className="btn btn-primary" to="/">Return home</Link></div></section></>;}
