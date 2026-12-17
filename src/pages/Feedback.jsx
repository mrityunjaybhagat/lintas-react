import { useState } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
const fields=[
  ['tbName','Contact person name','text','name'],['tbEmail','Email address','email','email'],['tbPhone','Phone number','tel','tel'],['tbFax','Fax (optional)','tel','off'],['tbAddress','Address','text','street-address'],['tbCity','City','text','address-level2'],['tbState','State','text','address-level1'],['tbCountry','Country','text','country-name'],['tbZipCode','Postal / ZIP code','text','postal-code']
];
const endpoint=import.meta.env.VITE_FEEDBACK_ENDPOINT;
export default function Feedback(){
  const [status,setStatus]=useState(null);
  const [busy,setBusy]=useState(false);
  async function submit(e){
    e.preventDefault();setStatus(null);
    const form=e.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    if(!endpoint){
      const body=fields.map(([key,label])=>`${label}: ${data[key]||'—'}`).join('\n')+'\n\nEnquiry / feedback:\n'+data.tbQuery;
      window.location.href=`mailto:info@lintaspackaging.com?subject=${encodeURIComponent('Website enquiry – '+data.tbName)}&body=${encodeURIComponent(body)}`;
      setStatus({type:'info',text:'Your email application should open with the completed message. Please send it from there. No message has been sent by the website.'});
      return;
    }
    setBusy(true);
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
      if(!response.ok)throw new Error('Request failed');
      setStatus({type:'success',text:'Your enquiry has been submitted. Thank you!'});form.reset();
    }catch{setStatus({type:'error',text:'We could not submit your enquiry. Please try again or email us directly.'});}
    finally{setBusy(false);}
  }
  return <><PageHero title="Feedback & enquiries" description="Tell us about your requirements or share your feedback with our team."/><section className="section"><div className="container feedback-layout"><div><h2>How can we help?</h2><p>Send your contact information and the details of your enquiry. All fields except fax are required.</p><div className="feedback-help"><h3>Prefer to contact us directly?</h3><a href="tel:+919038030709"><Phone size={20}/> +91 90380 30709</a><a href="mailto:info@lintaspackaging.com"><Mail size={20}/> info@lintaspackaging.com</a></div></div>
  <form className="enquiry-form" onSubmit={submit} onReset={()=>setStatus(null)}><div className="fields-grid">{fields.map(([name,label,type,autoComplete])=><label key={name} className={name==='tbAddress'?'field-wide':''}>{label}<input name={name} type={type} autoComplete={autoComplete} required={name!=='tbFax'} placeholder={label.replace(' (optional)','')}/></label>)}<label className="field-wide">Enquiry details<textarea rows={5} required name="tbQuery" placeholder="Tell us about your product requirements or feedback…"/></label></div>{!endpoint&&<p className="form-note">This form opens your email application with the enquiry ready to send.</p>}{status&&<div className={`form-status status-${status.type}`} role="status">{status.text}</div>}<div className="form-actions"><button className="btn btn-primary" type="submit" disabled={busy}>{busy?'Submitting…':endpoint?'Submit enquiry':'Open email draft'} <ArrowUpRight size={18}/></button><button className="btn btn-outline" type="reset" disabled={busy}>Reset form</button></div></form></div></section></>;
}
