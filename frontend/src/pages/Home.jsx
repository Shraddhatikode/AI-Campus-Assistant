import { Link } from 'react-router-dom';
import { IMG } from '../assets/images';
import { STATS, DEPT_SLUGS, FACILITIES, TESTIMONIALS } from '../assets/siteData';
import useFetch from '../hooks/useFetch';
export default function Home() {
  const ann = useFetch('/announcements?limit=3', []);
  const ev = useFetch('/events?limit=3', []);
  const pl = useFetch('/placements?limit=3', []);
  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  return (<>
    <section className="hero" style={{ backgroundImage: `url(${IMG.hero})` }}><div className="container py-5">
      <p className="eyebrow" style={{ color: 'var(--gold)' }}>Welcome to CampusConnect AI</p>
      <h1>Shape Your Future With <span>Excellence.</span></h1>
      <p className="lead mt-3 mb-4" style={{ maxWidth: 560 }}>A modern institution built around rigorous academics, industry exposure and a vibrant campus community.</p>
      <Link to="/academics" className="btn btn-gold me-2 mb-2">Explore Programs</Link>
      <Link to="/login" className="btn btn-outline-light-x mb-2">Student Portal</Link>
    </div></section>
    <section className="container" style={{ marginTop: -50, position: 'relative' }}><div className="row g-3">{STATS.map(([n, l]) => <div className="col-6 col-lg-3" key={l}><div className="stat"><b>{n}</b>{l}</div></div>)}</div></section>
    <section className="section"><div className="container"><p className="eyebrow">Departments</p><h2 className="section-title">Featured Departments</h2>
      <div className="row g-4 mt-1">{DEPT_SLUGS.map((d) => <div className="col-md-6 col-lg-3" key={d.slug}><Link to={`/departments/${d.slug}`}><div className="cc-card hover p-4"><div className="icon-circle mb-3"><i className={`bi ${d.icon}`} /></div><h5>{d.name}</h5><p className="text-muted small mb-0">{d.blurb}</p></div></Link></div>)}</div></div></section>
    <section className="section pt-0"><div className="container"><p className="eyebrow">Campus</p><h2 className="section-title">Campus Facilities</h2>
      <div className="row g-4 mt-1">{FACILITIES.map(([ic, t, k]) => <div className="col-6 col-lg-3" key={t}><div className="cc-card hover"><img className="cover" src={IMG[k]} alt={t} loading="lazy" /><div className="p-3"><i className={`bi ${ic} me-2 text-warning`} /><b>{t}</b></div></div></div>)}</div></div></section>
    <section className="section bg-white"><div className="container"><div className="row g-4">
      <div className="col-lg-4"><h4>Latest Announcements</h4>{ann.loading ? <p className="text-muted">Loading…</p> : ann.data.length ? ann.data.map((a) => <div key={a._id} className="cc-card p-3 mb-3"><small className="text-muted">{fmt(a.date)}</small><div className="fw-semibold">{a.title}</div></div>) : <p className="text-muted">No announcements yet.</p>}</div>
      <div className="col-lg-4"><h4>Upcoming Events</h4>{ev.loading ? <p className="text-muted">Loading…</p> : ev.data.length ? ev.data.map((e) => <div key={e._id} className="cc-card p-3 mb-3"><small className="text-muted">{fmt(e.date)} · {e.location}</small><div className="fw-semibold">{e.title}</div></div>) : <p className="text-muted">No upcoming events.</p>}<Link to="/campus-life">View all events →</Link></div>
      <div className="col-lg-4"><h4>Placement Highlights</h4>{pl.loading ? <p className="text-muted">Loading…</p> : pl.data.length ? pl.data.map((p) => <div key={p._id} className="cc-card p-3 mb-3"><div className="fw-semibold">{p.company}</div><small className="text-muted">{p.role} · {p.package}</small></div>) : <p className="text-muted">No openings listed.</p>}<Link to="/placements">Placement details →</Link></div>
    </div></div></section>
    <section className="section"><div className="container"><p className="eyebrow">Voices</p><h2 className="section-title">Student Testimonials</h2>
      <div className="row g-4 mt-1">{TESTIMONIALS.map(([n, d, t]) => <div className="col-md-4" key={n}><div className="cc-card p-4"><i className="bi bi-quote fs-2 text-warning" /><p>{t}</p><b>{n}</b><div className="small text-muted">{d}</div></div></div>)}</div></div></section>
  </>);
}
