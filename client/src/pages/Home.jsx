import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles, Wand2, ShieldCheck, MessageSquare,
  Twitter, Linkedin, Github, Activity,
  ArrowRight, ChevronRight, Zap, Star, Check, FileText,
} from 'lucide-react';

const MOTION = motion;

/* ═══════════════════════════════════════
   DATA
═══════════════════════════════════════ */
const NAV_LINKS = ['Home', 'Features', 'Testimonials', 'Contact'];

const STATS = [
  { value: '2.4M+', label: 'Resumes Built' },
  { value: '94%', label: 'Interview Rate' },
  { value: '48hrs', label: 'First Response' },
  { value: '4.9★', label: 'User Rating' },
];

const FEATURES = [
  { icon: Wand2, title: 'AI Writing Assist', desc: 'Rewrites every bullet with clarity, tone, and measurable impact in seconds.', tag: 'GPT-4o' },
  { icon: ShieldCheck, title: 'ATS Optimized', desc: 'Every template is precision-tuned for modern applicant tracking systems.', tag: '100% Pass' },
  { icon: Sparkles, title: 'Polished Templates', desc: 'Curated layouts crafted by senior designers at top-tier companies.', tag: '40+ Designs' },
  { icon: MessageSquare, title: 'Collaboration', desc: 'Share live drafts with mentors or teammates — no account needed.', tag: 'Real-time' },
  { icon: Zap, title: 'Instant Export', desc: 'One-click PDF that renders pixel-perfectly across every device and reader.', tag: 'PDF & DOCX' },
  { icon: Star, title: 'Resume Score', desc: 'Live quality score as you type with actionable tips to push it higher.', tag: 'Live Feedback' },
];

const TESTIMONIALS = [
  { quote: 'The templates feel premium and my response rate doubled.', name: 'Sarah K.', role: 'Product Designer' },
  { quote: 'I landed interviews within a week of rebuilding my resume.', name: 'Marcus L.', role: 'Software Engineer' },
  { quote: 'The AI suggestions sound exactly like a professional coach.', name: 'Priya M.', role: 'Data Analyst' },
  { quote: 'Clean layouts that make recruiters actually read everything.', name: 'James T.', role: 'UX Researcher' },
  { quote: 'The score preview kept me focused on impact and clarity.', name: 'Anika R.', role: 'Marketing Lead' },
  { quote: 'Fast, polished, and completely on-brand for SaaS roles.', name: 'Devon C.', role: 'Growth Manager' },
];

/* ═══════════════════════════════════════
   MOTION VARIANTS
═══════════════════════════════════════ */
const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease, delay: i * 0.07 },
  }),
};

const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

/* ═══════════════════════════════════════
   SMALL COMPONENTS
═══════════════════════════════════════ */
const Orb = ({ style, className = '' }) => (
  <div aria-hidden className={`pointer-events-none absolute rounded-full blur-3xl ${className}`} style={style} />
);

