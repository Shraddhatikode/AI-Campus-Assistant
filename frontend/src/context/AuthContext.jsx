import { createContext, useContext, useState } from 'react';
import { api } from '../services/api';
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('cc_user')); } catch { return null; } });
  const save = (d) => { localStorage.setItem('cc_token', d.token); localStorage.setItem('cc_user', JSON.stringify(d.user)); setUser(d.user); };
  const login = async (email, password, role) => { const d = await api(`/auth/${role === 'admin' ? 'admin-login' : 'login'}`, { method: 'POST', body: { email, password }, auth: false }); save(d); return d.user; };
  const register = async (form) => { const d = await api('/auth/register', { method: 'POST', body: form, auth: false }); save(d); return d.user; };
  const logout = () => { localStorage.removeItem('cc_token'); localStorage.removeItem('cc_user'); setUser(null); };
  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}
