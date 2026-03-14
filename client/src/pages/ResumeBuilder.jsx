/**
 * ResumeBuilder.jsx
 * Full resume editor — 6 content tabs + Design tab.
 * AI Enhance wired to Projects & Qualifications.
 * Unique resume IDs with localStorage persistence for sharing.
 * Live preview via ResumePreview.jsx.
 */

import { useMemo, useState, useRef, useCallback, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Wand2, Download, Eye, Sparkles, ExternalLink,
  User, Briefcase, GraduationCap, Star, Code2, Award,
  Check, Palette, Zap, Save,
  Phone, Mail, MapPin, Globe, Linkedin, Camera, X,
  Plus, Trash2, ChevronUp, ChevronDown, Loader2,
} from 'lucide-react';
import ResumePreview from '../components/ResumePreview.jsx';

/* ─────────────────────────────────────────────
   UNIQUE ID + LOCAL STORAGE HELPERS
   When backend is integrated, replace saveResume/loadResume
   with API calls — the interface stays identical.
───────────────────────────────────────────── */

/** Generates a 7-char URL-safe ID like "k3f9x2a" */
const genId = () => Math.random().toString(36).slice(2, 9);

const STORAGE_KEY = (id) => `sureume_resume_${id}`;

const saveResume = (id, data) => {
  try {
    // Strip blob image URLs (can't persist across sessions)
    const serialisable = {
      ...data,
      _savedAt: Date.now(),
      personalInfo: { ...data.personalInfo, image: data.personalInfo?.image?.startsWith('blob:') ? '' : (data.personalInfo?.image || '') },
    };
    localStorage.setItem(STORAGE_KEY(id), JSON.stringify(serialisable));
    return true;
  } catch { return false; }
};

const loadResume = (id) => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY(id));
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1];

const THEME_COLORS = [
  { hex: '#7c3aed', name: 'Violet' },
  { hex: '#2563eb', name: 'Blue' },
  { hex: '#0891b2', name: 'Cyan' },
  { hex: '#059669', name: 'Emerald' },
  { hex: '#dc2626', name: 'Red' },
  { hex: '#d97706', name: 'Amber' },
  { hex: '#111827', name: 'Slate' },
  { hex: '#db2777', name: 'Pink' },
];

const TEMPLATES = [
  { id: 'modern', label: 'Nova', desc: 'Bold header + 2-col' },
  { id: 'classic', label: 'Apex', desc: 'Elegant centred classic' },
  { id: 'minimal', label: 'Slate', desc: 'Ultra clean, accent bar' },
  { id: 'executive', label: 'Prism', desc: 'Rich sidebar executive' },
];

const TABS = [
  { id: 'personal', icon: User, label: 'Personal' },
  { id: 'experience', icon: Briefcase, label: 'Experience' },
  { id: 'education', icon: GraduationCap, label: 'Education' },
  { id: 'projects', icon: Code2, label: 'Projects' },
  { id: 'qualifications', icon: Award, label: 'Qualifications' },
  { id: 'skills', icon: Star, label: 'Skills' },
  { id: 'design', icon: Palette, label: 'Design' },
];

const SKILL_SUGGESTIONS = ['React', 'TypeScript', 'Node.js', 'Figma', 'Python', 'SQL', 'AWS', 'Docker', 'Next.js', 'GraphQL', 'Vue.js', 'Swift', 'Kotlin', 'Rust', 'C++'];

