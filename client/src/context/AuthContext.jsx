import { useEffect, useMemo, useState } from 'react';
import { AuthContext } from './auth-context.js';

const readUsers = () => {
  try {
    const raw = localStorage.getItem('auth_users');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeUsers = users => {
  localStorage.setItem('auth_users', JSON.stringify(users));
};

const readCurrent = () => {
  try {
    const raw = localStorage.getItem('auth_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeCurrent = user => {
  if (user) localStorage.setItem('auth_user', JSON.stringify(user));
  else localStorage.removeItem('auth_user');
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readCurrent());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    writeCurrent(user);
  }, [user]);

  const login = async (email, password) => {
    setError(null);
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const users = readUsers();
    const found = users.find(u => u.email === email);
    if (!found || found.password !== password) {
      setLoading(false);
      setError('Invalid credentials');
      return false;
    }
    setUser({ name: found.name, email: found.email });
    setLoading(false);
    return true;
  };

  const signup = async (name, email, password) => {
    setError(null);
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    let users = readUsers();
    if (users.some(u => u.email === email)) {
      setLoading(false);
      setError('Email already registered');
      return false;
    }
    const newUser = { name, email, password };
    users = [...users, newUser];
    writeUsers(users);
    setUser({ name, email });
    setLoading(false);
    return true;
  };

  const social = async provider => {
    setError(null);
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const mock = { name: provider === 'github' ? 'GitHub User' : 'Google User', email: `${provider}@example.com` };
    setUser(mock);
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    writeCurrent(null);
  };

  const value = useMemo(() => ({ user, loading, error, login, signup, social, logout }), [user, loading, error]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
