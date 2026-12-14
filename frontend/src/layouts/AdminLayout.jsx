import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg';
export const ADMIN_NAV = [['students', 'bi-people', 'Students'], ['faculty', 'bi-person-badge', 'Faculty'], ['announcements', 'bi-megaphone', 'Announcements'], ['departments', 'bi-diagram-3', 'Departments'], ['courses', 'bi-journal-bookmark', 'Courses'], ['attendance', 'bi-calendar-check', 'Attendance'], ['grades', 'bi-award', 'Grades'], ['timetable', 'bi-clock', 'Timetable'], ['events', 'bi-calendar-event', 'Events'], ['placements', 'bi-briefcase', 'Placements'], ['documents', 'bi-file-earmark-arrow-up', 'Documents'], ['knowledge', 'bi-robot', 'Chatbot Knowledge']];
export default function AdminLayout() {
  const { user, logout } = useAuth(); const nav = useNavigate();
  return (<div className="dash"><aside className="side"><div className="px-4 pb-3 d-none d-md-flex align-items-center gap-2"><img src={logo} width="34" alt="" /><b>Admin</b></div>
    <NavLink to="/admin" end><i className="bi bi-bar-chart" />Overview</NavLink>
    {ADMIN_NAV.map(([k, ic, l]) => <NavLink key={k} to={`/admin/${k}`}><i className={`bi ${ic}`} />{l}</NavLink>)}
    <button onClick={() => { logout(); nav('/admin/login'); }}><i className="bi bi-power" />Logout</button></aside>
    <div className="dash-main"><div className="text-end small text-muted mb-3">{user?.name} (Administrator)</div><Outlet /></div></div>);
}
