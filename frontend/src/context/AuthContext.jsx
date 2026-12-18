import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null); const [checking,setChecking] = useState(true);
  useEffect(() => { const token=localStorage.getItem('taskflow_token'); if (!token) { setChecking(false); return; } api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>localStorage.removeItem('taskflow_token')).finally(()=>setChecking(false)); },[]);
  const login = async (email,password) => { const {data}=await api.post('/auth/login',{email,password}); localStorage.setItem('taskflow_token',data.token); setUser(data.user); };
  const register = async (name,email,password) => { const {data}=await api.post('/auth/register',{name,email,password}); localStorage.setItem('taskflow_token',data.token); setUser(data.user); };
  const logout = () => { localStorage.removeItem('taskflow_token'); setUser(null); };
  return <AuthContext.Provider value={{user,login,register,logout,checking}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
