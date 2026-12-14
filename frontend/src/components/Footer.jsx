import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="footer"><div className="container"><div className="row g-4">
      <div className="col-md-4"><h6>CampusConnect AI</h6><p className="small">A smart college website and management portal for students, faculty and administrators.</p></div>
      <div className="col-6 col-md-2"><h6>Explore</h6><ul className="list-unstyled small">{[['/about', 'About'], ['/academics', 'Academics'], ['/admissions', 'Admissions'], ['/placements', 'Placements']].map(([t, l]) => <li key={t}><Link to={t}>{l}</Link></li>)}</ul></div>
      <div className="col-6 col-md-2"><h6>Portals</h6><ul className="list-unstyled small"><li><Link to="/login">Student Login</Link></li><li><Link to="/register">Register</Link></li><li><Link to="/admin/login">Admin Login</Link></li></ul></div>
      <div className="col-md-4"><h6>Contact</h6><p className="small mb-1"><i className="bi bi-geo-alt me-2" />Pune, Maharashtra, India</p><p className="small mb-1"><i className="bi bi-envelope me-2" />info@campusconnect.example</p><p className="small"><i className="bi bi-telephone me-2" />+91 00000 00000</p></div>
    </div><hr className="border-secondary" /><p className="small text-center mb-0">© {new Date().getFullYear()} CampusConnect AI. All rights reserved.</p></div></footer>
  );
}
