import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TEMPLATES = [
  { id: 'modern', label: 'Modern', desc: 'Bold header + 2-col', accent: '#7c3aed' },
  { id: 'classic', label: 'Classic', desc: 'Elegant centered', accent: '#2563eb' },
  { id: 'minimal', label: 'Minimal', desc: 'Ultra clean', accent: '#059669' },
  { id: 'executive', label: 'Executive', desc: 'Rich sidebar', accent: '#d97706' },
];

const Templates = () => {
  const navigate = useNavigate();
  const [loadingId, setLoadingId] = useState(null);

  const useTemplate = async (tpl) => {
    const token = localStorage.getItem('sureume_token');
    if (!token) { navigate('/login'); return; }
    setLoadingId(tpl.id);
    try {
      const res = await fetch('http://localhost:5001/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: `${tpl.label} Resume`, resumeData: { template: tpl.id } }),
      });
      if (res.status === 401) { navigate('/login'); return; }
      if (!res.ok) throw new Error();
      const doc = await res.json();
      navigate(`/builder/${doc._id}`);
    } catch {
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="px-8 py-8">
      <h1 className="f-display mb-6 text-2xl font-semibold text-slate-900">Templates</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TEMPLATES.map(t => (
          <div key={t.id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-3 h-40 w-full rounded-xl bg-slate-50"
              style={{ border: `2px dashed ${t.accent}40` }} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">{t.label}</p>
                <p className="text-xs text-slate-400">{t.desc}</p>
              </div>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                disabled={loadingId === t.id}
                onClick={() => useTemplate(t)}
                className="rounded-lg px-3 py-1.5 text-xs font-bold text-white"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                {loadingId === t.id ? 'Creating…' : 'Use Template'}
              </motion.button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Templates;
