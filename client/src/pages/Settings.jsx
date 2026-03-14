import { useContext } from 'react';
import { AuthContext } from '../context/auth-context.js';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('sureume_token');
    logout?.();
    navigate('/login');
  };

  return (
    <div className="px-8 py-8">
      <h1 className="f-display mb-4 text-2xl font-semibold text-slate-900">Settings</h1>
      <div className="max-w-xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-800">Name</p>
          <p className="text-sm text-slate-500">{user?.name || '—'}</p>
        </div>
        <div className="mt-4 space-y-1">
          <p className="text-sm font-semibold text-slate-800">Email</p>
          <p className="text-sm text-slate-500">{user?.email || '—'}</p>
        </div>
        <button onClick={handleLogout}
          className="mt-6 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-red-700">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Settings;
