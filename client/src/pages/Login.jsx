import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Github, CheckCircle, Eye, EyeOff, ArrowRight, Star, Wand2, ShieldCheck, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const ease = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
});

const MOTION = motion;
/* ── Google SVG icon ── */
const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

/* ── Animated resume stat card ── */
const FloatingCard = ({ children, className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.7, ease, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── Right panel testimonial ── */
const TESTIMONIALS = [
  { name: 'Sarah K.', role: 'Product Designer', text: 'Landed my dream role at Figma within 2 weeks.' },
  { name: 'Marcus L.', role: 'Software Engineer', text: 'Response rate went from 5% to over 60% overnight.' },
  { name: 'Priya M.', role: 'Data Analyst', text: 'The AI rewrites made me sound 10x more impactful.' },
];

const PERKS = [
  { icon: Wand2, label: 'AI Writing Assist' },
  { icon: ShieldCheck, label: 'ATS Optimized' },
  { icon: Zap, label: 'Instant PDF Export' },
  { icon: Star, label: '4.9★ Rated' },
];

/* ════════════════════════════════════════
   MAIN
════════════════════════════════════════ */
const Login = () => {
  const navigate = useNavigate();
  const { social } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [tIdx, setTIdx] = useState(0);

  /* cycle testimonial every 4s */
  useState(() => {
    const id = setInterval(() => setTIdx(i => (i + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(id);
  });

  const t = TESTIMONIALS[tIdx];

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
          0%,100% { transform:translateY(0px); }
          50%      { transform:translateY(-8px); }
        }
        .float-slow { animation: float-slow 6s ease-in-out infinite; }

        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(124,58,237,.4); }
          70%  { box-shadow: 0 0 0 10px rgba(124,58,237,0); }
          100% { box-shadow: 0 0 0 0 rgba(124,58,237,0); }
        }
        .pulse-ring { animation: pulse-ring 2.5s ease-out infinite; }

        .field-wrap input:focus {
          border-color: #7c3aed;
          box-shadow: 0 0 0 3px rgba(124,58,237,.12);
          outline: none;
        }
        .field-wrap label {
          transition: color .2s;
        }
        .field-wrap:focus-within label {
          color: #7c3aed;
        }
      `}</style>

      <div style={{ fontFamily: "'Sora', system-ui, sans-serif" }}
        className="h-screen w-full overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.1fr]">

        {/* ══════════════════════
            LEFT — FORM
        ══════════════════════ */}
        <div className="relative flex flex-col bg-white">
          {/* subtle grid bg */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: 'linear-gradient(#7c3aed 1px,transparent 1px),linear-gradient(90deg,#7c3aed 1px,transparent 1px)',
              backgroundSize: '40px 40px',
            }} />

          {/* Logo */}
          <motion.div {...fadeUp(0)} className="relative flex items-center gap-2.5 px-8 pt-7">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="text-[15px] font-bold tracking-tight text-slate-900">Sureume</span>
            </Link>
          </motion.div>

          {/* Form area */}
          <div className="relative flex flex-1 items-center justify-center px-8 py-10">
            <div className="w-full max-w-[400px]">

              {/* Heading */}
              <motion.div {...fadeUp(0.08)} className="mb-8">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">Welcome back</p>
                <h1 className="f-display text-3xl font-semibold leading-tight text-slate-900">
                  Sign in to <em className="shimmer not-italic">Sureume</em>
                </h1>
                <p className="mt-2 text-sm text-slate-500">Continue building your career story.</p>
              </motion.div>

              {/* Social buttons */}
              <motion.div {...fadeUp(0.14)} className="grid grid-cols-2 gap-3">
                <button onClick={async () => { const ok = await social('google'); if (ok) navigate('/app'); }} className="group flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-violet-200 hover:shadow-md hover:-translate-y-0.5">
                  <GoogleIcon />
                  Google
                </button>
                <button onClick={async () => { const ok = await social('github'); if (ok) navigate('/app'); }} className="group flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-violet-200 hover:shadow-md hover:-translate-y-0.5">
                  <Github size={15} className="text-slate-800" />
                  GitHub
                </button>
              </motion.div>

              {/* Divider */}
              <motion.div {...fadeUp(0.18)} className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-slate-100" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">or email</span>
                <span className="h-px flex-1 bg-slate-100" />
              </motion.div>

              {/* Email + Password */}
              <motion.div {...fadeUp(0.22)} className="space-y-4">
                {/* Email */}
                <div className="field-wrap grid gap-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-300"
                      placeholder="you@example.com"
                    />
                    {email && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-100">
                        <CheckCircle size={12} className="text-violet-600" />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Password */}
                <div className="field-wrap grid gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Password</label>
                    <a href="#" className="text-xs font-medium text-violet-500 transition-colors hover:text-violet-700">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      value={pw}
                      onChange={e => setPw(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-11 text-sm text-slate-900 transition-all placeholder:text-slate-300"
                      placeholder="Enter your password"
                    />
                    <button type="button" onClick={() => setShowPw(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-violet-500">
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Submit */}
              {error && <p className="mt-3 text-xs font-semibold text-rose-600">{error}</p>}
              <motion.div {...fadeUp(0.28)} className="mt-6">
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={async () => {
                    setError('');
                    setLoading(true);
                    try {
                      const res = await fetch('http://localhost:5001/api/auth/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, password: pw }),
                      });
                      const data = await res.json();
                      if (!res.ok) throw new Error(data.message || 'Login failed');
                      localStorage.setItem('sureume_token', data.token);
                      localStorage.setItem('sureume_user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
                      navigate('/app');
                    } catch (err) {
                      setError(err.message || 'Something went wrong');
                    } finally {
                      setLoading(false);
                    }
                  }}
                  disabled={loading}
                  className={`group relative w-full overflow-hidden rounded-xl py-3.5 text-sm font-bold text-white shadow-lg ${loading ? 'opacity-70' : ''}`}
                  style={{
                    background: 'linear-gradient(135deg,#7c3aed,#6d28d9)',
                    boxShadow: '0 6px 24px rgba(124,58,237,.38)',
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Logging in...' : 'Sign in'}
                    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                  {/* shimmer sweep on hover */}
                  <motion.span
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-white/10"
                    whileHover={{ translateX: '200%' }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.button>
              </motion.div>

              {/* Sign up link */}
              <motion.p {...fadeUp(0.32)} className="mt-6 text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <Link to="/signup" className="font-semibold text-violet-600 transition-colors hover:text-violet-800">Create one free →</Link>
              </motion.p>
            </div>
          </div>
        </div>

        {/* ══════════════════════
            RIGHT — VISUAL PANEL
        ══════════════════════ */}
        <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:items-center lg:justify-center"
          style={{ background: 'linear-gradient(145deg,#1e1040 0%,#2d1b69 40%,#1a0e3d 100%)' }}>

          {/* Animated bg orbs */}
          <motion.div className="pointer-events-none absolute rounded-full blur-[120px]"
            style={{ width: 500, height: 500, background: 'rgba(124,58,237,0.25)', top: -100, right: -100 }}
            animate={{ x: [0, 30, -20, 0], y: [0, -20, 10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="pointer-events-none absolute rounded-full blur-[100px]"
            style={{ width: 360, height: 360, background: 'rgba(167,139,250,0.15)', bottom: -60, left: -60 }}
            animate={{ x: [0, -20, 20, 0], y: [0, 15, -15, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} />

          {/* Dot grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: 'radial-gradient(circle, #a78bfa 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }} />

          {/* Content */}
          <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center gap-8 px-10 text-center">

            {/* Headline */}
            <motion.div {...fadeUp(0.3)} className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                Trusted by 2.4M+ job seekers
              </span>
              <h2 className="f-display text-3xl font-semibold leading-tight text-white">
                Your resume.<br />
                <em className="text-violet-300 not-italic">Reimagined.</em>
              </h2>
              <p className="text-sm leading-relaxed text-violet-200/70">
                AI-powered tools that turn your experience into a story recruiters can't ignore.
              </p>
            </motion.div>

            {/* Floating resume card */}
            <FloatingCard delay={0.45}
              className="float-slow w-full rounded-2xl border border-white/10 bg-white/8 p-5 backdrop-blur-xl"
              style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full" style={{ background: 'linear-gradient(135deg,#ddd6fe,#c4b5fd)' }} />
                  <div>
                    <div className="h-2.5 w-24 rounded-full bg-white/30" />
                    <div className="mt-1 h-2 w-16 rounded-full bg-white/15" />
                  </div>
                </div>
                {/* Score ring */}
                <div className="pulse-ring flex h-12 w-12 flex-col items-center justify-center rounded-full border-2 border-violet-400/60 bg-violet-500/20">
                  <span className="text-lg font-black leading-none text-white">99</span>
                  <span className="text-[8px] font-semibold text-violet-300">Score</span>
                </div>
              </div>

              {/* skeleton lines */}
              <div className="space-y-2">
                {[1, 0.9, 0.75, 1, 0.85].map((w, i) => (
                  <motion.div key={i}
                    initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                    transition={{ delay: 0.6 + i * 0.08, duration: 0.4, ease: 'easeOut' }}
                    style={{
                      originX: 0, width: `${w * 100}%`, height: 6, borderRadius: 99,
                      background: i === 0 ? 'rgba(167,139,250,0.5)' : 'rgba(255,255,255,0.12)'
                    }}
                  />
                ))}
              </div>

              {/* badges */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  <CheckCircle size={11} /> ATS Passed
                </span>
                <span className="flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-300">
                  <Sparkles size={11} /> AI Optimized
                </span>
              </div>
            </FloatingCard>

            {/* Perks row */}
            <motion.div {...fadeUp(0.6)} className="grid grid-cols-2 gap-2.5 w-full">
              {PERKS.map(({ icon, label }) => (
                <div key={label}
                  className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/5 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-500/20">
                    {React.createElement(icon, { size: 12, className: 'text-violet-300' })}
                  </div>
                  <span className="text-xs font-medium text-white/70">{label}</span>
                </div>
              ))}
            </motion.div>

            {/* Rotating testimonial */}
            <motion.div {...fadeUp(0.7)} className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm text-left">
              <AnimatePresence mode="wait">
                <motion.div key={tIdx}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
                  <p className="text-sm leading-relaxed text-white/80">"{t.text}"</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full" style={{ background: 'linear-gradient(135deg,#ddd6fe,#7c3aed)' }} />
                    <p className="text-xs font-semibold text-violet-300">{t.name}</p>
                    <span className="text-white/30">·</span>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* dot indicators */}
              <div className="mt-4 flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => setTIdx(i)}
                    className={`h-1 rounded-full transition-all duration-300 ${i === tIdx ? 'w-5 bg-violet-400' : 'w-1.5 bg-white/20'}`} />
                ))}
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </>
  );
};

export default Login;
