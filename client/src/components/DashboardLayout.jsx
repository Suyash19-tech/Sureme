import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Sparkles, LayoutDashboard, FileText, Star, BarChart2, Settings, LogOut } from 'lucide-react';
import { useState } from 'react';

const Sidebar = () => {
  const navigate = useNavigate();
  const [firstName] = useState('Suyash');
  const [name] = useState('Suyash');

  const linkCls = ({ isActive }) =>
    `mb-0.5 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
      isActive ? 'bg-violet-50 text-violet-700 font-semibold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
    }`;

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-slate-100 bg-white">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl"
          style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}>
          <Sparkles size={14} className="text-white" />
        </div>
        <span className="text-[15px] font-bold tracking-tight text-slate-900">Sureume</span>
      </div>

      <nav className="flex-1 px-3 py-2">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Menu</p>
        <NavLink to="/app" end className={linkCls}>
          <LayoutDashboard size={16} /> Dashboard
        </NavLink>
        <NavLink to="/app/resumes" className={linkCls}>
          <FileText size={16} /> My Resumes
        </NavLink>
        <NavLink to="/app/templates" className={linkCls}>
          <Star size={16} /> Templates
        </NavLink>
        <NavLink to="/app/analytics" className={linkCls}>
          <BarChart2 size={16} /> Analytics
        </NavLink>
        <NavLink to="/app/settings" className={linkCls}>
          <Settings size={16} /> Settings
        </NavLink>
      </nav>

      <div className="mx-3 mb-4 rounded-2xl bg-blue-950 p-4">
        <p className="text-xs font-bold text-white">Upgrade to Pro</p>
        <p className="mt-0.5 text-[11px] leading-snug text-blue-300">Unlock unlimited resumes & AI rewrites</p>
        <button className="mt-3 w-full rounded-lg bg-white/15 py-2 text-xs font-bold text-white transition-colors hover:bg-white/25">
          Upgrade Now →
        </button>
      </div>

      <div className="flex items-center gap-3 border-t border-slate-100 px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
          {firstName[0]}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-slate-800">{name}</p>
          <p className="text-[10px] text-slate-400">Free Plan</p>
        </div>
        <button onClick={() => navigate('/login')} className="text-slate-300 transition-colors hover:text-slate-600">
          <LogOut size={14} />
        </button>
      </div>
    </aside>
  );
};

const DashboardLayout = () => {
  return (
    <div className="flex h-screen w-full bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
