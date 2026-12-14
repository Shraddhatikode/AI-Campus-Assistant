import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
const SUGGESTED = ['How do I apply for admission?', 'Which courses do you offer?', 'Tell me about placements', 'How can I contact the college?'];
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState([{ from: 'bot', text: 'Hello! I am the CampusConnect AI assistant. Ask me about admissions, courses, placements, events or contact details.' }]);
  const end = useRef();
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);
  const send = async (text) => {
    const q = (text ?? input).trim(); if (!q || busy) return;
    setMsgs((m) => [...m, { from: 'user', text: q }]); setInput(''); setBusy(true);
    try { const d = await api('/chat', { method: 'POST', body: { message: q } });
      setMsgs((m) => [...m, { from: 'bot', text: d.reply, links: d.links }]);
    } catch (e) { setMsgs((m) => [...m, { from: 'bot', text: 'Sorry, the assistant is unavailable right now. Please try again shortly.' }]); }
    setBusy(false);
  };
  return (<>
    {open && <div className="chat-box" role="dialog" aria-label="AI assistant">
      <div className="chat-head"><b><i className="bi bi-stars text-warning me-2" />CampusConnect Assistant</b><button className="btn btn-sm text-white" onClick={() => setOpen(false)} aria-label="Close"><i className="bi bi-x-lg" /></button></div>
      <div className="chat-body">
        {msgs.map((m, i) => <div key={i} className={`msg ${m.from}`}>{m.text}{m.links?.map((l) => <div key={l.path}><Link to={l.path} onClick={() => setOpen(false)} className="small">→ {l.label}</Link></div>)}</div>)}
        {busy && <div className="msg bot typing"><span /><span /><span /></div>}
        {msgs.length === 1 && <div className="mt-2">{SUGGESTED.map((s) => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}</div>}
        <div ref={end} />
      </div>
      <form className="d-flex p-2 border-top" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input className="form-control me-2" placeholder="Type your question..." value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} />
        <button className="btn btn-navy" disabled={busy}><i className="bi bi-send" /></button>
      </form>
    </div>}
    <button className="chat-fab" onClick={() => setOpen(!open)} aria-label="Open AI assistant"><i className="bi bi-chat-dots-fill" /></button>
  </>);
}
