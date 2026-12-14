import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg';
const items = [['/portal', 'bi-grid', 'Dashboard', true], ['/portal/courses', 'bi-journal-text', 'Courses'], ['/portal/grades', 'bi-card-checklist', 'Grades'], ['/portal/attendance', 'bi-calendar-check', 'Attendance'], ['/portal/timetable', 'bi-table', 'Time Table'], ['/portal/assignments', 'bi-pencil-square', 'Assignments'], ['/portal/profile', 'bi-person-circle', 'Profile']];
export default function StudentLayout() {
  const { user, logout } = useAuth(); const nav = useNavigate();
  return (<div className="dash"><aside className="side"><div className="px-4 pb-3 d-none d-md-flex align-items-center gap-2"><img src={logo} width="34" alt="" /><b>CampusConnect</b></div>
    {items.map(([to, ic, l, end]) => <NavLink key={to} to={to} end={end}><i className={`bi ${ic}`} />{l}</NavLink>)}
    <button onClick={() => { logout(); nav('/'); }}><i className="bi bi-power" />Logout</button></aside>
    <div className="dash-main"><div className="d-flex justify-content-between align-items-center mb-3"><span className="text-muted small">Student Portal</span><span className="small"><i className="bi bi-person-circle me-1" />{user?.name}</span></div><Outlet /></div></div>);
}
