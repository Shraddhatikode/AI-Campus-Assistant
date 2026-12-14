import PageHead from '../components/PageHead';
import { FAQS } from '../assets/siteData';
import { Link } from 'react-router-dom';
export default function Admissions() {
  const steps = ['Check eligibility', 'Create a student account', 'Fill the application and upload documents', 'Counselling and verification', 'Fee payment and confirmation'];
  return (<><PageHead title="Admissions" subtitle="Your path to joining the college." />
    <section className="section"><div className="container"><h2 className="section-title">Admission Process</h2>
      <div className="row g-3 mt-1">{steps.map((s, i) => <div className="col-md-6 col-lg" key={s}><div className="cc-card p-3"><span className="badge" style={{ background: 'var(--gold)', color: 'var(--navy)' }}>Step {i + 1}</span><p className="mt-2 mb-0">{s}</p></div></div>)}</div>
      <div className="row g-4 mt-3"><div className="col-md-6"><div className="cc-card p-4"><h5>Eligibility Criteria</h5><ul className="text-muted mb-0"><li>10+2 with Physics, Chemistry and Mathematics for engineering programs</li><li>Valid entrance exam score as per program rules</li><li>Diploma holders may apply for lateral entry</li></ul></div></div>
        <div className="col-md-6"><div className="cc-card p-4"><h5>Important Dates</h5><ul className="text-muted mb-0"><li>Applications open: announced on the website</li><li>Document verification: as per merit list</li><li>Classes begin: see academic calendar</li></ul></div></div></div>
      <h2 className="section-title mt-5">Frequently Asked Questions</h2>
      <div className="accordion" id="faq">{FAQS.map(([q, a], i) => <div className="accordion-item" key={q}><h2 className="accordion-header"><button className={`accordion-button ${i ? 'collapsed' : ''}`} data-bs-toggle="collapse" data-bs-target={`#f${i}`}>{q}</button></h2><div id={`f${i}`} className={`accordion-collapse collapse ${i ? '' : 'show'}`} data-bs-parent="#faq"><div className="accordion-body">{a}</div></div></div>)}</div>
      <Link to="/register" className="btn btn-gold mt-4">Start Registration</Link></div></section></>);
}
