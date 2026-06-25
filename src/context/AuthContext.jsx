import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const saved = (() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } })();
  const [user, setUser] = useState(saved);
  const [loading, setLoading] = useState(false);

  useEffect(() => { localStorage.setItem('user', JSON.stringify(user)); }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    if (password.length >= 6) {
      const u = { id: 1, email, name: email.split('@')[0], avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=random` };
      setUser(u);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const register = async (name, email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    const u = { id: Date.now(), email, name, avatar: `https://ui-avatars.com/api/?name=${name}&background=random` };
    setUser(u);
    return { success: true };
  };

  const logout = () => { setUser(null); localStorage.removeItem('user'); };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
