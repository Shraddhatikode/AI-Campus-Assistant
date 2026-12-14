import PageHead from '../components/PageHead';
import { IMG } from '../assets/images';
import useFetch from '../hooks/useFetch';
const CLUBS = [['bi-code-slash', 'Coding Club'], ['bi-camera', 'Photography Club'], ['bi-music-note-beamed', 'Cultural Club'], ['bi-robot', 'Robotics Club'], ['bi-mic', 'Debate Society'], ['bi-dribbble', 'Sports Council']];
export default function CampusLife() {
  const ev = useFetch('/events', []);
  return (<><PageHead title="Campus Life" subtitle="Events, clubs, festivals and more." />
    <section className="section"><div className="container"><h2 className="section-title">Upcoming Events &amp; Workshops</h2>
      <div className="row g-3">{ev.data.map((e) => <div className="col-md-6 col-lg-4" key={e._id}><div className="cc-card p-3"><small className="text-muted">{new Date(e.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })} · {e.location}</small><div className="fw-semibold">{e.title}</div><p className="small text-muted mb-0">{e.description}</p></div></div>)}{!ev.loading && !ev.data.length && <p className="text-muted">No events scheduled.</p>}</div>
      <h2 className="section-title mt-5">Student Clubs</h2><div className="row g-3">{CLUBS.map(([i, n]) => <div className="col-6 col-lg-2" key={n}><div className="cc-card hover p-3 text-center"><i className={`bi ${i} fs-2 text-warning`} /><div className="small fw-semibold mt-1">{n}</div></div></div>)}</div>
      <h2 className="section-title mt-5">Campus Gallery</h2><div className="row g-3">{['library', 'lab', 'sports', 'hostel', 'event', 'class'].map((k) => <div className="col-6 col-md-4" key={k}><img className="img-fluid rounded-4 shadow-sm" style={{ height: 200, width: '100%', objectFit: 'cover' }} src={IMG[k]} alt={k} loading="lazy" /></div>)}</div>
    </div></section></>);
}
