import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
export default function Gallery({images,title='Product gallery',className=''}) {
  const [index,setIndex] = useState(null);
  const dialog=useRef(null);
  const activeButton=useRef(null);
  function close(){setIndex(null);requestAnimationFrame(()=>activeButton.current?.focus());}
  function step(dir){setIndex(i=>((i??0)+dir+images.length)%images.length);}
  useEffect(()=>{
    if(index===null) return;
    dialog.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow='hidden';
    function key(e){
      if(e.key==='Escape') close();
      if(e.key==='ArrowLeft') step(-1);
      if(e.key==='ArrowRight') step(1);
      if(e.key==='Tab'){
        const controls=dialog.current?.querySelectorAll('button');
        if(!controls?.length) return;
        const first=controls[0],last=controls[controls.length-1];
        if(e.shiftKey && (document.activeElement===first||document.activeElement===dialog.current)){e.preventDefault();last.focus();}
        else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
      }
    }
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('keydown',key);document.body.style.overflow=previous;};
  },[index===null]);
  return <><div className={`gallery-grid ${className}`}>{images.map((item,i)=><button key={item.src} className="gallery-tile" aria-label={`Enlarge ${item.alt || title} ${i+1}`} onClick={e=>{activeButton.current=e.currentTarget;setIndex(i);}}><img src={item.src} alt={item.alt || title} loading="lazy"/><span className="gallery-zoom"><ZoomIn size={19}/></span>{item.caption&&<span className="gallery-caption">{item.caption}</span>}</button>)}</div>
    {index!==null&&<div className="lightbox" onClick={close}><div className="lightbox-panel" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={dialog} onClick={e=>e.stopPropagation()}><button className="lightbox-close icon-btn" onClick={close} aria-label="Close image"><X /></button><div className="lightbox-photo"><button className="icon-btn lightbox-prev" onClick={()=>step(-1)} aria-label="Previous image"><ChevronLeft /></button><img src={images[index].src} alt={images[index].alt||title}/><button className="icon-btn lightbox-next" onClick={()=>step(1)} aria-label="Next image"><ChevronRight /></button></div><p>{images[index].caption || title} · {index+1} / {images.length}</p></div></div>}
  </>;
}
