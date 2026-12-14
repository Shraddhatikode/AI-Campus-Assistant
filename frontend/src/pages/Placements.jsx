import PageHead from '../components/PageHead';
import { RECRUITERS } from '../assets/siteData';
import useFetch from '../hooks/useFetch';
export default function Placements() {
  const pl = useFetch('/placements', []);
  return (<><PageHead title="Placements" subtitle="Careers, internships and recruiter partnerships." />
    <section className="section"><div className="container"><div className="row g-3 mb-5">{[['92%', 'Placed'], ['₹6.5 LPA', 'Average package'], ['₹24 LPA', 'Highest package'], ['40+', 'Recruiters']].map(([n, l]) => <div className="col-6 col-lg-3" key={l}><div className="stat"><b>{n}</b>{l}</div></div>)}</div>
      <p className="small text-muted">Sample figures for demonstration; update with official statistics.</p>
      <h2 className="section-title">Our Recruiters</h2><div className="d-flex flex-wrap gap-2 mb-5">{RECRUITERS.map((r) => <span key={r} className="cc-card px-4 py-3 fw-semibold" style={{ height: 'auto' }}>{r}</span>)}</div>
      <h2 className="section-title">Placement &amp; Internship Opportunities</h2>
      {pl.loading ? <p>Loading…</p> : <div className="table-responsive"><table className="table tbl-navy align-middle"><thead><tr><th>Company</th><th>Role</th><th>Type</th><th>Package / Stipend</th><th>Deadline</th></tr></thead><tbody>{pl.data.map((p) => <tr key={p._id}><td>{p.company}</td><td>{p.role}</td><td>{p.type}</td><td>{p.package}</td><td>{p.deadline ? new Date(p.deadline).toLocaleDateString('en-IN') : '—'}</td></tr>)}{!pl.data.length && <tr><td colSpan="5" className="text-muted">No opportunities posted yet.</td></tr>}</tbody></table></div>}
    </div></section></>);
}
