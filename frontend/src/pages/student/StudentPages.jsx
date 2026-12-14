import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import useFetch from '../../hooks/useFetch';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const Wait = ({ r, children }) => r.loading ? <div className="spinner-border text-secondary" /> : r.error ? <div className="alert alert-danger">{r.error}</div> : children;
const Card = ({ title, action, children }) => <div className="cc-card p-3 h-100"><div className="d-flex justify-content-between mb-2"><h6 className="mb-0">{title}</h6>{action}</div>{children}</div>;

function Dashboard() {
  const { user } = useAuth();
  const r = useFetch('/student/dashboard', {}, true); const d = r.data;
  const hr = new Date().getHours(); const greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  return (<Wait r={r}>
    <div className="cc-card p-4 mb-3"><h3>{greet}, {user.name}</h3><div className="text-muted mb-3">{d.student?.department} · Year {d.student?.year} · Roll {d.student?.rollNo}</div>
      <div className="row g-3">{[['Year', d.student?.year], ['Courses', d.courseCount], ['CGPA', d.cgpa ?? '—'], ['Attendance', d.attendancePct != null ? `${d.attendancePct}%` : '—']].map(([l, v]) => <div className="col-6 col-md-3" key={l}><div className="stat py-3"><small>{l}</small><b>{v}</b></div></div>)}</div></div>
    <div className="row g-3">
      <div className="col-lg-8"><Card title="Today's Classes" action={<Link to="/portal/timetable" className="small">View Timetable</Link>}>
        {d.today?.length ? <table className="table tbl-navy table-sm mb-0"><thead><tr><th>Time</th><th>Class</th><th>Venue</th><th>Lecturer</th></tr></thead><tbody>{d.today.map((t) => <tr key={t._id}><td>{t.time}</td><td>{t.subject}</td><td>{t.venue}</td><td>{t.lecturer}</td></tr>)}</tbody></table> : <p className="text-muted mb-0">No classes scheduled today.</p>}</Card></div>
      <div className="col-lg-4"><Card title="Announcements">{d.announcements?.length ? d.announcements.map((a) => <div key={a._id} className="border-bottom py-2"><div className="fw-semibold small">{a.title}</div><small className="text-muted">{fmt(a.date)}</small></div>) : <p className="text-muted mb-0">Nothing new.</p>}</Card></div>
      <div className="col-lg-6"><Card title="Assignments" action={<Link to="/portal/assignments" className="small">View all</Link>}>{d.assignments?.length ? d.assignments.map((a) => <div key={a._id} className="d-flex justify-content-between border-bottom py-2"><div><b className="small">{a.title}</b><div className="small text-muted">{a.subject}</div></div><span className="small text-danger">Due {fmt(a.dueDate)}</span></div>) : <p className="text-muted mb-0">No pending assignments.</p>}</Card></div>
      <div className="col-lg-3"><Card title="Upcoming Events">{d.events?.length ? d.events.map((e) => <div key={e._id} className="py-1 small"><b>{e.title}</b><div className="text-muted">{fmt(e.date)}</div></div>) : <p className="text-muted mb-0">None.</p>}</Card></div>
      <div className="col-lg-3"><Card title="Placements">{d.placements?.length ? d.placements.map((p) => <div key={p._id} className="py-1 small"><b>{p.company}</b><div className="text-muted">{p.role}</div></div>) : <p className="text-muted mb-0">None.</p>}</Card></div>
      <div className="col-12"><Card title="Academic Performance">{d.results?.length ? <div style={{ height: 240 }}><ResponsiveContainer><BarChart data={d.results.map((x) => ({ name: x.subject, marks: x.marks }))}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey="marks" fill="#10243D" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div> : <p className="text-muted mb-0">No results published yet.</p>}</Card></div>
    </div></Wait>);
}
function Courses() { const r = useFetch('/student/courses', [], true);
  return <Wait r={r}><h4 className="mb-3">My Courses</h4>{[1, 2].map((year) => { const courses = r.data.filter((c) => c.year === year); return courses.length ? <div key={year} className="mb-4"><h6 className="text-muted">Year {year}</h6><div className="row g-3">{courses.map((c) => <div className="col-md-6 col-lg-4" key={c._id}><div className="cc-card p-3"><b>{c.name}</b><div className="small text-muted">Year {c.year} · {c.code} · {c.credits} credits</div><p className="small mb-0 mt-2">{c.description}</p></div></div>)}</div></div> : null; })}{!r.data.length && <p className="text-muted">No courses assigned yet.</p>}</Wait>; }
