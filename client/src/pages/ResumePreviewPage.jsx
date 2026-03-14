/**
 * ResumePreviewPage.jsx
 * Public share page — route: /preview/:resumeId  (as defined in App.jsx)
 * Reads resume data from localStorage (same key as ResumeBuilder).
 * When backend is ready: swap fetchResumeById() body with an API call.
 *
 * Share URL format: https://yourdomain.com/preview/k3f9x2a
 */

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Sparkles, ExternalLink, AlertTriangle, Check, Loader2 } from 'lucide-react';
import ResumePreview from '../components/ResumePreview.jsx';

/* ─────────────────────────────────────────────
   STORAGE READER  (mirrors ResumeBuilder.jsx)
   Replace this function body with your API call when ready.
───────────────────────────────────────────── */
const STORAGE_KEY = (id) => `sureume_resume_${id}`;

const fetchResumeById = (id) =>
  new Promise((resolve, reject) => {
    // Simulate async (API latency)
    setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY(id));
        if (!raw) return reject(new Error('not-found'));
        const parsed = JSON.parse(raw);
        const { _savedAt, ...data } = parsed; // strip internal meta
        resolve(data);
      } catch {
        reject(new Error('parse-error'));
      }
    }, 300);
  });

/* ─────────────────────────────────────────────
   SCALE CONTROLS
───────────────────────────────────────────── */
const SCALES = [
  { label: 'Fit', val: 0.62 },
  { label: '75%', val: 0.75 },
  { label: '90%', val: 0.90 },
  { label: '100%', val: 1.00 },
];

/* ─────────────────────────────────────────────
   LOADING SCREEN
───────────────────────────────────────────── */
const LoadingScreen = () => (
  <div className="flex h-screen w-full items-center justify-center bg-slate-50">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white px-8 py-7 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
        <Loader2 size={18} className="animate-spin text-violet-500" />
      </div>
      <p className="text-sm font-semibold text-slate-700">Loading resume…</p>
    </motion.div>
  </div>
);

/* ─────────────────────────────────────────────
   NOT FOUND SCREEN
───────────────────────────────────────────── */
const NotFoundScreen = ({ resumeId }) => (
  <div className="flex h-screen w-full items-center justify-center bg-slate-50">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white px-8 py-8 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50">
        <AlertTriangle size={20} className="text-amber-500" />
      </div>
      <h2 className="text-base font-bold text-slate-800">Resume Not Found</h2>
      <p className="mt-2 text-sm text-slate-500 leading-relaxed">
        The resume <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-violet-600">#{resumeId}</code> doesn't exist or hasn't been saved yet.
      </p>
      <p className="mt-2 text-xs text-slate-400">
        Ask the sender to open their resume builder and click <strong>Save</strong> or <strong>Share</strong> before sending the link.
      </p>
      <div className="mt-6 flex flex-col gap-2">
        <Link to="/signup"
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-bold text-white hover:bg-violet-700 transition-colors">
          <Sparkles size={14} /> Create Your Own Resume
        </Link>
        <Link to="/" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">← Back to Home</Link>
      </div>
    </motion.div>
  </div>
);

/* ─────────────────────────────────────────────
   COPY LINK BUTTON
───────────────────────────────────────────── */
const CopyLinkBtn = ({ resumeId }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}/preview/${resumeId}`;
    try { await navigator.clipboard.writeText(url); }
    catch {
      const el = document.createElement('input');
      el.value = url; document.body.appendChild(el); el.select();
      document.execCommand('copy'); document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy}
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all
        ${copied
          ? 'border-emerald-200 bg-emerald-50 text-emerald-600'
          : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600'}`}>
      {copied ? <><Check size={12} /> Copied!</> : <><ExternalLink size={12} /> Copy Link</>}
    </button>
  );
};

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
const ResumePreviewPage = () => {
  const { resumeId } = useParams();
  const [status, setStatus] = useState('loading'); // loading | ready | not-found | error
  const [resumeData, setResume] = useState(null);
  const [scale, setScale] = useState(0.75);

  useEffect(() => {
    if (!resumeId) { setStatus('not-found'); return; }
    let mounted = true;
    fetchResumeById(resumeId)
      .then(data => { if (mounted) { setResume(data); setStatus('ready'); } })
      .catch(() => { if (mounted) setStatus('not-found'); });
    return () => { mounted = false; };
  }, [resumeId]);

  /* Responsive initial scale */
  useEffect(() => {
    const update = () => setScale(window.innerWidth < 900 ? 0.58 : 0.75);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  if (status === 'loading') return <LoadingScreen />;
  if (status === 'not-found' || status === 'error') return <NotFoundScreen resumeId={resumeId} />;

  const name = `${resumeData.personalInfo?.firstName || ''} ${resumeData.personalInfo?.lastName || ''}`.trim() || 'Resume';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Lora:wght@500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #ddd6fe; border-radius: 99px; }
      `}</style>

      <div className="flex h-screen w-full flex-col overflow-hidden bg-slate-50"
        style={{ fontFamily: "'Sora', system-ui, sans-serif" }}>

        {/* ── HEADER ── */}
        <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
          {/* Sureume logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl shadow-sm"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
              <Sparkles size={14} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-900" style={{ fontFamily: "'Lora', serif" }}>
                Sureume
              </div>
              <div className="text-[10px] text-slate-400 leading-none">Resume Builder</div>
            </div>
          </Link>

          {/* Resume name + ID */}
          <div className="flex flex-col items-center">
            <span className="text-sm font-semibold text-slate-700">{name}</span>
            <span className="font-mono text-[10px] text-slate-400">#{resumeId}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Scale controls */}
            <div className="hidden sm:flex overflow-hidden rounded-lg border border-slate-200">
              {SCALES.map(s => (
                <button key={s.val} onClick={() => setScale(s.val)}
                  className={`px-2.5 py-1.5 text-[10px] font-bold transition-colors
                    ${scale === s.val ? 'bg-violet-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}>
                  {s.label}
                </button>
              ))}
            </div>

            <CopyLinkBtn resumeId={resumeId} />

            <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
              <Download size={12} /> Download PDF
            </button>

            <Link to="/signup"
              className="rounded-xl px-3.5 py-2 text-xs font-bold text-white hover:opacity-90 transition-opacity"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
              Create Resume →
            </Link>
          </div>
        </header>

        {/* ── CANVAS ── */}
        <div className="flex flex-1 items-start justify-center overflow-auto px-6 py-8"
          style={{
            background: '#f0eeff',
            backgroundImage: 'radial-gradient(circle, #c4b5fd 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}>
          <AnimatePresence>
            <motion.div
              key={resumeId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center', width: 794, flexShrink: 0,
                transform: `scale(${scale})`
              }}>
              <div className="overflow-hidden rounded-2xl bg-white"
                style={{
                  aspectRatio: '210/297',
                  boxShadow: '0 32px 80px rgba(100,80,200,.22), 0 4px 16px rgba(0,0,0,.1)',
                }}>
                <ResumePreview data={resumeData} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── FOOTER ── */}
        <footer className="shrink-0 border-t border-slate-200 bg-white px-6 py-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Built with <span className="text-violet-500 font-semibold">Sureume</span> · AI-powered resume builder
            </p>
            <Link to="/signup"
              className="flex items-center gap-1.5 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-600 hover:bg-violet-100 transition-colors">
              <Sparkles size={11} /> Build your resume free
            </Link>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ResumePreviewPage;