import { useState } from 'react';
import PageHead from '../components/PageHead';
import useFetch from '../hooks/useFetch';
export default function Academics() {
  const courses = useFetch('/courses', []);
  const faculty = useFetch('/faculty', []);
  const [q, setQ] = useState('');
  const list = courses.data.filter((c) => (c.name + c.code).toLowerCase().includes(q.toLowerCase()));
  return (<><PageHead title="Academics" subtitle="Programs, faculty, calendar and curriculum." />
    <section className="section"><div className="container">
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-3"><div><p className="eyebrow mb-1">Programs</p><h2 className="section-title">Courses &amp; Programs</h2></div>
        <input className="form-control" style={{ maxWidth: 280 }} placeholder="Search courses…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {courses.loading ? <p>Loading…</p> : courses.error ? <div className="alert alert-danger">{courses.error}</div> :
        <div className="row g-3">{list.map((c) => <div className="col-md-6 col-lg-4" key={c._id}><div className="cc-card hover p-3"><b>{c.name}</b><div className="small text-muted">{c.code} · {c.duration} · {c.credits} credits</div><p className="small mt-2 mb-0">{c.description}</p></div></div>)}{!list.length && <p className="text-muted">No courses match.</p>}</div>}
    </div></section>
    <section className="section bg-white"><div className="container"><h2 className="section-title">Faculty Profiles</h2>
      <div className="row g-3 mt-1">{faculty.data.map((f) => <div className="col-md-6 col-lg-3" key={f._id}><div className="cc-card p-3 text-center"><div className="icon-circle mx-auto mb-2"><i className="bi bi-person" /></div><b>{f.name}</b><div className="small text-muted">{f.designation}</div><div className="small">{f.qualification}</div></div></div>)}</div></div></section>
    <section className="section"><div className="container"><h2 className="section-title">Academic Calendar</h2>
      <table className="table tbl-navy cc-card"><thead><tr><th>Event</th><th>Date</th></tr></thead><tbody>
        <tr><td>Semester begins</td><td>Early July</td></tr><tr><td>Mid-semester exams</td><td>September</td></tr><tr><td>End-semester exams</td><td>November–December</td></tr><tr><td>Winter break</td><td>Late December</td></tr></tbody></table>
      <p className="small text-muted">Dates are indicative; check official announcements for confirmed schedules.</p></div></section></>);
}