function Grades() { const r = useFetch('/student/results', [], true);
  const years = [...new Set((r.data || []).map((x) => Number(x.year)).filter(Number.isFinite))].sort((a, b) => a - b);
  return <Wait r={r}><h4 className="mb-3">Grades &amp; Results</h4>{years.map((year) => { const results = r.data.filter((x) => Number(x.year) === year); return <div key={year} className="mb-4"><h6 className="text-muted">Year {year}</h6><table className="table tbl-navy cc-card"><thead><tr><th>Subject</th><th>Exam</th><th>Marks</th><th>Grade</th></tr></thead><tbody>{results.map((x) => <tr key={x._id}><td>{x.subject}</td><td>{x.exam}</td><td>{x.marks}/{x.maxMarks}</td><td><b>{x.grade}</b></td></tr>)}</tbody></table></div>; })}{!r.data.length && <p className="text-muted">No results yet.</p>}</Wait>; }
function Attendance() {
  const [year, setYear] = useState('2'), [semester, setSemester] = useState('2');
  const [academicYear, setAcademicYear] = useState('2025-26');
  const [records, setRecords] = useState([]), [loading, setLoading] = useState(false), [error, setError] = useState(''), [fetched, setFetched] = useState(false);
  const profile = useFetch('/student/profile', {}, true);
  useEffect(() => {
    let active = true;
    api('/student/attendance?year=2&semester=2').then((data) => { if (active) { setRecords(data); setFetched(true); } }).catch((x) => { if (active) setError(x.message); });
    return () => { active = false; };
  }, []);
  const fetchAttendance = async (e) => {
    e.preventDefault(); setLoading(true); setError('');
    try { setRecords(await api(`/student/attendance?year=${year}&semester=${semester}`)); setFetched(true); }
    catch (x) { setError(x.message); }
    finally { setLoading(false); }
  };
  const totalAttended = records.reduce((sum, a) => sum + Number(a.attended || 0), 0);
  const totalClasses = records.reduce((sum, a) => sum + Number(a.total || 0), 0);
  const overall = totalClasses ? (totalAttended / totalClasses * 100).toFixed(2) : '0.00';
  const yearLabel = year === '1' ? 'FY' : year === '2' ? 'SY' : year === '3' ? 'TY' : 'Final Year';
  return <><h4 className="mb-3">Attendance</h4>
    <form className="attendance-filters cc-card p-3 mb-3" onSubmit={fetchAttendance}>
      <div><label className="form-label">Academic Year</label><select className="form-select" value={academicYear} onChange={(e) => setAcademicYear(e.target.value)}>{['2024-25', '2025-26', '2026-27'].map((v) => <option key={v}>{v}</option>)}</select></div>
      <div><label className="form-label">Year</label><select className="form-select" value={year} onChange={(e) => setYear(e.target.value)}>{[1, 2, 3, 4].map((y) => <option key={y} value={y}>{y}</option>)}</select></div>
      <div><label className="form-label">Semester</label><select className="form-select" value={semester} onChange={(e) => setSemester(e.target.value)}>{[1, 2].map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
      <button className="btn btn-navy attendance-fetch" disabled={loading}>{loading ? 'Fetching…' : 'Fetch'}</button>
    </form>
    {!profile.loading && !profile.error && profile.data && <div className="attendance-profile cc-card px-3 py-2 mb-3">
      <b>PRN : {profile.data.registrationNo || profile.data.rollNo}</b>
      <b>Class Teacher : {profile.data.classTeacher || '—'}</b>
      <b>Year : {yearLabel}</b>
      <b>Division : {profile.data.division || '—'}</b>
      <b>Roll No : {profile.data.rollNo}</b>
    </div>}
    {error && <div className="alert alert-danger">{error}</div>}
    {fetched && (records.length ? <>
      <div className="attendance-grid">{records.map((a) => {
        const pct = a.total ? (a.attended / a.total * 100).toFixed(2) : '0.00';
        return <div className="attendance-card cc-card" key={a._id}>
          <div className="attendance-teacher">{a.teacher || 'Faculty not assigned'}</div>
          <div className="attendance-card-body">
            <div className="attendance-ring" style={{ '--attendance': `${pct * 3.6}deg` }}><span>{pct}%</span></div>
            <div className="attendance-subject"><b>{a.courseCode || a.subject}</b><b>{a.subject}</b></div>
          </div>
          <div className="attendance-card-footer"><strong>{a.attended}/{a.total}</strong>{a.classType && <span>{a.classType}</span>}</div>
        </div>;
      })}</div>
      <div className="overall-attendance cc-card"><b>Overall Attendance</b><div className="attendance-ring overall-ring" style={{ '--attendance': `${overall * 3.6}deg` }}><span>{overall}</span></div></div>
    </> : <p className="text-muted">No attendance recorded for Year {year}, Semester {semester}.</p>)}
  </>;
}
function Timetable() {
  const r = useFetch('/student/timetable', [], true);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const timeValue = (value) => {
    const match = String(value).match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i);
    if (!match) return Number.MAX_SAFE_INTEGER;
    let hour = Number(match[1]);
    if (match[3]?.toLowerCase() === 'pm' && hour < 12) hour += 12;
    if (match[3]?.toLowerCase() === 'am' && hour === 12) hour = 0;
    return hour * 60 + Number(match[2]);
  };
  const times = [...new Set((r.data || []).map((item) => item.time))].sort((a, b) => timeValue(a) - timeValue(b));
  const classesFor = (day, time) => (r.data || []).filter((item) => item.day === day && item.time === time);
  return <Wait r={r}><h4 className="mb-3">Time Table</h4>
    {r.data.length ? <div className="table-responsive cc-card timetable-grid-wrap">
      <table className="table align-middle mb-0 timetable-grid">
        <thead><tr><th>Time</th>{days.map((day) => <th key={day}>{day}</th>)}</tr></thead>
        <tbody>{times.map((time) => <tr key={time}><th className="timetable-time">{time}</th>{days.map((day) => {
          const classes = classesFor(day, time);
          return <td key={day}>
            {classes.map((item) => <div className="timetable-class" key={item._id}>
              <b>{item.subject}</b><span>{item.venue}</span><small>{item.lecturer}</small>
            </div>)}
          </td>;
        })}</tr>)}</tbody>
      </table>
    </div> : <p className="text-muted">No timetable available.</p>}
  </Wait>;
}
function Assignments() { const r = useFetch('/student/assignments', [], true);
  return <Wait r={r}><h4 className="mb-3">Assignments &amp; Deadlines</h4>{r.data.map((a) => <div key={a._id} className="cc-card p-3 mb-2 d-flex justify-content-between"><div><b>{a.title}</b><div className="small text-muted">{a.subject} — {a.description}</div></div><span className="text-danger small">Due {fmt(a.dueDate)}</span></div>)}{!r.data.length && <p className="text-muted">No assignments.</p>}</Wait>; }
