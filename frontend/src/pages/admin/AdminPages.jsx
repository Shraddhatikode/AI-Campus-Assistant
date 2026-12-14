import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import useFetch from '../../hooks/useFetch';
import { api } from '../../services/api';

// Field types: text, email, password, number, date, textarea, select(options)
const CONFIG = {
  students: { title: 'Students', cols: ['name', 'email', 'rollNo', 'department', 'year'], fields: [['name', 'Name', 'text', true], ['email', 'Email', 'email', true], ['password', 'Password (min 8)', 'password', 'create'], ['rollNo', 'Roll No', 'text', true], ['department', 'Department', 'text', true], ['year', 'Year', 'number', true]] },
  faculty: { title: 'Faculty', cols: ['name', 'designation', 'qualification', 'email'], fields: [['name', 'Name', 'text', true], ['designation', 'Designation', 'text', true], ['qualification', 'Qualification', 'text'], ['email', 'Email', 'email'], ['department', 'Department ID (optional)', 'text']] },
  announcements: { title: 'Announcements', cols: ['title', 'date'], fields: [['title', 'Title', 'text', true], ['body', 'Details', 'textarea', true], ['date', 'Date', 'date']] },
  departments: { title: 'Departments', cols: ['name', 'slug', 'head'], fields: [['name', 'Name', 'text', true], ['slug', 'Slug', 'text', true], ['head', 'Head of Department', 'text'], ['description', 'Description', 'textarea']] },
  courses: { title: 'Courses', cols: ['name', 'code', 'year', 'duration', 'credits'], fields: [['name', 'Name', 'text', true], ['code', 'Code', 'text', true], ['year', 'Year', 'number', true], ['duration', 'Duration', 'text'], ['credits', 'Credits', 'number'], ['description', 'Description', 'textarea']] },
  events: { title: 'Events', cols: ['title', 'date', 'location'], fields: [['title', 'Title', 'text', true], ['date', 'Date', 'date', true], ['location', 'Location', 'text'], ['description', 'Description', 'textarea']] },
  placements: { title: 'Placements', cols: ['company', 'role', 'type', 'package', 'deadline'], fields: [['company', 'Company', 'text', true], ['role', 'Role', 'text', true], ['type', 'Type', 'select', true, ['Full-time', 'Internship']], ['package', 'Package / Stipend', 'text'], ['deadline', 'Deadline', 'date']] },
  knowledge: { title: 'Chatbot Knowledge Base', cols: ['title', 'category'], fields: [['title', 'Title / Topic', 'text', true], ['category', 'Category', 'select', true, ['admissions', 'courses', 'faculty', 'calendar', 'facilities', 'events', 'placements', 'contact']], ['content', 'Content', 'textarea', true], ['link', 'Page link (e.g. /admissions)', 'text']] },
  attendance: { title: 'Attendance', cols: ['student', 'year', 'semester', 'courseCode', 'subject', 'attended', 'total'], fields: [['student', 'Student ID / Roll No / Email', 'text', true], ['year', 'Year', 'number', true], ['semester', 'Semester', 'number', true], ['subject', 'Subject', 'text', true], ['courseCode', 'Course Code', 'text'], ['teacher', 'Teacher', 'text'], ['classType', 'Class Type', 'text'], ['attended', 'Classes Attended', 'number', true], ['total', 'Total Classes', 'number', true]] },
  grades: { title: 'Grades & Results', cols: ['student', 'year', 'subject', 'exam', 'marks', 'grade'], fields: [['student', 'Student ID / Roll No / Email', 'text', true], ['year', 'Year', 'number', true], ['subject', 'Subject', 'text', true], ['exam', 'Exam', 'text', true], ['marks', 'Marks', 'number', true], ['maxMarks', 'Maximum Marks', 'number', true], ['grade', 'Grade', 'text', true]] },
  timetable: { title: 'Timetable', cols: ['year', 'department', 'day', 'time', 'subject', 'venue', 'lecturer'], fields: [['year', 'Year', 'number', true], ['department', 'Department', 'text', true], ['day', 'Day', 'select', true, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']], ['time', 'Time', 'text', true], ['subject', 'Subject', 'text', true], ['venue', 'Venue', 'text'], ['lecturer', 'Lecturer', 'text']] },
};
const fmtCell = (v) => /^\d{4}-\d{2}-\d{2}T/.test(v) ? new Date(v).toLocaleDateString('en-IN') : String(v ?? '—');

function Overview() {
  const r = useFetch('/admin/stats', {}, true);
  if (r.loading) return <div className="spinner-border" />; if (r.error) return <div className="alert alert-danger">{r.error}</div>;
  const rows = Object.entries(r.data.counts || {}).map(([name, value]) => ({ name, value }));
  return <><h4 className="mb-3">Website Statistics</h4><div className="row g-3 mb-4">{rows.map((x) => <div className="col-6 col-lg-3" key={x.name}><div className="stat py-3"><small className="text-capitalize">{x.name}</small><b>{x.value}</b></div></div>)}</div>
    <div className="cc-card p-3"><h6>Records by collection</h6><div style={{ height: 260 }}><ResponsiveContainer><BarChart data={rows}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#10243D" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></div></>;
}

function Documents() {
  const r = useFetch('/admin/documents', [], true);
  const [title, setTitle] = useState(''); const [file, setFile] = useState(null); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  const upload = async (e) => { e.preventDefault(); if (!title.trim() || !file) return setMsg('Title and file are required.');
    setBusy(true); setMsg(''); const fd = new FormData(); fd.append('title', title); fd.append('file', file);
    try { const res = await fetch('/api/admin/documents', { method: 'POST', headers: { Authorization: `Bearer ${localStorage.getItem('cc_token')}` }, body: fd }); const d = await res.json(); if (!res.ok) throw new Error(d.message); setTitle(''); setFile(null); e.target.reset(); setMsg('ok'); r.reload(); } catch (x) { setMsg(x.message); } setBusy(false); };
  const del = async (id) => { if (!confirm('Delete this document?')) return; await api(`/admin/documents/${id}`, { method: 'DELETE' }); r.reload(); };
  return <><h4 className="mb-3">Academic Documents</h4>
    <form className="cc-card p-3 mb-3 row g-2 align-items-end" onSubmit={upload}>{msg === 'ok' ? <div className="col-12"><div className="alert alert-success py-2 mb-0">Uploaded.</div></div> : msg && <div className="col-12"><div className="alert alert-danger py-2 mb-0">{msg}</div></div>}
      <div className="col-md-4"><label className="form-label">Title</label><input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
      <div className="col-md-5"><label className="form-label">File (PDF/DOC/image, max 5MB)</label><input type="file" className="form-control" onChange={(e) => setFile(e.target.files[0])} /></div>
      <div className="col-md-3"><button className="btn btn-navy w-100" disabled={busy}>{busy ? 'Uploading…' : 'Upload'}</button></div></form>
    <table className="table tbl-navy cc-card"><thead><tr><th>Title</th><th>File</th><th /></tr></thead><tbody>{(r.data || []).map((d) => <tr key={d._id}><td>{d.title}</td><td><a href={`/${d.path}`} target="_blank" rel="noreferrer">{d.filename}</a></td><td className="text-end"><button className="btn btn-sm btn-outline-danger" onClick={() => del(d._id)}>Delete</button></td></tr>)}{!r.data?.length && <tr><td colSpan="3" className="text-muted">No documents.</td></tr>}</tbody></table></>;
}

function Manage() {
  const { resource } = useParams(); const cfg = CONFIG[resource];
  if (resource === 'documents') return <Documents />;
  if (!cfg) return <Navigate to="/admin" replace />;
  return <ResourceManager key={resource} resource={resource} cfg={cfg} />;
}
function ResourceManager({ resource, cfg }) {
  const r = useFetch(`/admin/${resource}`, [], true);
  const [q, setQ] = useState(''); const [form, setForm] = useState(null); const [msg, setMsg] = useState(''); const [errs, setErrs] = useState({}); const [busy, setBusy] = useState(false);
  const rows = (r.data || []).filter((x) => JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
  const open = (row) => setForm(row ? { ...row, date: row.date?.slice(0, 10), deadline: row.deadline?.slice(0, 10), password: '' } : Object.fromEntries(cfg.fields.map(([k]) => [k, ''])));
  const save = async (e) => { e.preventDefault(); const v = {};
    cfg.fields.forEach(([k, l, t, req]) => { const val = form[k]; if ((req === true || (req === 'create' && !form._id)) && !String(val ?? '').trim()) v[k] = 'Required'; if (t === 'email' && val && !/^\S+@\S+\.\S+$/.test(val)) v[k] = 'Invalid email'; if (t === 'password' && val && val.length < 8) v[k] = 'Min 8 characters'; });
    setErrs(v); if (Object.keys(v).length) return; setBusy(true); setMsg('');
    const body = { ...form }; if (!body.password) delete body.password; if (!body.department && resource === 'faculty') delete body.department;
    try { await api(form._id ? `/admin/${resource}/${form._id}` : `/admin/${resource}`, { method: form._id ? 'PUT' : 'POST', body }); setForm(null); setMsg('Saved successfully.'); r.reload(); } catch (x) { setMsg('Error: ' + x.message); } setBusy(false); };
  const del = async (row) => { if (!confirm('Delete this record?')) return; try { await api(`/admin/${resource}/${row._id}`, { method: 'DELETE' }); setMsg('Deleted.'); r.reload(); } catch (x) { setMsg('Error: ' + x.message); } };
  return <><div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2"><h4 className="mb-0">{cfg.title}</h4><div className="d-flex gap-2"><input className="form-control" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn btn-gold text-nowrap" onClick={() => open(null)}><i className="bi bi-plus-lg" /> Add</button></div></div>
    {msg && <div className={`alert py-2 ${msg.startsWith('Error') ? 'alert-danger' : 'alert-success'}`}>{msg}</div>}
    {r.loading ? <div className="spinner-border" /> : r.error ? <div className="alert alert-danger">{r.error}</div> :
      <div className="table-responsive cc-card"><table className="table tbl-navy align-middle mb-0"><thead><tr>{cfg.cols.map((c) => <th key={c} className="text-capitalize">{c}</th>)}<th /></tr></thead><tbody>{rows.map((row) => <tr key={row._id}>{cfg.cols.map((c) => <td key={c}>{fmtCell(row[c])}</td>)}<td className="text-end text-nowrap"><button className="btn btn-sm btn-outline-secondary me-1" onClick={() => open(row)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => del(row)}>Delete</button></td></tr>)}{!rows.length && <tr><td colSpan={cfg.cols.length + 1} className="text-muted">No records.</td></tr>}</tbody></table></div>}
    {form && <div className="modal d-block" style={{ background: 'rgba(0,0,0,.5)' }}><div className="modal-dialog modal-dialog-scrollable"><form className="modal-content" onSubmit={save} noValidate><div className="modal-header"><h5 className="modal-title">{form._id ? 'Edit' : 'Add'} {cfg.title}</h5><button type="button" className="btn-close" onClick={() => setForm(null)} /></div>
      <div className="modal-body">{cfg.fields.map(([k, l, t, , opts]) => (t === 'password' && form._id) ? null : <div className="mb-3" key={k}><label className="form-label">{l}</label>
        {t === 'textarea' ? <textarea rows="3" className={`form-control ${errs[k] ? 'is-invalid' : ''}`} value={form[k] || ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /> :
          t === 'select' ? <select className={`form-select ${errs[k] ? 'is-invalid' : ''}`} value={form[k] || ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })}><option value="">Select…</option>{opts.map((o) => <option key={o}>{o}</option>)}</select> :
            <input type={t} className={`form-control ${errs[k] ? 'is-invalid' : ''}`} value={form[k] ?? ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />}
        <div className="invalid-feedback">{errs[k]}</div></div>)}</div>
      <div className="modal-footer"><button type="button" className="btn btn-light" onClick={() => setForm(null)}>Cancel</button><button className="btn btn-navy" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button></div></form></div></div>}</>;
}
export default { Overview, Manage };
