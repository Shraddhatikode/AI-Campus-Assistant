import { useState } from 'react';
import PageHead from '../components/PageHead';
import { api } from '../services/api';
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState({}); const [status, setStatus] = useState(''); const [busy, setBusy] = useState(false);
  const validate = () => { const e = {}; if (f.name.trim().length < 2) e.name = 'Enter your name'; if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email'; if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters'; return e; };
  const submit = async (ev) => { ev.preventDefault(); const e = validate(); setErr(e); if (Object.keys(e).length) return; setBusy(true); setStatus('');
    try { await api('/contact', { method: 'POST', body: f, auth: false }); setStatus('ok'); setF({ name: '', email: '', message: '' }); } catch (x) { setStatus(x.message); } setBusy(false); };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (<><PageHead title="Contact Us" subtitle="We would love to hear from you." />
    <section className="section"><div className="container"><div className="row g-4">
      <div className="col-lg-5"><div className="cc-card p-4"><h5>Contact Details</h5><p className="mb-2"><i className="bi bi-geo-alt me-2" />Pune, Maharashtra, India</p><p className="mb-2"><i className="bi bi-envelope me-2" />info@campusconnect.example</p><p className="mb-3"><i className="bi bi-telephone me-2" />+91 00000 00000</p>
        <div className="d-flex gap-3 fs-4">{[['facebook', 'https://facebook.com'], ['instagram', 'https://instagram.com'], ['linkedin', 'https://linkedin.com'], ['youtube', 'https://youtube.com']].map(([i, h]) => <a key={i} href={h} target="_blank" rel="noreferrer" aria-label={i}><i className={`bi bi-${i}`} /></a>)}</div></div>
        <div className="cc-card mt-3 overflow-hidden"><iframe title="Location" width="100%" height="230" style={{ border: 0 }} loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=73.7%2C18.4%2C74.0%2C18.65&layer=mapnik" /></div></div>
      <div className="col-lg-7"><form className="cc-card p-4" onSubmit={submit} noValidate><h5>Send us a message</h5>
        {status === 'ok' && <div className="alert alert-success">Thank you! Your message has been sent.</div>}{status && status !== 'ok' && <div className="alert alert-danger">{status}</div>}
        {['name', 'email'].map((k) => <div className="mb-3" key={k}><label className="form-label text-capitalize">{k}</label><input className={`form-control ${err[k] ? 'is-invalid' : ''}`} value={f[k]} onChange={set(k)} /><div className="invalid-feedback">{err[k]}</div></div>)}
        <div className="mb-3"><label className="form-label">Message</label><textarea rows="5" className={`form-control ${err.message ? 'is-invalid' : ''}`} value={f.message} onChange={set('message')} /><div className="invalid-feedback">{err.message}</div></div>
        <button className="btn btn-navy" disabled={busy}>{busy ? 'Sending…' : 'Send Message'}</button></form></div>
    </div></div></section></>);
}