function Profile() {
  const { user } = useAuth(); const [f, setF] = useState(null); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { api('/student/profile').then(setF).catch((e) => setMsg(e.message)); }, []);
  if (!f) return msg ? <div className="alert alert-danger">{msg}</div> : <div className="spinner-border" />;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = async (e) => { e.preventDefault(); if (f.phone && !/^[0-9+\-\s]{7,15}$/.test(f.phone)) return setMsg('Enter a valid phone number.'); setBusy(true); try { await api('/student/profile', { method: 'PUT', body: { phone: f.phone, address: f.address, year: Number(f.year) } }); setMsg('ok'); } catch (x) { setMsg(x.message); } setBusy(false); };
  return <form className="cc-card p-4" style={{ maxWidth: 560 }} onSubmit={save}><h4>Profile</h4>{msg === 'ok' ? <div className="alert alert-success py-2">Profile updated.</div> : msg && <div className="alert alert-danger py-2">{msg}</div>}
    <p className="text-muted small">{user.name} · {user.email} · Roll {f.rollNo} · {f.department}</p>
    <label className="form-label">Year</label><select className="form-select mb-3" value={f.year} onChange={set('year')}>{[1, 2, 3, 4].map((y) => <option key={y}>{y}</option>)}</select>
    <label className="form-label">Phone</label><input className="form-control mb-3" value={f.phone || ''} onChange={set('phone')} />
    <label className="form-label">Address</label><textarea className="form-control mb-3" value={f.address || ''} onChange={set('address')} />
    <button className="btn btn-navy" disabled={busy}>{busy ? 'Saving…' : 'Save Changes'}</button></form>;
}
export default { Dashboard, Courses, Grades, Attendance, Timetable, Assignments, Profile };
