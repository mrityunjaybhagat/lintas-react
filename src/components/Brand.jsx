import { Link } from 'react-router-dom';
export default function Brand({footer = false}) {
  return <Link to="/" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label="Lintas Packaging home">
    <img src="/images/img1.webp" alt="LPPL logo" width="98" height="51" />
    <span><strong>LINTAS PACKAGING</strong><small>PRIVATE LIMITED</small></span>
  </Link>;
}
