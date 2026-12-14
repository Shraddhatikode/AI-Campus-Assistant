import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageHead from '../components/PageHead';
const emailOk = (v) => /^\S+@\S+\.\S+$/.test(v);
export function Login({ role }) {
  const { login } = useAuth(); const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e) => { e.preventDefault();
    if (!emailOk(f.email) || f.password.length < 6) return setErr('Enter a valid email and a password of at least 6 characters.');
    setBusy(true); setErr('');
    try { const u = await login(f.email, f.password, role); nav(u.role === 'admin' ? '/admin' : '/portal'); } catch (x) { setErr(x.message); setBusy(false); } };
  return (<><PageHead title={role === 'admin' ? 'Administrator Login' : 'Student Login'} subtitle="Sign in to continue." />
    <div className="container section"><div className="row justify-content-center"><div className="col-md-6 col-lg-4"><form className="cc-card p-4" onSubmit={submit} noValidate>
      {err && <div className="alert alert-danger py-2">{err}</div>}
      <label className="form-label">Email</label><input type="email" className="form-control mb-3" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <label className="form-label">Password</label><input type="password" className="form-control mb-3" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      <button className="btn btn-navy w-100" disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button>
      <p className="small text-center mt-3 mb-0">{role === 'student' ? <>New student? <Link to="/register">Register</Link></> : <Link to="/login">Student login</Link>}</p>
    </form></div></div></div></>);
}
export function Register() {
  const { register } = useAuth(); const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '', rollNo: '', department: '', year: 1 });
  const [err, setErr] = useState({}); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); const v = {};
    if (f.name.trim().length < 2) v.name = 'Enter your full name'; if (!emailOk(f.email)) v.email = 'Invalid email';
    if (f.password.length < 8) v.password = 'At least 8 characters'; if (!f.rollNo.trim()) v.rollNo = 'Roll number required'; if (!f.department.trim()) v.department = 'Department required';
    setErr(v); if (Object.keys(v).length) return; setBusy(true); setMsg('');
    try { await register({ ...f, year: Number(f.year) }); nav('/portal'); } catch (x) { setMsg(x.message); setBusy(false); } };
  const fields = [['name', 'Full name', 'text'], ['email', 'Email', 'email'], ['password', 'Password', 'password'], ['rollNo', 'Roll number', 'text'], ['department', 'Department', 'text']];
  return (<><PageHead title="Student Registration" subtitle="Create your student account." />
    <div className="container section"><div className="row justify-content-center"><div className="col-md-8 col-lg-5"><form className="cc-card p-4" onSubmit={submit} noValidate>
      {msg && <div className="alert alert-danger py-2">{msg}</div>}
      {fields.map(([k, l, t]) => <div className="mb-3" key={k}><label className="form-label">{l}</label><input type={t} className={`form-control ${err[k] ? 'is-invalid' : ''}`} value={f[k]} onChange={set(k)} /><div className="invalid-feedback">{err[k]}</div></div>)}
      <div className="mb-3"><label className="form-label">Year</label><select className="form-select" value={f.year} onChange={set('year')}>{[1, 2, 3, 4].map((y) => <option key={y}>{y}</option>)}</select></div>
      <button className="btn btn-navy w-100" disabled={busy}>{busy ? 'Creating…' : 'Create Account'}</button>
      <p className="small text-center mt-3 mb-0">Already registered? <Link to="/login">Sign in</Link></p>
    </form></div></div></div></>);
}
