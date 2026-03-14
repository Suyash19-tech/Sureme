import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, MoreVertical, Edit3, Download, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ease = [0.22, 1, 0.36, 1];
const SCORE_COLOR = (s) => s >= 90 ? '#22c55e' : s >= 75 ? '#3b82f6' : '#f59e0b';
const SCORE_BG = (s) => s >= 90 ? 'rgba(34,197,94,.12)' : s >= 75 ? 'rgba(59,130,246,.12)' : 'rgba(245,158,11,.12)';

const ResumeCard = ({ resume, onOpen, onDelete }) => {
  const [menu, setMenu] = useState(false);
  const lines = useMemo(() => [1, 0.88, 0.72, 0.95, 0.6, 0.82], []);
  const score = 85;
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25, ease }}
      className="group relative cursor-pointer rounded-2xl border border-slate-100 bg-white shadow-sm"
      onClick={() => !menu && onOpen()}>
      <div className="relative h-44 overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-5">
        <div className="space-y-2.5">
          <div className="h-3 w-2/5 rounded-full" style={{ background: '#1e1b4b' }} />
          <div className="h-2 w-1/3 rounded-full bg-slate-300" />
          <div className="mt-3 h-1.5 w-1/4 rounded-full" style={{ background: '#7c3aed' }} />
          {lines.map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-slate-200" style={{ width: `${w * 100}%` }} />
          ))}
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold shadow-sm"
          style={{ background: SCORE_BG(score), color: SCORE_COLOR(score), border: `1px solid ${SCORE_COLOR(score)}30` }}>
          {score}
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900">{resume.title}</p>
          <p className="mt-0.5 text-xs text-slate-400">Edited {new Date(resume.updatedAt).toLocaleDateString()}</p>
        </div>
        <div className="relative shrink-0">
          <button
            onClick={e => { e.stopPropagation(); setMenu(p => !p); }}
            className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-slate-50 hover:text-slate-600">
            <MoreVertical size={15} />
          </button>
          <AnimatePresence>
            {menu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenu(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: .92, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: .92, y: -4 }}
                  transition={{ duration: .15 }}
                  className="absolute right-0 top-8 z-20 min-w-[148px] overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl">
                  {[
                    { icon: Edit3, label: 'Edit', color: 'text-slate-600', onClick: () => { setMenu(false); onOpen(); } },
                    { icon: Download, label: 'Download', color: 'text-slate-600', onClick: () => setMenu(false) },
                    { icon: Trash2, label: 'Delete', color: 'text-red-500', onClick: () => { setMenu(false); onDelete?.(resume._id); } },
                  ].map(({ icon, label, color, onClick }) => (
                    <button key={label} onClick={onClick}
                      className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors hover:bg-slate-50 ${color}`}>
                      {React.createElement(icon, { size: 13 })} {label}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

const MyResumes = () => {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('sureume_token');
    if (!token) { navigate('/login'); return; }
    (async () => {
      try {
        const res = await fetch('http://localhost:5001/api/resumes', { headers: { Authorization: `Bearer ${token}` } });
        if (res.status === 401) { navigate('/login'); return; }
        if (!res.ok) throw new Error();
        const data = await res.json();
        setResumes(Array.isArray(data) ? data : []);
      } catch {
        setResumes([]);
      }
    })();
  }, [navigate]);

  const createNew = async () => {
    const token = localStorage.getItem('sureume_token');
    if (!token) { navigate('/login'); return; }
    try {
      const res = await fetch('http://localhost:5001/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: 'Untitled Resume', resumeData: {} }),
      });
      if (res.status === 401) { navigate('/login'); return; }
      if (!res.ok) throw new Error();
      const doc = await res.json();
      navigate(`/builder/${doc._id}`);
    } catch {}
  };

  const remove = async (id) => {
    const ok = window.confirm('Are you sure you want to delete this resume?');
    if (!ok) return;
    const token = localStorage.getItem('sureume_token');
    if (!token) { navigate('/login'); return; }
    try {
      const res = await fetch(`http://localhost:5001/api/resumes/${id}`, {
        method: 'DELETE', headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) { navigate('/login'); return; }
      if (!res.ok) throw new Error();
      setResumes(p => p.filter(r => r._id !== id));
    } catch {}
  };

  const filtered = resumes.filter(r => (r.title || '').toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="f-display text-2xl font-semibold text-slate-900">My Resumes</h1>
          <p className="mt-0.5 text-xs text-slate-400">{filtered.length} total</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search resumes…"
              className="w-60 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-300 focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={createNew}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-md"
            style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', boxShadow: '0 4px 16px rgba(37,99,235,.35)' }}>
            <Plus size={15} /> New Resume
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <motion.div>
          <motion.button
            whileHover={{ scale: 1.02, y: -3 }}
            onClick={createNew}
            className="group flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-transparent transition-all hover:border-blue-500 hover:bg-blue-50/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-slate-400 transition-all group-hover:border-blue-500 group-hover:bg-blue-100 group-hover:text-blue-600">
              <Plus size={22} />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-500 group-hover:text-blue-700">New Resume</p>
              <p className="mt-0.5 text-xs text-slate-400">Start from scratch</p>
            </div>
          </motion.button>
        </motion.div>

        {filtered.map((resume) => (
          <motion.div key={resume._id}>
            <ResumeCard resume={resume} onOpen={() => navigate(`/builder/${resume._id}`)} onDelete={remove} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MyResumes;