/* ─────────────────────────────────────────────
   AI ENHANCE — calls Anthropic API
───────────────────────────────────────────── */
const useAiEnhance = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const enhance = useCallback(async (prompt) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.find(b => b.type === 'text')?.text || '';
      setResult(text.trim());
    } catch (e) {
      setError('AI enhance failed. Try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, result, error, enhance, clear: () => { setResult(null); setError(null); } };
};

/* ─────────────────────────────────────────────
   SHARED UI ATOMS
───────────────────────────────────────────── */
const SL = ({ children }) => (
  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{children}</p>
);

const HR = () => <div className="my-4 h-px bg-slate-100" />;

const Field = ({ label, value, onChange, type = 'text', icon: Icon, placeholder, className = '' }) => (
  <div className={`group relative ${className}`}>
    {Icon && (
      <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-violet-400 transition-colors">
        <Icon size={13} />
      </div>
    )}
    <input type={type} value={value ?? ''} onChange={e => onChange(e.target.value)}
      placeholder={placeholder || label}
      className={`w-full rounded-xl border border-slate-200 bg-white py-2.5 text-sm text-slate-800 outline-none transition-all
        placeholder:text-slate-300 focus:border-violet-400 focus:ring-2 focus:ring-violet-100
        ${Icon ? 'pl-10 pr-4' : 'px-4'}`}
    />
  </div>
);

const Textarea = ({ label, value, onChange, rows = 3 }) => (
  <textarea rows={rows} value={value ?? ''} onChange={e => onChange(e.target.value)}
    placeholder={label}
    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700
      outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-100 placeholder:text-slate-300"
  />
);

const Toggle = ({ value, onChange, label, icon: Icon }) => (
  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
      {Icon && <Icon size={14} className="text-violet-500" />}
      {label}
    </div>
    <button type="button" onClick={() => onChange(!value)}
      className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${value ? 'bg-violet-600' : 'bg-slate-200'}`}>
      <motion.span
        animate={{ x: value ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm"
        style={{ left: 0 }}
      />
    </button>
  </div>
);

/* AI chip — shows suggestions */
const AiSuggestion = ({ text, onApply, onDismiss, loading }) => {
  if (loading) return (
    <div className="flex items-center gap-2.5 rounded-xl border border-violet-100 bg-violet-50 p-3">
      <Loader2 size={13} className="animate-spin text-violet-400" />
      <span className="text-xs text-violet-500">AI is enhancing your content…</span>
    </div>
  );
  if (!text) return null;
  return (
    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="flex items-start gap-2.5 rounded-xl border border-violet-100 bg-violet-50 p-3">
      <Sparkles size={13} className="mt-0.5 shrink-0 text-violet-500" />
      <p className="flex-1 text-xs leading-relaxed text-violet-800 whitespace-pre-wrap">{text}</p>
      <div className="flex gap-1.5 shrink-0">
        <button onClick={onApply}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white hover:bg-violet-700">
          <Check size={11} />
        </button>
        <button onClick={onDismiss}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-100 text-violet-400 hover:bg-violet-200">
          <X size={11} />
        </button>
      </div>
    </motion.div>
  );
};

/* Collapsible card */
const Card = ({ title, subtitle, onRemove, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease }}
      className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex cursor-pointer items-center justify-between px-4 py-3"
        onClick={() => setOpen(o => !o)}>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-slate-700">{title || 'Untitled'}</p>
          {subtitle && <p className="truncate text-[10px] text-slate-400">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1.5 ml-2 shrink-0">
          <button onClick={e => { e.stopPropagation(); onRemove(); }}
            className="flex h-6 w-6 items-center justify-center rounded-lg text-slate-300 hover:bg-red-50 hover:text-red-400 transition-colors">
            <Trash2 size={12} />
          </button>
          {open ? <ChevronUp size={13} className="text-slate-400" /> : <ChevronDown size={13} className="text-slate-400" />}
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            transition={{ duration: 0.22, ease }} className="overflow-hidden">
            <div className="border-t border-slate-50 px-4 pb-4 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const AddBtn = ({ label, onClick }) => (
  <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={onClick}
    className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-3.5
      text-sm font-semibold text-slate-400 transition-all hover:border-violet-400 hover:bg-violet-50 hover:text-violet-600">
    <Plus size={15} /> {label}
  </motion.button>
);

/* Bullet editor (shared by Experience, Projects, Qualifications) */
const BulletEditor = ({ bullets = [''], onChange, onRewriteBullet, expId, role, rewritingId }) => {
  const addBullet = () => onChange([...bullets, '']);
  const updateBullet = (i, v) => onChange(bullets.map((b, j) => j === i ? v : b));
  const removeBullet = (i) => onChange(bullets.filter((_, j) => j !== i));

  return (
    <div>
      <div className="space-y-2">
        {bullets.map((b, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="mt-2.5 text-slate-300">•</span>
            <textarea value={b} rows={2}
              onChange={e => updateBullet(i, e.target.value)}
              placeholder="Describe an achievement with measurable impact…"
              className="flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-100 placeholder:text-slate-300"
            />
            {bullets.length > 1 && (
              <button onClick={() => removeBullet(i)} className="mt-2 text-slate-300 hover:text-red-400 transition-colors">
                <X size={12} />
              </button>
            )}
            {onRewriteBullet && (
              <button
                onClick={() => onRewriteBullet(expId, i, b, role)}
                disabled={rewritingId === `${expId}-${i}`}
                className="mt-2 ml-1 flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-violet-700 disabled:opacity-60">
                {rewritingId === `${expId}-${i}` ? <Loader2 size={10} className="animate-spin" /> : <Sparkles size={10} />} {rewritingId === `${expId}-${i}` ? 'Thinking…' : 'Rewrite'}
              </button>
            )}
          </div>
        ))}
      </div>
      <button onClick={addBullet}
        className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-violet-500 transition-colors">
        <Plus size={11} /> Add bullet
      </button>
    </div>
  );
};

/* Score ring */
const ScoreRing = ({ score }) => {
  const r = 22, circ = 2 * Math.PI * r;
  const col = score >= 90 ? '#22c55e' : score >= 75 ? '#7c3aed' : '#f59e0b';
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <svg width={64} height={64} className="-rotate-90">
        <circle cx={32} cy={32} r={r} fill="none" stroke="#f1f5f9" strokeWidth={4} />
        <motion.circle cx={32} cy={32} r={r} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round"
          initial={{ strokeDasharray: `0 ${circ}` }}
          animate={{ strokeDasharray: `${(score / 100) * circ} ${circ}` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-base font-black leading-none" style={{ color: col }}>{score}</span>
        <span className="text-[8px] font-bold uppercase tracking-wide text-slate-400">score</span>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: PERSONAL
───────────────────────────────────────────── */
const PersonalPanel = ({ data, setField }) => {
  const [chips, setChips] = useState([]);
  const [analysing, setAnalysing] = useState(false);
  const fileRef = useRef(null);
  const [bgLoading, setBgLoading] = useState(false);

  const toBase64FromUrl = async (url) => {
    const resp = await fetch(url);
    const blob = await resp.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleRemoveBackground = async () => {
    try {
      if (!data.image) return;
      setBgLoading(true);
      const token = localStorage.getItem('sureume_token');
      if (!token) return;
      const base64 = data.image.startsWith('data:')
        ? data.image
        : await toBase64FromUrl(data.image);
      const res = await fetch('http://localhost:5001/api/ai/remove-bg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ image: base64 }),
      });
      if (!res.ok) {
        setBgLoading(false);
        return;
      }
      const j = await res.json();
      const newImg = j?.image || data.image;
      setField('personalInfo.image', newImg);
    } catch {
      // ignore
    } finally {
      setBgLoading(false);
    }
  };

  const analyse = () => {
    setAnalysing(true);
    setTimeout(() => {
      setAnalysing(false);
      setChips([
        'Add a professional summary — recruiters spend 7 seconds on a resume; a summary hooks them instantly.',
        'Add your portfolio link to stand out from applicants without one.',
      ]);
    }, 1300);
  };

  return (
    <div className="space-y-5">
      {/* Photo */}
      <div>
        <SL>Profile Photo</SL>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="h-16 w-16 overflow-hidden rounded-2xl border-2 border-slate-100 bg-slate-50">
              {data.image
                ? <img src={data.image} alt="profile" className="h-full w-full object-cover" />
                : <div className="flex h-full w-full items-center justify-center text-slate-300"><User size={22} /></div>}
            </div>
            {data.image && (
              <button onClick={() => setField('personalInfo.image', '')}
                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow">
                <X size={9} />
              </button>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <button onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 py-2.5 text-xs font-semibold text-slate-500 transition-all hover:border-violet-400 hover:bg-violet-50 hover:text-violet-600">
              <Camera size={13} /> {data.image ? 'Change Photo' : 'Upload Photo'}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden"
              onChange={e => {
                const f = e.target.files?.[0];
                if (f) setField('personalInfo.image', URL.createObjectURL(f));
                e.target.value = '';
              }} />
            <Toggle value={!!data.removeBg} onChange={v => setField('personalInfo.removeBg', v)}
              label="AI Background Removal" icon={Wand2} />
            <div>
              <button onClick={handleRemoveBackground} disabled={!data.image || bgLoading}
                className="mt-2 flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm hover:bg-violet-700 disabled:opacity-50">
                {bgLoading ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />} Remove Background
              </button>
            </div>
          </div>
        </div>
      </div>
      <HR />

      <div>
        <SL>Basic Info</SL>
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="First Name" icon={User} value={data.firstName} onChange={v => setField('personalInfo.firstName', v)} />
            <Field label="Last Name" value={data.lastName} onChange={v => setField('personalInfo.lastName', v)} />
          </div>
          <Field label="Profession / Title" value={data.profession} onChange={v => setField('personalInfo.profession', v)} />
          <div>
            <SL>Professional Summary</SL>
            <Textarea label="2–3 sentences about who you are and what you bring…" rows={3}
              value={data.summary} onChange={v => setField('personalInfo.summary', v)} />
          </div>
        </div>
      </div>
      <HR />

      <div>
        <SL>Contact Details</SL>
        <div className="space-y-2.5">
          <Field label="Email" icon={Mail} type="email" value={data.email} onChange={v => setField('personalInfo.email', v)} />
          <Field label="Phone" icon={Phone} value={data.phone} onChange={v => setField('personalInfo.phone', v)} />
          <Field label="Location" icon={MapPin} value={data.location} onChange={v => setField('personalInfo.location', v)} />
          <Field label="LinkedIn" icon={Linkedin} value={data.linkedin} onChange={v => setField('personalInfo.linkedin', v)} />
          <Field label="Portfolio" icon={Globe} value={data.portfolio} onChange={v => setField('personalInfo.portfolio', v)} />
        </div>
      </div>
      <HR />

      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <SL>AI Suggestions</SL>
          <button onClick={analyse} disabled={analysing}
            className="flex items-center gap-1.5 rounded-lg bg-violet-50 px-3 py-1.5 text-[11px] font-bold text-violet-600 hover:bg-violet-100 disabled:opacity-60">
            {analysing
              ? <><span className="h-3 w-3 animate-spin rounded-full border-2 border-violet-300 border-t-violet-600" /> Thinking…</>
              : <><Sparkles size={11} /> Analyse Profile</>}
          </button>
        </div>
        <AnimatePresence>
          {chips.map((c, i) => (
            <AiSuggestion key={i} text={c}
              onApply={() => setChips(p => p.filter((_, j) => j !== i))}
              onDismiss={() => setChips(p => p.filter((_, j) => j !== i))} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: EXPERIENCE
───────────────────────────────────────────── */
const ExperiencePanel = ({ data, setData }) => {
  const [aiTarget, setAiTarget] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState({});
  const [isRewriting, setIsRewriting] = useState(false);
  const [rewritingId, setRewritingId] = useState(null);

  const add = () => setData(d => ({ ...d, experience: [...(d.experience || []), { id: Date.now(), role: '', company: '', period: '', bullets: [''] }] }));
  const remove = id => setData(d => ({ ...d, experience: (d.experience || []).filter(e => e.id !== id) }));
  const update = (id, key, val) => setData(d => ({ ...d, experience: (d.experience || []).map(e => e.id === id ? { ...e, [key]: val } : e) }));
  const updateBullets = (id, bullets) => update(id, 'bullets', bullets);

  const handleAiRewrite = async (expId, bulletIndex, currentText, role) => {
    setIsRewriting(true);
    setRewritingId(`${expId}-${bulletIndex}`);
    try {
      const token = localStorage.getItem('sureume_token');
      if (!token) return;
      const res = await fetch('http://localhost:5001/api/ai/rewrite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: currentText, role: role || 'Software Engineer' }),
      });
      const data = await res.json();
      const rewritten = data?.result?.trim() || currentText;
      setData(d => ({
        ...d,
        experience: (d.experience || []).map(e =>
          e.id === expId
            ? { ...e, bullets: (e.bullets || []).map((blt, i) => i === bulletIndex ? rewritten : blt) }
            : e
        ),
      }));
    } catch {
      // ignore errors silently
    } finally {
      setIsRewriting(false);
      setRewritingId(null);
    }
  };

  const runAi = async (exp) => {
    setAiTarget(exp.id);
    setAiLoading(true);
    try {
      const token = localStorage.getItem('sureume_token');
      const bullets = (exp.bullets || []).filter(b => b && b.trim());
      if (!token || bullets.length === 0) {
        setAiResult(r => ({ ...r, [exp.id]: '' }));
        return;
      }
      const results = await Promise.all(bullets.map(async (b) => {
        try {
          const r = await fetch('http://localhost:5001/api/ai/rewrite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: b, role: exp.role || 'Developer' }),
          });
          const j = await r.json();
          return (j?.result || b).trim();
        } catch { return b; }
      }));
      const text = results.join('\n');
      setAiResult(r => ({ ...r, [exp.id]: text }));
    } catch {
      setAiResult(r => ({ ...r, [exp.id]: null }));
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {(data.experience || []).map((exp, idx) => (
          <Card key={exp.id} title={exp.role || `Position ${idx + 1}`} subtitle={exp.company} onRemove={() => remove(exp.id)}>
            <div className="space-y-2.5">
              <Field label="Job Title" value={exp.role} onChange={v => update(exp.id, 'role', v)} />
              <Field label="Company" icon={Briefcase} value={exp.company} onChange={v => update(exp.id, 'company', v)} />
              <Field label="Period  e.g. Jan 2022 – Present" value={exp.period} onChange={v => update(exp.id, 'period', v)} />
              <HR />
              <div className="flex items-center justify-between">
                <SL>Bullet Points</SL>
                <button onClick={() => runAi(exp)}
                  disabled={aiLoading && aiTarget === exp.id}
                  className="flex items-center gap-1 text-[11px] font-bold text-violet-500 hover:text-violet-700 disabled:opacity-60">
                  {aiLoading && aiTarget === exp.id
                    ? <><Loader2 size={10} className="animate-spin" /> Enhancing…</>
                    : <><Sparkles size={10} /> AI Rewrite</>}
                </button>
              </div>
              <AnimatePresence>
                {aiTarget === exp.id && aiResult[exp.id] && (
                  <AiSuggestion text={aiResult[exp.id]}
                    onApply={() => {
                      const bullets = aiResult[exp.id].split('\n').filter(l => l.trim()).map(l => l.replace(/^[-•*]\s*/, ''));
                      updateBullets(exp.id, bullets);
                      setAiResult(r => ({ ...r, [exp.id]: null }));
                    }}
                    onDismiss={() => setAiResult(r => ({ ...r, [exp.id]: null }))} />
                )}
              </AnimatePresence>
              <BulletEditor
                bullets={exp.bullets}
                onChange={b => updateBullets(exp.id, b)}
                onRewriteBullet={handleAiRewrite}
                expId={exp.id}
                role={exp.role}
                rewritingId={rewritingId}
              />
            </div>
          </Card>
        ))}
      </AnimatePresence>
      <AddBtn label="Add Experience" onClick={add} />
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: EDUCATION
───────────────────────────────────────────── */
const EducationPanel = ({ data, setData }) => {
  const add = () => setData(d => ({ ...d, education: [...(d.education || []), { id: Date.now(), degree: '', school: '', year: '', gpa: '' }] }));
  const remove = id => setData(d => ({ ...d, education: (d.education || []).filter(e => e.id !== id) }));
  const update = (id, key, val) => setData(d => ({ ...d, education: (d.education || []).map(e => e.id === id ? { ...e, [key]: val } : e) }));

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {(data.education || []).map((edu, idx) => (
          <Card key={edu.id} title={edu.degree || `Degree ${idx + 1}`} subtitle={edu.school} onRemove={() => remove(edu.id)}>
            <div className="space-y-2.5">
              <Field label="Degree / Qualification" icon={GraduationCap} value={edu.degree} onChange={v => update(edu.id, 'degree', v)} />
              <Field label="School / University" value={edu.school} onChange={v => update(edu.id, 'school', v)} />
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="Year  e.g. 2022–2026" value={edu.year} onChange={v => update(edu.id, 'year', v)} />
                <Field label="GPA / Grade" value={edu.gpa} onChange={v => update(edu.id, 'gpa', v)} />
              </div>
            </div>
          </Card>
        ))}
      </AnimatePresence>
      <AddBtn label="Add Education" onClick={add} />
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: PROJECTS  (with AI Enhance)
───────────────────────────────────────────── */
const ProjectsPanel = ({ data, setData }) => {
  const [aiState, setAiState] = useState({});   // { [id]: { loading, result } }

  const add = () => setData(d => ({ ...d, projects: [...(d.projects || []), { id: Date.now(), name: '', tech: '', link: '', period: '', bullets: [''] }] }));
  const remove = id => setData(d => ({ ...d, projects: (d.projects || []).filter(p => p.id !== id) }));
  const update = (id, key, val) => setData(d => ({ ...d, projects: (d.projects || []).map(p => p.id === id ? { ...p, [key]: val } : p) }));
  const updateBullets = (id, bullets) => update(id, 'bullets', bullets);

  const runAi = async (proj) => {
    setAiState(s => ({ ...s, [proj.id]: { loading: true, result: null } }));
    try {
      const token = localStorage.getItem('sureume_token');
      const bullets = (proj.bullets || []).filter(b => b && b.trim());
      if (!token || bullets.length === 0) {
        setAiState(s => ({ ...s, [proj.id]: { loading: false, result: '' } }));
        return;
      }
      const results = await Promise.all(bullets.map(async (b) => {
        try {
          const r = await fetch('http://localhost:5001/api/ai/rewrite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: b, role: proj.name || 'Engineer' }),
          });
          const j = await r.json();
          return (j?.result || b).trim();
        } catch { return b; }
      }));
      const text = results.join('\n');
      setAiState(s => ({ ...s, [proj.id]: { loading: false, result: text } }));
    } catch {
      setAiState(s => ({ ...s, [proj.id]: { loading: false, result: 'AI unavailable. Try again.' } }));
    }
  };

  const clearAi = (id) => setAiState(s => ({ ...s, [id]: { loading: false, result: null } }));

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {(data.projects || []).map((p, idx) => {
          const ai = aiState[p.id] || {};
          return (
            <Card key={p.id} title={p.name || `Project ${idx + 1}`} subtitle={p.tech} onRemove={() => remove(p.id)}>
              <div className="space-y-2.5">
                <Field label="Project Name" icon={Code2} value={p.name} onChange={v => update(p.id, 'name', v)} />
                <Field label="Tech Stack  e.g. React, Node.js, Postgres" value={p.tech} onChange={v => update(p.id, 'tech', v)} />
                <Field label="Live / GitHub Link" icon={Globe} value={p.link} onChange={v => update(p.id, 'link', v)} placeholder="https://github.com/…" />
                <Field label="Period  e.g. Jan 2024 – Present" value={p.period} onChange={v => update(p.id, 'period', v)} />
                <HR />

                {/* AI Enhance button */}
                <div className="flex items-center justify-between">
                  <SL>Description Bullets</SL>
                  <button onClick={() => runAi(p)} disabled={ai.loading}
                    className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-violet-700 disabled:opacity-60 transition-colors">
                    {ai.loading
                      ? <><Loader2 size={10} className="animate-spin" /> Enhancing…</>
                      : <><Wand2 size={10} /> AI Enhance</>}
                  </button>
                </div>

                <AnimatePresence>
                  {(ai.loading || ai.result) && (
                    <AiSuggestion
                      loading={ai.loading}
                      text={ai.result}
                      onApply={() => {
                        if (ai.result) {
                          const bullets = ai.result.split('\n').filter(l => l.trim()).map(l => l.replace(/^[-•*]\s*/, ''));
                          updateBullets(p.id, bullets);
                        }
                        clearAi(p.id);
                      }}
                      onDismiss={() => clearAi(p.id)}
                    />
                  )}
                </AnimatePresence>

                <BulletEditor bullets={p.bullets} onChange={b => updateBullets(p.id, b)} />
              </div>
            </Card>
          );
        })}
      </AnimatePresence>
      <AddBtn label="Add Project" onClick={add} />
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: QUALIFICATIONS  (with AI Enhance)
   e.g. JEE Advanced, 500 LeetCode, certifications
───────────────────────────────────────────── */
const QualificationsPanel = ({ data, setData }) => {
  const [aiState, setAiState] = useState({});

  const add = () => setData(d => ({ ...d, qualifications: [...(d.qualifications || []), { id: Date.now(), title: '', issuer: '', year: '', description: '' }] }));
  const remove = id => setData(d => ({ ...d, qualifications: (d.qualifications || []).filter(q => q.id !== id) }));
  const update = (id, key, val) => setData(d => ({ ...d, qualifications: (d.qualifications || []).map(q => q.id === id ? { ...q, [key]: val } : q) }));

  const runAi = async (qual) => {
    setAiState(s => ({ ...s, [qual.id]: { loading: true, result: null } }));
    try {
      const token = localStorage.getItem('sureume_token');
      if (!token) {
        setAiState(s => ({ ...s, [qual.id]: { loading: false, result: '' } }));
        return;
      }
      const r = await fetch('http://localhost:5001/api/ai/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ text: qual.description || qual.title || '', role: qual.title || 'Candidate' }),
      });
      const j = await r.json();
      const text = (j?.result || '').trim();
      setAiState(s => ({ ...s, [qual.id]: { loading: false, result: text } }));
    } catch {
      setAiState(s => ({ ...s, [qual.id]: { loading: false, result: 'AI unavailable. Try again.' } }));
    }
  };

  const clearAi = (id) => setAiState(s => ({ ...s, [id]: { loading: false, result: null } }));

  return (
    <div className="space-y-3">

      {/* helpful hint */}
      <div className="rounded-xl border border-violet-100 bg-violet-50 px-4 py-3">
        <p className="text-xs font-semibold text-violet-700">💡 What goes here?</p>
        <p className="mt-1 text-[11px] text-violet-500 leading-relaxed">
          Competitive exam ranks (JEE, GATE), coding achievements (500 LeetCode, Codeforces rating), certifications, hackathon wins, scholarships — anything that proves exceptional ability.
        </p>
      </div>

      <AnimatePresence>
        {(data.qualifications || []).map((q, idx) => {
          const ai = aiState[q.id] || {};
          return (
            <Card key={q.id} title={q.title || `Qualification ${idx + 1}`} subtitle={q.issuer} onRemove={() => remove(q.id)}>
              <div className="space-y-2.5">
                <Field label="Title  e.g. Qualified JEE Advanced, 500 LeetCode Problems" icon={Award}
                  value={q.title} onChange={v => update(q.id, 'title', v)} />
                <Field label="Issuer / Platform  e.g. IIT, LeetCode, Coursera"
                  value={q.issuer} onChange={v => update(q.id, 'issuer', v)} />
                <Field label="Year  e.g. 2023"
                  value={q.year} onChange={v => update(q.id, 'year', v)} />
                <HR />

                {/* AI Enhance for description */}
                <div className="flex items-center justify-between">
                  <SL>Description (optional)</SL>
                  <button onClick={() => runAi(q)} disabled={ai.loading || !q.title}
                    className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-violet-700 disabled:opacity-60 transition-colors">
                    {ai.loading
                      ? <><Loader2 size={10} className="animate-spin" /> Enhancing…</>
                      : <><Wand2 size={10} /> AI Enhance</>}
                  </button>
                </div>

                <AnimatePresence>
                  {(ai.loading || ai.result) && (
                    <AiSuggestion
                      loading={ai.loading}
                      text={ai.result}
                      onApply={() => {
                        if (ai.result) update(q.id, 'description', ai.result);
                        clearAi(q.id);
                      }}
                      onDismiss={() => clearAi(q.id)}
                    />
                  )}
                </AnimatePresence>

                <Textarea label="Brief description of the achievement or what it demonstrates…"
                  rows={2} value={q.description} onChange={v => update(q.id, 'description', v)} />
              </div>
            </Card>
          );
        })}
      </AnimatePresence>
      <AddBtn label="Add Qualification" onClick={add} />
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: SKILLS
───────────────────────────────────────────── */
const SkillsPanel = ({ data, setData }) => {
  const [input, setInput] = useState('');

  const addSkill = name => {
    const n = name.trim();
    if (!n) return;
    if ((data.skills || []).find(s => s.name.toLowerCase() === n.toLowerCase())) return;
    setData(d => ({ ...d, skills: [...(d.skills || []), { id: Date.now(), name: n, level: 4 }] }));
    setInput('');
  };
  const remove = id => setData(d => ({ ...d, skills: (d.skills || []).filter(s => s.id !== id) }));
  const setLevel = (id, level) => setData(d => ({ ...d, skills: (d.skills || []).map(s => s.id === id ? { ...s, level } : s) }));

  const existing = new Set((data.skills || []).map(s => s.name));
  const suggestions = SKILL_SUGGESTIONS.filter(s => !existing.has(s));

  return (
    <div className="space-y-5">
      <div>
        <SL>Add Skill</SL>
        <div className="flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(input); } }}
            placeholder="Type skill and press Enter…"
            className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-100 placeholder:text-slate-300" />
          <button onClick={() => addSkill(input)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white hover:bg-violet-700 shadow-sm">
            <Plus size={16} />
          </button>
        </div>
        {suggestions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {suggestions.map(s => (
              <button key={s} onClick={() => addSkill(s)}
                className="rounded-lg border border-violet-100 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-600 hover:bg-violet-100 transition-colors">
                + {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <HR />
      <div>
        <SL>Skills ({(data.skills || []).length})</SL>
        <div className="space-y-2">
          <AnimatePresence>
            {(data.skills || []).map(sk => (
              <motion.div key={sk.id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2, ease }}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5">
                <span className="flex-1 text-sm font-medium text-slate-700">{sk.name}</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map(l => (
                    <button key={l} onClick={() => setLevel(sk.id, l)}
                      title={['', 'Beginner', 'Basic', 'Good', 'Advanced', 'Expert'][l]}
                      className={`h-2.5 w-2.5 rounded-full transition-all
                        ${l <= sk.level ? 'bg-violet-500' : 'bg-slate-200 hover:bg-violet-200'}`} />
                  ))}
                </div>
                <span className="w-16 text-right text-[10px] text-slate-400">
                  {['', 'Beginner', 'Basic', 'Good', 'Advanced', 'Expert'][sk.level]}
                </span>
                <button onClick={() => remove(sk.id)} className="text-slate-200 hover:text-red-400 transition-colors">
                  <X size={13} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {!(data.skills || []).length && (
            <p className="py-8 text-center text-xs text-slate-400">No skills yet — type above or pick a suggestion.</p>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TAB: DESIGN
───────────────────────────────────────────── */
const DesignPanel = ({ resumeData, setField }) => (
  <div className="space-y-6">
    <div>
      <SL>Template</SL>
      <div className="grid grid-cols-2 gap-3">
        {TEMPLATES.map(t => (
          <button key={t.id} onClick={() => setField('template', t.id)}
            className={`relative flex flex-col items-start rounded-xl border-2 p-3.5 text-left transition-all
              ${resumeData.template === t.id ? 'border-violet-500 bg-violet-50 shadow-md shadow-violet-100' : 'border-slate-100 bg-white hover:border-violet-200'}`}>
            {/* mini preview bars */}
            <div className="mb-2.5 w-full space-y-1.5">
              <div className="h-2 w-2/3 rounded-full" style={{ background: resumeData.themeColor }} />
              <div className="h-1.5 w-full rounded-full bg-slate-100" />
              <div className="h-1.5 w-5/6 rounded-full bg-slate-100" />
              <div className="h-1.5 w-3/4 rounded-full bg-slate-100" />
            </div>
            <span className="text-xs font-bold text-slate-800">{t.label}</span>
            <span className="text-[10px] text-slate-400">{t.desc}</span>
            {resumeData.template === t.id && (
              <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600">
                <Check size={10} className="text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
    <HR />

    <div>
      <SL>Accent Colour</SL>
      <div className="grid grid-cols-4 gap-2.5">
        {THEME_COLORS.map(({ hex, name }) => (
          <button key={hex} onClick={() => setField('themeColor', hex)}
            className={`relative flex flex-col items-center gap-1.5 rounded-xl border-2 p-2.5 transition-all
              ${resumeData.themeColor === hex ? 'border-violet-500 shadow-md' : 'border-transparent hover:border-slate-200'}`}>
            <div className="h-7 w-7 rounded-full shadow-sm" style={{ background: hex }} />
            <span className="text-[9px] font-semibold text-slate-500">{name}</span>
            {resumeData.themeColor === hex && (
              <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 shadow">
                <Check size={8} className="text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
        <input type="color" value={resumeData.themeColor}
          onChange={e => setField('themeColor', e.target.value)}
          className="h-8 w-8 cursor-pointer rounded-lg border-none bg-transparent" />
        <span className="text-xs font-semibold text-slate-500">Custom colour</span>
        <span className="ml-auto font-mono text-xs text-slate-400">{resumeData.themeColor}</span>
      </div>
    </div>
    <HR />

    <div>
      <SL>Display Options</SL>
      <div className="space-y-2.5">
        <Toggle label="Show Profile Photo" icon={Camera}
          value={resumeData.showPhoto ?? true} onChange={v => setField('showPhoto', v)} />
        <Toggle label="Show LinkedIn" icon={Linkedin}
          value={resumeData.showLinkedin ?? true} onChange={v => setField('showLinkedin', v)} />
        <Toggle label="Show Portfolio" icon={Globe}
          value={resumeData.showPortfolio ?? true} onChange={v => setField('showPortfolio', v)} />
      </div>
    </div>
  </div>
);

const calculateLiveScore = (d) => {
  let s = 0;
  const p = d.personalInfo || {};
  const hasName = !!(p.firstName && p.lastName);
  const hasEmailPhone = !!(p.email && p.phone);
  if (hasName && hasEmailPhone) s += 10;
  const hasProfessionSummary = !!(p.profession && p.summary);
  if (hasProfessionSummary) s += 10;
  const exps = d.experience || [];
  if (exps.length >= 1) s += 20;
  let bulletsScore = 0;
  for (const e of exps) {
    for (const b of (e.bullets || [])) {
      if ((b || '').trim().length > 30) {
        bulletsScore += 5;
        if (bulletsScore >= 30) break;
      }
    }
    if (bulletsScore >= 30) break;
  }
  s += Math.min(bulletsScore, 30);
  const edus = d.education || [];
  if (edus.length >= 1) s += 10;
  const skills = d.skills || [];
  if (skills.length >= 4) s += 20;
  return Math.min(s, 100);
};

/* ─────────────────────────────────────────────
   SHARE BUTTON  — copies share URL to clipboard
───────────────────────────────────────────── */
const ShareBtn = ({ resumeId, onSaveFirst }) => {
  const [state, setState] = useState('idle'); // idle | saving | copied

  const handleShare = async () => {
    setState('saving');
    await onSaveFirst();                          // ensure latest data is saved
    const url = `${window.location.origin}/preview/${resumeId}`;
    try { await navigator.clipboard.writeText(url); }
    catch {
      const el = document.createElement('input');
      el.value = url; document.body.appendChild(el); el.select();
      document.execCommand('copy'); document.body.removeChild(el);
    }
    setState('copied');
    setTimeout(() => setState('idle'), 2500);
  };

  return (
    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleShare}
      className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all
        ${state === 'copied' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}>
      {state === 'saving'
        ? <><Loader2 size={12} className="animate-spin" /> Saving…</>
        : state === 'copied'
          ? <><Check size={12} /> Link Copied!</>
          : <><ExternalLink size={12} /> Share</>}
    </motion.button>
  );
};

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const ResumeBuilder = () => {
  const { resumeId: paramId } = useParams();
  const navigate = useNavigate();
  const [resumeTitle, setResumeTitle] = useState('Untitled Resume');
  const contentRef = useRef(null);
  const handlePrint = useReactToPrint({
    content: () => contentRef.current,
    documentTitle: resumeTitle || 'Resume',
  });

  /* ── Stable unique ID ──
     If route has :resumeId param, use it.
     Otherwise generate one and redirect so the URL always contains the ID.
     Format: /app/builder/:resumeId
  */
  const [currentId] = useState(() => {
    if (paramId && paramId !== 'new') return paramId;
    return genId();
  });

  // Redirect /app/builder/new → /app/builder/<id> once on mount
  useEffect(() => {
    if (!paramId || paramId === 'new') {
      navigate(`/app/builder/${currentId}`, { replace: true });
    }
  }, []); // eslint-disable-line

  /* ── Default blank resume ── */
  const blankResume = useMemo(() => ({
    template: 'modern', themeColor: '#7c3aed',
    showPhoto: true, showLinkedin: true, showPortfolio: true,
    personalInfo: {
      firstName: '', lastName: '',
      profession: '', summary: '',
      email: '', phone: '', location: '',
      linkedin: '', portfolio: '', image: '',
    },
    experience: [], education: [], projects: [],
    qualifications: [], skills: [],
  }), []);

  /* ── Load from localStorage (or default sample) on first mount ── */
  const [resumeData, setResumeData] = useState(() => {
    const saved = loadResume(currentId);
    if (saved) {
      // strip internal meta key before using as state
      const { _savedAt, ...rest } = saved;
      return rest;
    }
    // For a *new* resume, start with sample data so preview isn't empty
    return {
      template: 'modern', themeColor: '#7c3aed',
      showPhoto: true, showLinkedin: true, showPortfolio: true,
      personalInfo: {
        firstName: 'Your', lastName: 'Name',
        profession: 'Your Job Title',
        summary: 'Write a short professional summary about yourself here.',
        email: 'you@email.com', phone: '+91 98765 43210',
        location: 'City, Country',
        linkedin: 'linkedin.com/in/yourprofile', portfolio: 'yoursite.com', image: '',
      },
      experience: [{
        id: 1, role: 'Job Title', company: 'Company Name',
        period: 'Jan 2023 – Present',
        bullets: ['Describe your key achievement with measurable impact here.'],
      }],
      education: [{ id: 1, degree: 'B.Tech Computer Science', school: 'University Name', year: '2020–2024', gpa: '' }],
      projects: [{
        id: 1, name: 'Project Name', tech: 'React, Node.js',
        link: 'github.com/you/project', period: '2024',
        bullets: ['Describe what you built and why it matters.'],
      }],
      qualifications: [
        { id: 1, title: 'Add a qualification here', issuer: 'Issuer', year: '2023', description: 'e.g. Qualified JEE Advanced, 500 LeetCode problems solved, AWS certified…' },
      ],
      skills: [
        { id: 1, name: 'React', level: 4 },
        { id: 2, name: 'Python', level: 3 },
      ],
    };
  });

  useEffect(() => {
    const token = localStorage.getItem('sureume_token');
    if (!token) {
      navigate('/login');
      return;
    }
    (async () => {
      try {
        const res = await fetch(`http://localhost:5001/api/resumes/${currentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          navigate('/login');
          return;
        }
        if (!res.ok) return;
        const doc = await res.json();
        if (doc) {
          if (doc.title) setResumeTitle(doc.title);
        }
        if (doc && doc.resumeData) {
          const incoming = doc.resumeData || {};
          const merged = {
            ...blankResume,
            ...incoming,
            personalInfo: { ...blankResume.personalInfo, ...(incoming.personalInfo || {}) },
            experience: incoming.experience || blankResume.experience,
            education: incoming.education || blankResume.education,
            projects: incoming.projects || blankResume.projects,
            qualifications: incoming.qualifications || blankResume.qualifications,
            skills: incoming.skills || blankResume.skills,
          };
          setResumeData(merged);
        }
      } catch {
        // ignore fetch errors; keep local data
      }
    })();
  }, [currentId, navigate, blankResume]);

  const [activeTab, setActiveTab] = useState('personal');
  const [saved, setSaved] = useState(false);
  const [scale, setScale] = useState(0.76);
  const [globalSuggestions, setGlobalSuggestions] = useState([]);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [printRequested, setPrintRequested] = useState(false);

  /* Auto-save to localStorage whenever resumeData changes (debounced 800ms) */
  useEffect(() => {
    const t = setTimeout(() => saveResume(currentId, resumeData), 800);
    return () => clearTimeout(t);
  }, [resumeData, currentId]);

  const setField = useCallback((path, value) => {
    if (path.startsWith('personalInfo.')) {
      const key = path.slice('personalInfo.'.length);
      setResumeData(d => ({ ...d, personalInfo: { ...d.personalInfo, [key]: value } }));
    } else {
      setResumeData(d => ({ ...d, [path]: value }));
    }
  }, []);

  const score = calculateLiveScore(resumeData);

  const runFullAnalysis = async () => {
    try {
      setIsAnalysing(true);
      const token = localStorage.getItem('sureume_token');
      if (!token) {
        navigate('/login');
        return;
      }
      const res = await fetch('http://localhost:5001/api/ai/analyse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resumeData }),
      });
      if (!res.ok) {
        setIsAnalysing(false);
        return;
      }
      const data = await res.json();
      const suggestions = Array.isArray(data?.suggestions) ? data.suggestions : [];
      setGlobalSuggestions(suggestions);
    } catch {
    } finally {
      setIsAnalysing(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shouldPrint = params.get('print') === 'true';
    if (shouldPrint && !printRequested && resumeData && contentRef.current) {
      setPrintRequested(true);
      setTimeout(() => {
        try { handlePrint(); } catch { }
      }, 100);
    }
  }, [resumeData, printRequested, contentRef]);

  /* Manual save — also persists immediately */
  const handleSave = async () => {
    try {
      const token = localStorage.getItem('sureume_token');
      if (!token) {
        navigate('/login');
        return;
      }
      await fetch(`http://localhost:5001/api/resumes/${currentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: resumeTitle, resumeData }),
      });
    } catch {
      // ignore network errors; still save locally
    }
    saveResume(currentId, resumeData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Lora:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        body, #root { height: 100%; }
        .f-serif { font-family: 'Lora', Georgia, serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ddd6fe; border-radius: 99px; }
      `}</style>

      <div className="flex h-screen w-full overflow-hidden"
        style={{ fontFamily: "'Sora', system-ui, sans-serif", background: '#f0eeff' }}>

        {/* ══════════ LEFT PANEL ══════════ */}
        <div className="flex h-full w-[44%] shrink-0 flex-col border-r border-slate-100 bg-white shadow-sm">

          {/* Topbar */}
          <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-2.5">
            <Link to="/app"
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all">
              <ArrowLeft size={13} /> Dashboard
            </Link>

            {/* Title input */}
            <div className="flex-1 px-3 text-center">
              <input
                value={resumeTitle}
                onChange={e => setResumeTitle(e.target.value)}
                placeholder="Untitled Resume"
                className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-300"
              />
            </div>

            <div className="flex gap-1.5">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleSave}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all
                  ${saved ? 'bg-emerald-50 text-emerald-600' : 'bg-violet-50 text-violet-700 hover:bg-violet-100'}`}>
                {saved ? <><Check size={12} /> Saved!</> : <><Save size={12} /> Save</>}
              </motion.button>

              <ShareBtn resumeId={currentId} onSaveFirst={() => saveResume(currentId, resumeData)} />

              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handlePrint}
                className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white shadow-sm hover:opacity-90"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                <Download size={12} /> PDF
              </motion.button>
            </div>
          </div>

          {/* Name + score strip */}
          <div className="flex shrink-0 items-center justify-between border-b border-slate-50 bg-gradient-to-r from-violet-50/60 to-white px-5 py-3">
            <div className="min-w-0 flex-1 pr-3">
              <p className="f-serif truncate text-base font-semibold text-slate-900">
                {(resumeData.personalInfo.firstName || 'Your') + ' ' + (resumeData.personalInfo.lastName || 'Name')}
              </p>
              <p className="truncate text-xs text-slate-400">{resumeData.personalInfo.profession || 'No title set'}</p>
            </div>
            <ScoreRing score={score} />
          </div>
          <div className="px-5 py-2">
            <button onClick={runFullAnalysis}
              className="flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-violet-700">
              ✨ Analyse Resume {isAnalysing && <Loader2 size={12} className="ml-1 animate-spin" />}
            </button>
            {globalSuggestions.length > 0 && (
              <div className="mt-2 rounded-xl border border-violet-100 bg-violet-50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-violet-700">AI Suggestions</span>
                  <button onClick={() => setGlobalSuggestions([])}
                    className="rounded-lg px-2 py-0.5 text-[10px] font-bold text-violet-600 hover:bg-violet-100">Dismiss</button>
                </div>
                <ul className="space-y-1.5">
                  {globalSuggestions.map((s, i) => (
                    <li key={i} className="rounded-lg border border-violet-100 bg-white px-2.5 py-1.5 text-xs text-slate-700">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Tab bar */}
          <div className="flex shrink-0 gap-0.5 overflow-x-auto border-b border-slate-100 bg-slate-50/50 px-3 py-2">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-bold transition-all
                  ${activeTab === tab.id ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                <tab.icon size={12} />{tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2, ease }}>
                {activeTab === 'personal' && <PersonalPanel data={resumeData.personalInfo} setField={setField} />}
                {activeTab === 'experience' && <ExperiencePanel data={resumeData} setData={setResumeData} />}
                {activeTab === 'education' && <EducationPanel data={resumeData} setData={setResumeData} />}
                {activeTab === 'projects' && <ProjectsPanel data={resumeData} setData={setResumeData} />}
                {activeTab === 'qualifications' && <QualificationsPanel data={resumeData} setData={setResumeData} />}
                {activeTab === 'skills' && <SkillsPanel data={resumeData} setData={setResumeData} />}
                {activeTab === 'design' && <DesignPanel resumeData={resumeData} setField={setField} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ══════════ RIGHT — LIVE PREVIEW ══════════ */}
        <div className="flex flex-1 flex-col overflow-hidden">

          {/* Preview toolbar */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/60 bg-white/80 px-6 py-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Eye size={13} className="text-slate-400" />
              <span className="text-xs font-semibold text-slate-500">Live Preview</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-600">● Live</span>
            </div>
            <div className="flex overflow-hidden rounded-lg border border-slate-200">
              {[0.58, 0.68, 0.76, 0.86].map(s => (
                <button key={s} onClick={() => setScale(s)}
                  className={`px-2.5 py-1.5 text-[10px] font-bold transition-colors
                    ${scale === s ? 'bg-violet-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}>
                  {Math.round(s * 100)}%
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                {TEMPLATES.find(t => t.id === resumeData.template)?.label}
              </span>
              <div className="h-5 w-5 rounded-full border-2 border-white shadow" style={{ background: resumeData.themeColor }} />
            </div>
          </div>

          {/* Canvas */}
          <div className="flex flex-1 items-start justify-center overflow-auto px-8 py-8"
            style={{
              background: '#f0eeff',
              backgroundImage: 'radial-gradient(circle, #c4b5fd 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}>
            <motion.div
              animate={{ scale }}
              transition={{ duration: 0.3, ease }}
              style={{ transformOrigin: 'top center', width: 794, flexShrink: 0 }}>
              <div className="overflow-hidden rounded-2xl bg-white"
                style={{ aspectRatio: '210/297', boxShadow: '0 32px 80px rgba(100,80,200,.22), 0 2px 8px rgba(0,0,0,.08)' }}>
                <div ref={contentRef}>
                  <ResumePreview data={resumeData} />
                </div>
              </div>
            </motion.div>
          </div>


        </div>
      </div>
    </>
  );
};

export default ResumeBuilder;
