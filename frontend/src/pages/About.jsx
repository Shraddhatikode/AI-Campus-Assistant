import PageHead from '../components/PageHead';
import { IMG } from '../assets/images';
const Block = ({ icon, title, children }) => <div className="col-md-6"><div className="cc-card p-4"><div className="icon-circle mb-3"><i className={`bi ${icon}`} /></div><h5>{title}</h5><div className="text-muted">{children}</div></div></div>;
export default function About() {
  return (<><PageHead title="About Us" subtitle="Our story, values and campus." />
    <section className="section"><div className="container"><div className="row g-4 align-items-center">
      <div className="col-lg-6"><p className="eyebrow">Introduction</p><h2>An institution committed to excellence</h2><p className="text-muted">CampusConnect AI is a demo college platform. Replace this text with your institution's official introduction from the admin dashboard or the page source.</p></div>
      <div className="col-lg-6"><img className="img-fluid rounded-4 shadow" src={IMG.class} alt="Campus" /></div></div></div></section>
    <section className="section pt-0"><div className="container"><div className="row g-4">
      <Block icon="bi-eye" title="Vision">To be a leading centre of learning that produces ethical, innovative professionals.</Block>
      <Block icon="bi-bullseye" title="Mission">Deliver quality education, encourage research and build industry-ready graduates.</Block>
      <Block icon="bi-clock-history" title="History">Founded with a vision to widen access to technical education and grown through steady academic and infrastructure expansion.</Block>
      <Block icon="bi-building" title="Infrastructure">Modern classrooms, laboratories, library, hostels, sports facilities and high-speed campus Wi-Fi.</Block>
      <Block icon="bi-award" title="Achievements">Strong placement record, accredited programs and active student participation in national competitions.</Block>
    </div></div></section></>);
}
