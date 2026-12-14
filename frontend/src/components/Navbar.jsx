import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
const links = [['/', 'Home'], ['/about', 'About'], ['/academics', 'Academics'], ['/admissions', 'Admissions'], ['/departments', 'Departments'], ['/placements', 'Placements'], ['/campus-life', 'Campus Life'], ['/contact', 'Contact']];
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg cc-nav" data-bs-theme="dark">
      <div className="container">
        <Link to="/" className="navbar-brand brand d-flex align-items-center gap-2"><img src={logo} className="brand-logo" alt="College logo" />CampusConnect AI</Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav" aria-label="Toggle navigation"><span className="navbar-toggler-icon" /></button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav mx-auto">{links.map(([to, l]) => <li className="nav-item" key={to}><NavLink end={to === '/'} to={to} className="nav-link">{l}</NavLink></li>)}</ul>
          <Link to="/login" className="btn btn-gold btn-sm px-3">Student Portal</Link>
        </div>
      </div>
    </nav>
  );
}
