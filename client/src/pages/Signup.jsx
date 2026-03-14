import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Github, Eye, EyeOff, ArrowRight, CheckCircle, Star, Zap, ShieldCheck, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ease = [0.22, 1, 0.36, 1];
const MOTION = motion;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
});

/* ── Google SVG ── */
const GoogleIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

/* ── Password strength ── */
const getStrength = (pw) => {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
};
const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['', '#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];

/* ── Right panel data ── */
const TEMPLATES = [
  { name: 'Executive Pro', color: '#7c3aed', score: 99, tag: 'Most Popular' },
  { name: 'Tech Minimalist', color: '#2563eb', score: 97, tag: 'For Engineers' },
  { name: 'Creative Edge', color: '#db2777', score: 95, tag: 'Design Roles' },
];

const STEPS = [
  { label: 'Create account' },
  { label: 'Pick a template' },
  { label: 'Build your resume' },
];

const PERKS = [
  { icon: Zap, text: 'Resume ready in under 5 minutes' },
  { icon: ShieldCheck, text: 'ATS-optimized from day one' },
  { icon: Users, text: 'Trusted by 2.4M+ professionals' },
  { icon: Star, text: '4.9★ rated by verified users' },
];

/* ════════════════════════════════════════
   MAIN
════════════════════════════════════════ */
const Signup = () => {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [tplIdx, setTplIdx] = useState(0);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = getStrength(pw);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Lora:ital,wght@0,500;0,600;1,500;1,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        body { font-family: 'Sora', system-ui, sans-serif; }
        .f-display { font-family: 'Lora', Georgia, serif; }

        input:-webkit-autofill,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px white inset !important;
          -webkit-text-fill-color: #0f172a !important;
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .shimmer {
          background: linear-gradient(90deg,#4c1d95,#7c3aed,#a78bfa,#4c1d95);
          background-size: 220% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3.5s linear infinite;
        }

        @keyframes float-slow {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-8px); }
        }
        .float-slow { animation: float-slow 6s ease-in-out infinite; }

        .field-wrap input:focus {
          border-color: #7c3aed;
          box-shadow: 0 0 0 3px rgba(124,58,237,.12);
          outline: none;
        }
        .field-wrap:focus-within label {
          color: #7c3aed;
        }
        .field-wrap label {
          transition: color .2s;
        }

        .tpl-card {
          transition: transform .25s cubic-bezier(.22,1,.36,1), box-shadow .25s ease, border-color .25s;
          cursor: pointer;
        }
        .tpl-card:hover { transform: translateY(-2px); }
        .tpl-card.active {
          border-color: rgba(167,139,250,0.5) !important;
          box-shadow: 0 0 0 1px rgba(124,58,237,.3), 0 8px 24px rgba(124,58,237,.2);
        }
      `}</style>

      <div style={{ fontFamily: "'Sora', system-ui, sans-serif" }}
        className="h-screen w-full overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.1fr]">

        {/* ══════════════════════
            LEFT — FORM
        ══════════════════════ */}
        <div className="relative flex flex-col bg-white overflow-y-auto">
          {/* Subtle grid bg */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: 'linear-gradient(#7c3aed 1px,transparent 1px),linear-gradient(90deg,#7c3aed 1px,transparent 1px)',
              backgroundSize: '40px 40px',
            }} />

          {/* Logo */}
          <motion.div {...fadeUp(0)} className="relative flex items-center gap-2.5 px-8 pt-7 shrink-0">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="text-[15px] font-bold tracking-tight text-slate-900">Sureume</span>
            </Link>
          </motion.div>

          {/* Form */}
          <div className="relative flex flex-1 items-center justify-center px-8 py-8">
            <div className="w-full max-w-[400px]">

              {/* Heading */}
              <motion.div {...fadeUp(0.07)} className="mb-7">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">Get started free</p>
                <h1 className="f-display text-3xl font-semibold leading-tight text-slate-900">
                  Create your <em className="shimmer not-italic">account</em>
                </h1>
                <p className="mt-2 text-sm text-slate-500">Join 2M+ professionals building their future.</p>
              </motion.div>

              {/* Social buttons */}
              <motion.div {...fadeUp(0.13)} className="grid grid-cols-2 gap-3">
                <button onClick={() => navigate('/app')} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-violet-200 hover:shadow-md hover:-translate-y-0.5">
                  <GoogleIcon /> Google
                </button>
                <button onClick={() => navigate('/app')} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-violet-200 hover:shadow-md hover:-translate-y-0.5">
                  <Github size={15} className="text-slate-800" /> GitHub
                </button>
              </motion.div>

              {/* Divider */}
              <motion.div {...fadeUp(0.17)} className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-slate-100" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">or email</span>
                <span className="h-px flex-1 bg-slate-100" />
              </motion.div>

              {/* Fields */}
              <motion.div {...fadeUp(0.21)} className="space-y-4">

                {/* Full name */}
                <div className="field-wrap grid gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Full Name</label>
                  <div className="relative">
                    <input type="text" value={name} onChange={e => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-300"
                      placeholder="Your full name" />
                    {name.trim().length > 1 && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-100">
                        <CheckCircle size={12} className="text-violet-600" />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="field-wrap grid gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
                  <div className="relative">
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-300"
                      placeholder="you@example.com" />
                    {email.includes('@') && email.includes('.') && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-100">
                        <CheckCircle size={12} className="text-violet-600" />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Password */}
                <div className="field-wrap grid gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
                  <div className="relative">
                    <input type={showPw ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-11 text-sm text-slate-900 transition-all placeholder:text-slate-300"
                      placeholder="Min. 8 characters" />
                    <button type="button" onClick={() => setShowPw(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-violet-500">
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>

                  {/* Strength bar */}
                  <AnimatePresence>
                    {pw.length > 0 && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="grid gap-1.5">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300"
                              style={{ background: i <= strength ? STRENGTH_COLORS[strength] : '#e2e8f0' }} />
                          ))}
                        </div>
                        <p className="text-[11px] font-semibold" style={{ color: STRENGTH_COLORS[strength] }}>
                          {STRENGTH_LABELS[strength]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Terms */}
              <motion.label {...fadeUp(0.27)} className="mt-4 flex cursor-pointer items-start gap-3">
                <div
                  onClick={() => setAgreed(p => !p)}
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded transition-all duration-200
                    ${agreed ? 'bg-violet-600 border-violet-600' : 'border border-slate-300 bg-white'}`}
                >
                  {agreed && <CheckCircle size={10} className="text-white" strokeWidth={3} />}
                </div>
                <span className="text-xs leading-relaxed text-slate-500">
                  I agree to Sureume's{' '}
                  <a href="#" className="font-semibold text-violet-600 hover:text-violet-800">Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="font-semibold text-violet-600 hover:text-violet-800">Privacy Policy</a>
                </span>
              </motion.label>

              {/* Error */}
              {error && <p className="mt-3 text-xs font-semibold text-rose-600">{error}</p>}
              {/* Submit */}
              <motion.div {...fadeUp(0.31)} className="mt-5">
                <motion.button
                  onClick={async (e) => {
                    e.preventDefault?.();
                    setError('');
                    setLoading(true);
                    try {
                      const res = await fetch('http://localhost:5001/api/auth/register', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, password: pw }),
                      });
                      const data = await res.json();
                      if (!res.ok) throw new Error(data.message || 'Registration failed');
                      localStorage.setItem('sureume_token', data.token);
                      localStorage.setItem('sureume_user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
                      navigate('/app');
                    } catch (err) {
                      setError(err.message || 'Something went wrong');
                    } finally {
                      setLoading(false);
                    }
                  }}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  className={`group relative w-full overflow-hidden rounded-xl py-3.5 text-sm font-bold text-white shadow-lg ${loading ? 'opacity-70' : ''}`}
                  style={{
                    background: 'linear-gradient(135deg,#7c3aed,#6d28d9)',
                    boxShadow: '0 6px 24px rgba(124,58,237,.38)',
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Creating...' : 'Create Free Account'}
                    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                  <motion.span
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-white/10"
                    whileHover={{ translateX: '200%' }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.button>
              </motion.div>

              {/* Sign in link */}
              <motion.p {...fadeUp(0.35)} className="mt-5 text-center text-sm text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-violet-600 transition-colors hover:text-violet-800">Sign in →</Link>
              </motion.p>
            </div>
          </div>
        </div>

        {/* ══════════════════════
            RIGHT — VISUAL PANEL
        ══════════════════════ */}
        <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:items-center lg:justify-center"
          style={{ background: 'linear-gradient(145deg,#1e1040 0%,#2d1b69 40%,#1a0e3d 100%)' }}>

          {/* Ambient orbs */}
          <motion.div className="pointer-events-none absolute rounded-full blur-[120px]"
            style={{ width: 500, height: 500, background: 'rgba(124,58,237,0.25)', top: -100, right: -80 }}
            animate={{ x: [0, 25, -20, 0], y: [0, -20, 10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="pointer-events-none absolute rounded-full blur-[100px]"
            style={{ width: 380, height: 380, background: 'rgba(167,139,250,0.15)', bottom: -80, left: -60 }}
            animate={{ x: [0, -20, 20, 0], y: [0, 15, -15, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} />

          {/* Dot grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: 'radial-gradient(circle, #a78bfa 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

          <div className="relative z-10 flex w-full max-w-[440px] flex-col gap-7 px-10">

            {/* Heading */}
            <motion.div {...fadeUp(0.25)} className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                Start for free today
              </span>
              <h2 className="f-display text-3xl font-semibold leading-tight text-white">
                Pick a template.<br />
                <em className="text-violet-300 not-italic">Get hired faster.</em>
              </h2>
            </motion.div>

            {/* Step progress */}
            <motion.div {...fadeUp(0.35)} className="flex items-center gap-0">
              {STEPS.map((step, i) => (
                <div key={i} className="flex items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all
                      ${i === 0
                        ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/40'
                        : 'border border-white/15 bg-white/8 text-white/30'}`}>
                      {i === 0 ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    <span className={`text-[10px] font-semibold whitespace-nowrap ${i === 0 ? 'text-violet-300' : 'text-white/25'}`}>
                      {step.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="mx-2 mb-5 h-px w-10 rounded-full bg-white/10" />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Template cards */}
            <motion.div {...fadeUp(0.42)} className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300/70">Choose your template</p>
              {TEMPLATES.map((tpl, i) => (
                <div key={i}
                  onClick={() => setTplIdx(i)}
                  className={`tpl-card flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm ${tplIdx === i ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    {/* template colour dot */}
                    <div className="h-9 w-9 rounded-xl shadow-lg" style={{ background: `linear-gradient(135deg,${tpl.color},${tpl.color}99)` }} />
                    <div>
                      <p className="text-sm font-semibold text-white">{tpl.name}</p>
                      <p className="text-[11px] text-white/40">{tpl.tag}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-black text-white
                      ${tplIdx === i ? 'border-violet-400/60 bg-violet-500/20' : 'border-white/10 bg-white/5'}`}>
                      {tpl.score}
                    </div>
                    <AnimatePresence>
                      {tplIdx === i && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500">
                          <CheckCircle size={11} className="text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Perks */}
            <motion.div {...fadeUp(0.52)} className="grid grid-cols-2 gap-2.5">
              {PERKS.map(({ icon, text }) => (
                <div key={text}
                  className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/5 px-3.5 py-3 backdrop-blur-sm">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-violet-500/20">
                    {React.createElement(icon, { size: 11, className: 'text-violet-300' })}
                  </div>
                  <span className="text-[11px] leading-snug font-medium text-white/60">{text}</span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>

      </div>
    </>
  );
};

export default Signup;
