import React, { useMemo, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Plus, MoreVertical, Upload, FileText, Settings,
  LayoutDashboard, Star, TrendingUp, Clock, ChevronRight,
  Search, Bell, LogOut, Wand2, Download, Trash2, Edit3, X,
  CheckCircle, BarChart2, Zap, Loader2
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const ease = [0.22, 1, 0.36, 1];
const MOTION = motion;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease, delay },
});

// const makeId = () => (
//   Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4)
// );
/* ═══════════════════════════════════
   STATIC DATA
═══════════════════════════════════ */
// const RESUMES = [
//   { id: 'fe-google', title: 'Frontend Engineer', company: 'Google', edited: '2 days ago', score: 94, status: 'strong' },
//   { id: 'pd-figma', title: 'Product Designer', company: 'Figma', edited: '5 days ago', score: 88, status: 'good' },
//   { id: 'ds-stripe', title: 'Data Scientist', company: 'Stripe', edited: '1 week ago', score: 76, status: 'fair' },
//   { id: 'pm-notion', title: 'Product Manager', company: 'Notion', edited: '2 weeks ago', score: 91, status: 'strong' },
// ];


const NAV = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: FileText, label: 'My Resumes', active: false },
  { icon: Star, label: 'Templates', active: false },
  { icon: BarChart2, label: 'Analytics', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

const SCORE_COLOR = (s) =>
  s >= 90 ? '#22c55e' : s >= 75 ? '#3b82f6' : '#f59e0b';

const SCORE_BG = (s) =>
  s >= 90 ? 'rgba(34,197,94,.12)' : s >= 75 ? 'rgba(59,130,246,.12)' : 'rgba(245,158,11,.12)';

/* ═══════════════════════════════════
   RESUME CARD
═══════════════════════════════════ */
const ResumeCard = ({ resume, onOpen, onDelete, onDownload }) => {
  const [menu, setMenu] = useState(false);
  const lines = useMemo(() => [1, 0.88, 0.72, 0.95, 0.6, 0.82], []);

  // Calculate a mock score based on content length or random for now
  const score = 85;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease }}
      className="group relative cursor-pointer rounded-2xl border border-slate-100 bg-white shadow-sm"
      style={{ transition: 'box-shadow .25s ease' }}
      onClick={() => !menu && onOpen()}
    >
      {/* Preview area */}
      <div className="relative h-44 overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-5">
        {/* Skeleton lines */}
        <div className="space-y-2.5">
          <div className="h-3 w-2/5 rounded-full" style={{ background: '#1e1b4b' }} />
          <div className="h-2 w-1/3 rounded-full bg-slate-300" />
          <div className="mt-3 h-1.5 w-1/4 rounded-full" style={{ background: '#7c3aed' }} />
          {lines.map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-slate-200" style={{ width: `${w * 100}%` }} />
          ))}
        </div>

        {/* Score badge */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold shadow-sm"
          style={{ background: SCORE_BG(score), color: SCORE_COLOR(score), border: `1px solid ${SCORE_COLOR(score)}30` }}>
          {score}
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center gap-3 rounded-t-2xl backdrop-blur-[2px]"
          style={{ background: 'rgba(30,16,64,.45)' }}
          onClick={e => { e.stopPropagation(); onOpen(); }}
        >
          <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-violet-700 shadow-md">
            <Edit3 size={12} /> Open Editor
          </span>
        </motion.div>
      </div>

      {/* Card footer */}
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900">{resume.title}</p>
          <p className="mt-0.5 text-xs text-slate-400">Edited {new Date(resume.updatedAt).toLocaleDateString()}</p>
        </div>

        {/* Context menu */}
        <div className="relative shrink-0">
          <button
            onClick={e => { e.stopPropagation(); setMenu(p => !p); }}
            className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-slate-50 hover:text-slate-600"
          >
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
                  className="absolute right-0 top-8 z-20 min-w-[148px] overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl"
                >
                  {[
                    { icon: Edit3, label: 'Edit', color: 'text-slate-600', onClick: () => { setMenu(false); onOpen(); } },
                    { icon: Download, label: 'Download PDF', color: 'text-slate-600', onClick: () => { setMenu(false); onDownload?.(); } },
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

/* ═══════════════════════════════════
   UPLOAD MODAL
═══════════════════════════════════ */
const UploadModal = ({ onClose }) => {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) setFile(f);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(15,8,40,.6)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: .94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: .94, y: 16 }} transition={{ duration: .3, ease }}
        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="f-display text-xl font-semibold text-slate-900">Upload Resume</h2>
            <p className="mt-0.5 text-xs text-slate-500">PDF or DOCX — we'll parse and enhance it with AI</p>
          </div>
          <button onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700">
            <X size={16} />
          </button>
        </div>

        {/* Drop zone */}
        <div className="p-6">
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed py-10 transition-all"
            style={{
              borderColor: dragging ? '#7c3aed' : file ? '#22c55e' : '#e2e8f0',
              background: dragging ? 'rgba(124,58,237,.04)' : file ? 'rgba(34,197,94,.04)' : '#fafafa',
            }}
          >
            <input ref={inputRef} type="file" accept=".pdf,.docx" className="hidden"
              onChange={e => setFile(e.target.files[0])} />

            {file ? (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
                  <CheckCircle size={24} className="text-emerald-600" />
                </div>
                <p className="text-sm font-semibold text-slate-800">{file.name}</p>
                <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
              </>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100">
                  <Upload size={22} className="text-violet-600" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-700">Drag & drop your file here</p>
                  <p className="mt-0.5 text-xs text-slate-400">or <span className="text-violet-600 font-semibold">browse</span> to choose</p>
                </div>
                <p className="text-[11px] text-slate-300">Supports PDF, DOCX · Max 10 MB</p>
              </>
            )}
          </div>

          {/* AI parse note */}
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
            <Wand2 size={14} className="shrink-0 text-blue-600" />
            <p className="text-xs text-blue-700">AI will automatically extract and structure your content, then suggest improvements.</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.97 }}
            disabled={!file}
            className="mt-5 w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-lg transition-opacity disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', boxShadow: '0 6px 24px rgba(37,99,235,.35)' }}
          >
            {file ? 'Parse & Import Resume' : 'Select a file to continue'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ═══════════════════════════════════
   MAIN DASHBOARD
═══════════════════════════════════ */
const Dashboard = () => {
  const navigate = useNavigate();
  const name = 'Suyash';
  const firstName = 'Suyash';
  const [showUpload, setShowUpload] = useState(false);
  const [search, setSearch] = useState('');
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('sureume_token');
    if (!token) {
      navigate('/login');
      return;
    }
    (async () => {
      try {
        const res = await fetch('http://localhost:5001/api/resumes', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          navigate('/login');
          return;
        }
        if (!res.ok) throw new Error('Failed to load resumes');
        const data = await res.json();
        setResumes(Array.isArray(data) ? data : []);
      } catch (e) {
        setResumes([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  const createNewResume = async () => {
    const token = localStorage.getItem('sureume_token');
    if (!token) {
      navigate('/login');
      return;
    }
    try {
      const res = await fetch('http://localhost:5001/api/resumes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: 'Untitled Resume', resumeData: {} }),
      });
      if (res.status === 401) {
        navigate('/login');
        return;
      }
      if (!res.ok) throw new Error('Failed to create resume');
      const doc = await res.json();
      navigate(`/builder/${doc._id}`);
    } catch (e) {
      // optional: show toast
    }
  };

  const filtered = resumes.filter(r =>
    (r.title || '').toLowerCase().includes(search.toLowerCase())
  );

  const deleteResume = async (id) => {
    if (!id) return;
    const ok = window.confirm('Are you sure you want to delete this resume?');
    if (!ok) return;
    const token = localStorage.getItem('sureume_token');
    if (!token) {
      navigate('/login');
      return;
    }
    try {
      const res = await fetch(`http://localhost:5001/api/resumes/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        navigate('/login');
        return;
      }
      if (!res.ok) throw new Error('Failed to delete');
      setResumes(prev => prev.filter(r => r._id !== id));
    } catch {
      // optional: toast
    }
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Lora:ital,wght@0,500;0,600;1,500;1,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        body { font-family: 'Sora', system-ui, sans-serif; }
        .f-display { font-family: 'Lora', Georgia, serif; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ddd6fe; border-radius: 99px; }
      `}</style>

      <div className="px-8 py-8" style={{ fontFamily: "'Sora', system-ui, sans-serif" }}>

        {/* Top bar */}
        <header className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-8 py-4">
          <div>
            <h1 className="f-display text-2xl font-semibold text-slate-900">
              Good morning, {firstName} 👋
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">Here's what's happening with your resumes today.</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search resumes…"
                className="w-52 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-300 focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
              />
            </div>
            {/* Bell */}
            <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition-colors hover:text-slate-700">
              <Bell size={16} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
            </button>
            {/* New resume */}
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={createNewResume}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-md"
              style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', boxShadow: '0 4px 16px rgba(37,99,235,.35)' }}
            >
              <Plus size={15} /> New Resume
            </motion.button>
          </div>
        </header>

        <div className="mt-6">

          {/* Quick actions */}

          <motion.div {...fadeUp(0.12)} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Create new */}
            <motion.button
              whileHover={{ scale: 1.015, y: -2 }} whileTap={{ scale: 0.99 }}
              onClick={createNewResume}
              className="group relative overflow-hidden rounded-2xl p-6 text-left shadow-md"
              style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', boxShadow: '0 8px 28px rgba(37,99,235,.32)' }}
            >
              {/* bg pattern */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Plus size={22} className="text-white" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">Create New Resume</h3>
                <p className="mt-1 text-xs leading-relaxed text-blue-200">Start from a blank canvas or pick a template.</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-200">
                  Get started <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.button>

            {/* Upload */}
            <motion.button
              whileHover={{ scale: 1.015, y: -2 }} whileTap={{ scale: 0.99 }}
              onClick={() => setShowUpload(true)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                <Upload size={22} className="text-blue-600" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">Upload Existing Resume</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">Import PDF or DOCX — AI will parse and enhance it.</p>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-600">
                Upload now <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          </motion.div>

          {/* Resumes section */}
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="f-display text-xl font-semibold text-slate-900">Your Resumes</h2>
              <p className="mt-0.5 text-xs text-slate-400">{filtered.length} resume{filtered.length !== 1 ? 's' : ''} found</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800">
              View all <ChevronRight size={13} />
            </button>
          </div>

          <motion.div
            variants={stagger} initial="hidden" animate="visible"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {/* New card */}
            <motion.div variants={item}>
              <motion.button
                whileHover={{ scale: 1.02, y: -3 }}
                onClick={createNewResume}
                className="group flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-transparent transition-all hover:border-blue-500 hover:bg-blue-50/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-slate-400 transition-all group-hover:border-blue-500 group-hover:bg-blue-100 group-hover:text-blue-600">
                  <Plus size={22} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-500 group-hover:text-blue-700">New Resume</p>
                  <p className="mt-0.5 text-xs text-slate-400">Start from scratch</p>
                </div>
              </motion.button>
            </motion.div>

            {/* Resume cards */}
            {filtered.map((resume) => (
              <motion.div key={resume._id} variants={item}>
                <ResumeCard
                  resume={resume}
                  onOpen={() => navigate(`/builder/${resume._id}`)}
                  onDownload={() => navigate(`/builder/${resume._id}?print=true`)}
                  onDelete={(id) => deleteResume(id)}
                />
              </motion.div>
            ))}

            {/* No results */}
            {filtered.length === 0 && (
              <motion.div variants={item}
                className="col-span-full flex flex-col items-center justify-center gap-3 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                  <Search size={22} className="text-slate-400" />
                </div>
                <p className="text-sm font-semibold text-slate-600">No resumes match "{search}"</p>
                <button onClick={() => setSearch('')} className="text-xs font-semibold text-blue-600 hover:underline">
                  Clear search
                </button>
              </motion.div>
            )}
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="mt-10">
            <h2 className="f-display mb-4 text-xl font-semibold text-slate-900">Recent Activity</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
              {[
                { icon: Edit3, color: '#2563eb', text: 'Edited "Frontend Engineer – Google"', time: '2 days ago' },
                { icon: Wand2, color: '#2563eb', text: 'AI rewrote 4 bullets in "Product Designer"', time: '5 days ago' },
                { icon: Download, color: '#059669', text: 'Downloaded "Data Scientist – Stripe" PDF', time: '1 week ago' },
                { icon: Plus, color: '#db2777', text: 'Created "Product Manager – Notion"', time: '2 weeks ago' },
              ].map(({ icon, color, text, time }, i, arr) => (
                <div key={i}
                  className={`flex items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50
                      ${i < arr.length - 1 ? 'border-b border-slate-50' : ''}`}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `${color}15` }}>
                    {React.createElement(icon, { size: 14, style: { color } })}
                  </div>
                  <p className="flex-1 text-sm text-slate-700">{text}</p>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock size={11} /> {time}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* ══ UPLOAD MODAL ══ */}
      <AnimatePresence>
        {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
      </AnimatePresence>
    </>
  );
};

export default Dashboard;
