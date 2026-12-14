import { Link, useParams, Navigate } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { DEPT_SLUGS } from '../assets/siteData';
import useFetch from '../hooks/useFetch';
export function DepartmentList() {
  return (<><PageHead title="Departments" subtitle="Explore our academic departments." />
    <section className="section"><div className="container"><div className="row g-4">{DEPT_SLUGS.map((d) => <div className="col-md-6" key={d.slug}><Link to={`/departments/${d.slug}`}><div className="cc-card hover p-4 d-flex gap-3"><div className="icon-circle"><i className={`bi ${d.icon}`} /></div><div><h5>{d.name}</h5><p className="text-muted mb-0">{d.blurb}</p></div></div></Link></div>)}</div></div></section></>);
}
const List = ({ title, items }) => <div className="col-md-6"><div className="cc-card p-4"><h5>{title}</h5><ul className="text-muted mb-0">{items.map((i) => <li key={i}>{i}</li>)}</ul></div></div>;
export function DepartmentPage() {
  const { slug } = useParams();
  const d = DEPT_SLUGS.find((x) => x.slug === slug);
  const fac = useFetch('/faculty', []);
  if (!d) return <Navigate to="/departments" replace />;
  const members = fac.data.filter((f) => (f.department?.slug || f.department?.name || '').toString().toLowerCase().includes(d.slug.split('-')[0]));
  return (<><PageHead title={d.name} subtitle={d.blurb} />
    <section className="section"><div className="container"><div className="row g-4">
      <List title="Subjects & Programs" items={d.subjects} /><List title="Laboratories" items={d.labs} /><List title="Achievements" items={d.achievements} /><List title="Activities" items={d.activities} />
      <div className="col-12"><div className="cc-card p-4"><h5>Faculty Members</h5>{members.length ? <div className="row">{members.map((f) => <div className="col-md-4" key={f._id}><b>{f.name}</b><div className="small text-muted">{f.designation}</div></div>)}</div> : <p className="text-muted mb-0">Faculty list will appear here once added by the administrator.</p>}</div></div>
    </div></div></section></>);
}