const Pill = ({ children, light }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]
    ${light ? 'border border-white/25 bg-white/15 text-white' : 'border border-violet-100 bg-violet-50 text-violet-600'}`}>
    {children}
  </span>
);

const NavLink = ({ href, children }) => (
  <a href={href} className="group relative text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
    {children}
    <span className="absolute -bottom-0.5 left-0 h-px w-0 rounded-full bg-violet-500 transition-all duration-300 group-hover:w-full" />
  </a>
);

/* ═══════════════════════════════════════
   RESUME MOCK
═══════════════════════════════════════ */
const ResumeMock = () => {
  const rows = [
    { w: '55%', h: 14, color: '#1e1b4b' },
    { w: '35%', h: 9, color: '#94a3b8' },
    null,
    { w: '28%', h: 8, color: '#7c3aed' },
    { w: '100%', h: 7, color: '#e2e8f0' },
    { w: '92%', h: 7, color: '#e2e8f0' },
    { w: '78%', h: 7, color: '#e2e8f0' },
    null,
    { w: '28%', h: 8, color: '#7c3aed' },
    { w: '100%', h: 7, color: '#e2e8f0' },
    { w: '85%', h: 7, color: '#e2e8f0' },
    { w: '60%', h: 7, color: '#e2e8f0' },
  ];
  return (
    <div className="relative mx-auto w-72">
      <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl" style={{ boxShadow: '0 24px 64px rgba(100,80,200,.14)' }}>
        <div className="mb-6 flex gap-1.5">
          {['#fc5f57', '#febc2e', '#28c840'].map(c => <div key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
        </div>
        <div className="space-y-2.5">
          {rows.map((row, i) =>
            row === null ? <div key={i} className="h-3" /> : (
              <motion.div key={i}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
                style={{ originX: 0, width: row.w, height: row.h, borderRadius: 99, background: row.color }}
              />
            )
          )}
        </div>
      </div>
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 14 }}
        className="absolute -right-5 -top-5 flex h-16 w-16 flex-col items-center justify-center rounded-2xl shadow-xl"
        style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}
      >
        <span className="text-xl font-black leading-none text-white">96</span>
        <span className="text-[9px] font-semibold uppercase tracking-wider text-violet-200">Score</span>
      </motion.div>
      <motion.div
        initial={{ x: -16, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.5, ease }}
        className="absolute -bottom-5 -left-5 flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-2.5 shadow-lg"
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-100">
          <Wand2 size={12} className="text-violet-600" />
        </div>
        <span className="text-xs font-semibold text-slate-700">AI Optimized</span>
      </motion.div>
    </div>
  );
};

/* ═══════════════════════════════════════
   MARQUEE ROW
═══════════════════════════════════════ */
const MarqueeRow = ({ items, dir = 'left', speed = 34 }) => (
  <div
    className={`flex gap-4 whitespace-nowrap group-hover:[animation-play-state:paused]
      ${dir === 'left'
        ? '[animation:marquee-l_var(--spd)_linear_infinite]'
        : '[animation:marquee-r_var(--spd)_linear_infinite]'}`}
    style={{ '--spd': `${speed}s` }}
  >
    {[...items, ...items].map((t, i) => (
      <motion.div key={i} whileHover={{ y: -3, scale: 1.015 }} transition={{ duration: 0.2 }}
        className="min-w-[300px] cursor-default rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-50">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-violet-400">
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </svg>
          </div>
          <div>
            <p className="whitespace-normal text-sm leading-relaxed text-slate-600">{t.quote}</p>
            <p className="mt-3 text-xs font-semibold text-slate-400">{t.name} · {t.role}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);

/* ═══════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════ */
const Home = () => {
  const heroRef = useRef(null);
  const btnRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 50, y: 40 });
  const [btnDelta, setBtnDelta] = useState({ x: 0, y: 0 });
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const navAlpha = useTransform(scrollY, [0, 72], [0, 1]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = e => {
      const r = hero.getBoundingClientRect();
      setCursor({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      const btn = btnRef.current;
      if (!btn) return;
      const br = btn.getBoundingClientRect();
      const dx = e.clientX - (br.left + br.width / 2);
      const dy = e.clientY - (br.top + br.height / 2);
      setBtnDelta(Math.hypot(dx, dy) < 150 ? { x: dx * 0.18, y: dy * 0.18 } : { x: 0, y: 0 });
    };
    const onLeave = () => setBtnDelta({ x: 0, y: 0 });
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);
    return () => { hero.removeEventListener('mousemove', onMove); hero.removeEventListener('mouseleave', onLeave); };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Lora:ital,wght@0,500;0,600;1,500;1,600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Sora', system-ui, sans-serif; }

        .f-display { font-family: 'Lora', Georgia, serif; }
        .f-body    { font-family: 'Sora', system-ui, sans-serif; }

        @keyframes marquee-l { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes marquee-r { from{transform:translateX(-50%)} to{transform:translateX(0)} }
        @keyframes float {
          0%,100% { transform: translateY(0) rotate(2deg); }
          50%      { transform: translateY(-12px) rotate(2deg); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        .float { animation: float 5s ease-in-out infinite; }

        .shimmer-text {
          background: linear-gradient(90deg, #4c1d95 0%, #7c3aed 38%, #a78bfa 58%, #4c1d95 100%);
          background-size: 220% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3.5s linear infinite;
        }

        .feat-card {
          transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease, border-color .3s ease;
        }
        .feat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 56px -12px rgba(124,58,237,.14);
          border-color: #ddd6fe;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f8fafc; }
        ::-webkit-scrollbar-thumb { background: #c4b5fd; border-radius: 99px; }
      `}</style>

      <div className="f-body min-h-screen w-full overflow-x-hidden bg-[#f9f8ff] text-slate-900">

        {/* ══ NAV ══ */}
        <motion.nav className="fixed inset-x-0 top-0 z-50 backdrop-blur-md">
          <motion.div style={{ opacity: navAlpha }} className="pointer-events-none absolute inset-0 bg-white/92" />
          <motion.div style={{ opacity: navAlpha }} className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-slate-100" />

          <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <a href="#hero" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="text-[15px] font-bold tracking-tight text-slate-900">Sureme</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map(l => <NavLink key={l} href={`#${l.toLowerCase()}`}>{l}</NavLink>)}
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login" className="hidden text-sm font-medium text-slate-500 transition-colors hover:text-slate-800 md:block">Sign in</Link>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', boxShadow: '0 4px 18px rgba(124,58,237,.35)' }}>
                <Link to="/signup" className="flex items-center gap-2">
                  Get Started <ChevronRight size={13} />
                </Link>
              </motion.button>
              <button onClick={() => setMobileOpen(p => !p)}
                className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden">
                {[0, 1, 2].map(i => (
                  <span key={i} className={`h-0.5 w-5 rounded-full bg-slate-700 transition-all duration-200
                    ${mobileOpen && i === 0 ? 'translate-y-[7px] rotate-45' : ''}
                    ${mobileOpen && i === 1 ? 'opacity-0 scale-x-0' : ''}
                    ${mobileOpen && i === 2 ? '-translate-y-[7px] -rotate-45' : ''}`} />
                ))}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: .22 }}
                className="relative overflow-hidden border-t border-slate-100 bg-white px-6">
                {NAV_LINKS.map(l => (
                  <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileOpen(false)}
                    className="block border-b border-slate-50 py-3 text-sm font-medium text-slate-600 last:border-0 hover:text-slate-900">{l}</a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* ══ HERO ══ */}
        <section id="hero" ref={heroRef}
          className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden pt-20"
          style={{
            background: `
              radial-gradient(ellipse 75% 55% at ${cursor.x}% ${cursor.y}%, rgba(124,58,237,.09) 0%, transparent 68%),
              radial-gradient(ellipse 55% 65% at 85% 15%, rgba(139,92,246,.06) 0%, transparent 55%),
              #f9f8ff`,
          }}>
          <Orb style={{ width: 480, height: 480, background: 'rgba(167,139,250,0.18)', top: -120, right: -100 }} />
          <Orb style={{ width: 320, height: 320, background: 'rgba(196,181,253,0.14)', bottom: 80, left: -60 }} />

          <div aria-hidden className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, #c4b5fd 1px, transparent 1px)',
              backgroundSize: '30px 30px', opacity: .35,
              maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
            }} />

          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 pb-36 pt-16 lg:grid-cols-2 lg:gap-12">
            {/* copy */}
            <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-start gap-6">
              <motion.div variants={fadeUp} custom={0}>
                <Pill><span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" /> Now with AI Resume Coaching</Pill>
              </motion.div>

              <motion.h1 variants={fadeUp} custom={1}
                className="f-display text-5xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl lg:text-[64px]">
                Build a Resume<br />
                <em className="shimmer-text not-italic">that gets you hired</em>
              </motion.h1>

              <motion.p variants={fadeUp} custom={2} className="max-w-lg text-base leading-relaxed text-slate-500 sm:text-[17px]">
                AI-powered templates and real-time coaching — built for ambitious professionals who refuse to blend in.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-3">
                <motion.button ref={btnRef} whileTap={{ scale: .96 }}
                  className="group flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
                  style={{
                    background: 'linear-gradient(135deg,#7c3aed,#6d28d9)',
                    boxShadow: '0 6px 24px rgba(124,58,237,.38)',
                    transform: `translate3d(${btnDelta.x}px,${btnDelta.y}px,0)`,
                    transition: 'transform .15s, background .2s',
                  }}>
                  <Link to="/signup">Start Building Free</Link>
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.button>
                <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-violet-200 hover:shadow-md">
                  <FileText size={14} className="text-violet-400" /> View Templates
                </button>
              </motion.div>

              <motion.div variants={fadeUp} custom={4} className="flex items-center gap-3 pt-1">
                <div className="flex -space-x-2.5">
                  {['#ddd6fe', '#c4b5fd', '#e0e7ff', '#ede9fe'].map((bg, i) => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-white" style={{ background: bg }} />
                  ))}
                </div>
                <p className="text-sm text-slate-500"><span className="font-semibold text-slate-800">2,400+</span> resumes built this week</p>
              </motion.div>
            </motion.div>

            {/* mock */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .9, ease, delay: .25 }}
              className="flex justify-center float lg:justify-end">
              <ResumeMock />
            </motion.div>
          </div>

          {/* stats bar */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .9, duration: .6 }}
            className="absolute inset-x-0 bottom-0 border-t border-slate-100 bg-white/85 backdrop-blur-md">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-100 md:grid-cols-4">
              {STATS.map((s, i) => (
                <div key={i} className="flex flex-col items-center justify-center py-5">
                  <span className="f-display text-2xl font-semibold text-slate-900">{s.value}</span>
                  <span className="mt-0.5 text-xs font-medium tracking-wide text-slate-400">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ══ FEATURES ══ */}
        <section id="features" className="w-full py-28">
          <div className="mx-auto w-full max-w-7xl px-6">
            <motion.div variants={stagger} initial="hidden" whileInView="visible"
              viewport={{ once: true, amount: .3 }}
              className="mb-16 flex flex-col items-center gap-4 text-center">
              <motion.div variants={fadeUp}><Pill>Features</Pill></motion.div>
              <motion.h2 variants={fadeUp} custom={1}
                className="f-display text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Everything you need to<br />
                <em className="text-violet-600 not-italic">land the role</em>
              </motion.h2>
              <motion.p variants={fadeUp} custom={2} className="max-w-md text-[15px] leading-relaxed text-slate-500">
                From first draft to final export, Sureme handles every step with AI precision and designer taste.
              </motion.p>
            </motion.div>

            {/* bento grid */}
            <div className="grid auto-rows-auto grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

              {/* wide hero card */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}
                className="feat-card col-span-1 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm md:col-span-2 lg:col-span-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <Pill>Core</Pill>
                    <h3 className="f-display mt-3 text-2xl font-semibold text-slate-900">Live Preview</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 max-w-sm">
                      Watch every edit reflect in your resume instantly — no refresh, no lag, no guessing.
                    </p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50">
                    <Sparkles size={22} className="text-violet-500" />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl border border-slate-100 bg-slate-50/70 p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-full animate-pulse"
                      style={{ background: 'linear-gradient(135deg,#ddd6fe,#c4b5fd)' }} />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-3 w-2/3 animate-pulse rounded-full bg-slate-200" />
                      <div className="h-2 w-1/3 animate-pulse rounded-full bg-slate-100" />
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white"
                      style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                      96
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {[1, .92, .78, 1, .88, .65].map((w, i) => (
                      <div key={i} className="animate-pulse rounded-full"
                        style={{ width: `${w * 100}%`, height: 8, background: i === 0 ? '#ddd6fe' : '#e2e8f0', animationDelay: `${i * .12}s` }} />
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-violet-500">
                  <Check size={13} /> Auto-saves every keystroke
                </div>
              </motion.div>

              {/* 6 uniform small cards */}
              {FEATURES.map((f, i) => (
                <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible"
                  viewport={{ once: true, amount: .1 }} custom={i % 3}
                  className="feat-card flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50">
                      <f.icon size={20} className="text-violet-500" />
                    </div>
                    <Pill>{f.tag}</Pill>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ TESTIMONIALS ══ */}
        <section id="testimonials" className="w-full overflow-hidden py-28"
          style={{ background: 'linear-gradient(180deg,#f5f3ff 0%,#fafbfe 100%)' }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: .3 }}
            className="mx-auto mb-12 flex w-full max-w-7xl flex-col items-center gap-4 px-6 text-center">
            <motion.div variants={fadeUp}><Pill>Testimonials</Pill></motion.div>
            <motion.h2 variants={fadeUp} custom={1}
              className="f-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Loved by job-seekers<br />
              <em className="text-violet-600 not-italic">everywhere</em>
            </motion.h2>
          </motion.div>

          <div className="group flex flex-col gap-4"
            style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
            <MarqueeRow items={TESTIMONIALS} dir="left" speed={36} />
            <MarqueeRow items={[...TESTIMONIALS].reverse()} dir="right" speed={28} />
          </div>
        </section>

        {/* ══ CTA ══ */}
        <motion.section className="w-full py-24" initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }}
          transition={{ duration: .7, ease }}>
          <div className="mx-auto max-w-5xl px-6">
            <div className="relative overflow-hidden rounded-[2rem] px-10 py-20 text-center"
              style={{
                background: 'linear-gradient(135deg,#5b21b6 0%,#7c3aed 50%,#6d28d9 100%)',
                boxShadow: '0 32px 80px -16px rgba(109,40,217,.5)',
              }}>
              <Orb style={{ width: 320, height: 320, background: 'rgba(255,255,255,0.07)', top: -80, left: -80 }} />
              <Orb style={{ width: 240, height: 240, background: 'rgba(196,181,253,0.12)', bottom: -60, right: -60 }} />
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

              <div className="relative flex flex-col items-center gap-5">
                <Pill light>Free to start — no card required</Pill>
                <h2 className="f-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                  Your next role starts<br />with a great resume
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-violet-200">
                  Join over 2 million professionals who've used Sureme to land roles at companies they love.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: .96 }}
                    className="flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-violet-700 shadow-xl transition-colors hover:bg-violet-50">
                    Build My Resume <ArrowRight size={14} />
                  </motion.button>
                  <button className="rounded-full border border-white/25 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20">
                    See Examples
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ══ FOOTER ══ */}
        <footer id="contact" className="w-full border-t border-slate-100 bg-white py-16">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <span className="text-[15px] font-bold text-slate-900">Sureme</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">Building the future of careers — one resume at a time.</p>
                <div className="mt-5 flex gap-2.5">
                  {[Twitter, Linkedin, Github].map((Icon, i) => (
                    <motion.a key={i} href="#" whileHover={{ scale: 1.1, y: -1 }} whileTap={{ scale: .93 }}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 transition-colors hover:border-violet-100 hover:bg-violet-50 hover:text-violet-500">
                      <Icon size={15} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {[
                { title: 'Resources', items: ['Templates', 'Examples', 'Pricing', 'Blog'] },
                { title: 'Support', items: ['Help Center', 'Contact Us', 'Privacy', 'Terms'] },
              ].map(col => (
                <div key={col.title}>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{col.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {col.items.map(item => (
                      <li key={item}><a href="#" className="text-sm text-slate-500 transition-colors hover:text-slate-900">{item}</a></li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <svg className="h-2 w-2 shrink-0" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="4" fill="#22c55e">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                  </svg>
                  All Systems Operational
                </div>
                <p className="mt-1.5 text-sm text-slate-500">No incidents reported.</p>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <Activity size={12} /> 99.98% uptime — last 90 days
                </div>
                <div className="mt-4 flex h-5 gap-0.5 overflow-hidden rounded-full">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <div key={i} className="flex-1 rounded-[2px]"
                      style={{ background: i === 14 || i === 22 ? '#fde68a' : '#86efac' }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-slate-400 sm:flex-row">
              <span>© 2026 Sureme, Inc. All rights reserved.</span>
              <div className="flex gap-6">
                {['Privacy', 'Terms', 'Cookies'].map(l => (
                  <a key={l} href="#" className="transition-colors hover:text-slate-600">{l}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Home;
