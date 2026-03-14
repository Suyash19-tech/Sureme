/**
 * ResumePreview.jsx
 * Four professional, print-quality resume templates.
 * All inline styles — no Tailwind dependency.
 * Sections: Personal · Experience · Projects · Education · Skills · Qualifications
 */

import { Mail, Phone, MapPin, Globe, Linkedin, ExternalLink } from 'lucide-react';

/* ─────────────────────────────────────────────
   SHARED ATOMS
───────────────────────────────────────────── */

const ContactLine = ({ icon: Icon, text, color, light = false }) => {
  if (!text) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
      <Icon size={8.5} style={{ color: light ? 'rgba(255,255,255,0.6)' : color, flexShrink: 0 }} />
      <span style={{
        fontSize: 8.5, lineHeight: 1.3,
        color: light ? 'rgba(255,255,255,0.82)' : '#4b5563',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>{text}</span>
    </div>
  );
};

const Pill = ({ children, color }) => (
  <span style={{
    display: 'inline-block', fontSize: 7.5, fontWeight: 600,
    color: color, background: color + '18',
    border: `1px solid ${color}30`,
    borderRadius: 99, padding: '1.5px 8px', marginRight: 4, marginBottom: 3,
  }}>{children}</span>
);

const SkillBar = ({ name, level, color, onLight = false }) => (
  <div style={{ marginBottom: 5.5 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2.5 }}>
      <span style={{ fontSize: 8.5, fontWeight: 600, color: onLight ? 'rgba(255,255,255,0.9)' : '#1e293b' }}>{name}</span>
    </div>
    <div style={{ height: 3.5, borderRadius: 99, background: onLight ? 'rgba(255,255,255,0.2)' : '#e2e8f0', overflow: 'hidden' }}>
      <div style={{
        height: '100%', borderRadius: 99,
        background: onLight ? 'rgba(255,255,255,0.8)' : color,
        width: `${Math.round((level / 5) * 100)}%`,
      }} />
    </div>
  </div>
);

const Bullet = ({ text, color }) => (
  <div style={{ display: 'flex', gap: 7, marginTop: 4 }}>
    <span style={{
      width: 4, height: 4, borderRadius: '50%', background: color,
      flexShrink: 0, marginTop: 5,
    }} />
    <span style={{ fontSize: 8.5, color: '#374151', lineHeight: 1.6, flex: 1 }}>{text}</span>
  </div>
);

const BulletList = ({ bullets = [], color }) => (
  <>
    {bullets.filter(b => b?.trim()).map((b, i) => <Bullet key={i} text={b} color={color} />)}
  </>
);

/* ─────────────────────────────────────────────
   TEMPLATE 1 — NOVA  (bold header band, clean 2-col body)
   Inspired by modern SaaS / tech resumes
───────────────────────────────────────────── */
const NovaTemplate = ({ data }) => {
  const pi = data.personalInfo || {};
  const c = data.themeColor || '#7c3aed';
  const exp = data.experience || [];
  const edu = data.education || [];
  const sk = data.skills || [];
  const pr = data.projects || [];
  const ql = data.qualifications || [];

  const H = ({ children }) => (
    <div style={{
      fontFamily: "'Lora', Georgia, serif",
      fontSize: 10.5, fontWeight: 600, color: '#111827',
      letterSpacing: '0.02em',
      borderBottom: `2px solid ${c}`,
      paddingBottom: 3, marginTop: 14, marginBottom: 8,
    }}>{children}</div>
  );

  return (
    <div style={{ width: '100%', height: '100%', fontFamily: "'Sora', system-ui, sans-serif", background: '#fff', display: 'flex', flexDirection: 'column' }}>

      {/* ── TOP BAND ── */}
      <div style={{
        background: `linear-gradient(120deg, ${c} 0%, ${c}dd 100%)`,
        padding: '20px 26px 16px',
        display: 'flex', alignItems: 'center', gap: 18,
      }}>
        {data.showPhoto !== false && pi.image && (
          <img src={pi.image} alt=""
            style={{ width: 62, height: 62, borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.4)', flexShrink: 0 }} />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 22, fontWeight: 700, color: '#fff', lineHeight: 1.15, letterSpacing: '-0.01em' }}>
            {pi.firstName} {pi.lastName}
          </div>
          {pi.profession && (
            <div style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.8)', marginTop: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {pi.profession}
            </div>
          )}
          {pi.summary && (
            <div style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.72)', marginTop: 6, lineHeight: 1.6, maxWidth: 380 }}>
              {pi.summary}
            </div>
          )}
        </div>
        {/* contact block */}
        <div style={{ flexShrink: 0, paddingLeft: 18, borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
          <ContactLine icon={Mail} text={pi.email} color={c} light />
          <ContactLine icon={Phone} text={pi.phone} color={c} light />
          <ContactLine icon={MapPin} text={pi.location} color={c} light />
          {data.showLinkedin !== false && <ContactLine icon={Linkedin} text={pi.linkedin} color={c} light />}
          {data.showPortfolio !== false && <ContactLine icon={Globe} text={pi.portfolio} color={c} light />}
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* LEFT — main content */}
        <div style={{ flex: 1, padding: '12px 20px 14px', borderRight: `1px solid #f0f0f0` }}>

          {exp.length > 0 && (<>
            <H>Experience</H>
            {exp.map((e, i) => (
              <div key={e.id || i} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: '#111827' }}>{e.role}</div>
                    {e.company && <div style={{ fontSize: 9, fontWeight: 600, color: c, marginTop: 1 }}>{e.company}</div>}
                  </div>
                  {e.period && (
                    <span style={{ fontSize: 7.5, color: '#9ca3af', background: '#f9fafb', border: '1px solid #f0f0f0', padding: '2px 7px', borderRadius: 99, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {e.period}
                    </span>
                  )}
                </div>
                <BulletList bullets={e.bullets} color={c} />
              </div>
            ))}
          </>)}

          {pr.length > 0 && (<>
            <H>Projects</H>
            {pr.map((p, i) => (
              <div key={p.id || i} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 3 }}>
                  <div>
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: '#111827' }}>{p.name}</span>
                    {p.link && (
                      <span style={{ fontSize: 8, color: c, marginLeft: 6, fontWeight: 500 }}>↗ {p.link}</span>
                    )}
                  </div>
                  {p.period && <span style={{ fontSize: 7.5, color: '#9ca3af' }}>{p.period}</span>}
                </div>
                {p.tech && (
                  <div style={{ marginTop: 2, marginBottom: 1 }}>
                    {p.tech.split(',').map(t => <Pill key={t} children={t.trim()} color={c} />)}
                  </div>
                )}
                <BulletList bullets={p.bullets} color={c} />
              </div>
            ))}
          </>)}

          {edu.length > 0 && (<>
            <H>Education</H>
            {edu.map((e, i) => (
              <div key={e.id || i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{e.degree}</div>
                  {e.school && <div style={{ fontSize: 9, color: c, fontWeight: 600 }}>{e.school}</div>}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 8 }}>
                  {e.year && <div style={{ fontSize: 8, color: '#9ca3af' }}>{e.year}</div>}
                  {e.gpa && <div style={{ fontSize: 8, color: '#6b7280', fontWeight: 600 }}>GPA {e.gpa}</div>}
                </div>
              </div>
            ))}
          </>)}
        </div>

        {/* RIGHT — sidebar */}
        <div style={{ width: '32%', padding: '12px 16px 14px', background: '#fafafa' }}>

          {sk.length > 0 && (<>
            <H>Skills</H>
            {sk.map((s, i) => <SkillBar key={s.id || i} name={s.name} level={s.level} color={c} />)}
          </>)}

          {ql.length > 0 && (<>
            <H>Qualifications</H>
            {ql.map((q, i) => (
              <div key={q.id || i} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: i < ql.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 4 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 9.5, fontWeight: 700, color: '#111827', lineHeight: 1.3 }}>{q.title}</div>
                    {q.issuer && <div style={{ fontSize: 8.5, color: c, fontWeight: 600, marginTop: 1 }}>{q.issuer}</div>}
                    {q.description && <div style={{ fontSize: 8, color: '#6b7280', marginTop: 2, lineHeight: 1.5 }}>{q.description}</div>}
                  </div>
                  {q.year && <span style={{ fontSize: 7.5, color: '#9ca3af', flexShrink: 0, whiteSpace: 'nowrap' }}>{q.year}</span>}
                </div>
              </div>
            ))}
          </>)}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TEMPLATE 2 — APEX  (elegant classic, centered)
   Inspired by Harvard / traditional executive CVs
───────────────────────────────────────────── */
const ApexTemplate = ({ data }) => {
  const pi = data.personalInfo || {};
  const c = data.themeColor || '#7c3aed';
  const exp = data.experience || [];
  const edu = data.education || [];
  const sk = data.skills || [];
  const pr = data.projects || [];
  const ql = data.qualifications || [];

  const H = ({ children }) => (
    <div style={{ textAlign: 'center', margin: '12px 0 7px' }}>
      <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: c }}>
        {children}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
        <div style={{ flex: 1, height: 0.5, background: '#d1d5db' }} />
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: c, flexShrink: 0 }} />
        <div style={{ flex: 1, height: 0.5, background: '#d1d5db' }} />
      </div>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', fontFamily: "'Sora', system-ui, sans-serif", background: '#fff', padding: '24px 30px' }}>

      {/* NAME BLOCK */}
      <div style={{ textAlign: 'center', marginBottom: 10 }}>
        {data.showPhoto !== false && pi.image && (
          <img src={pi.image} alt=""
            style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: `2.5px solid ${c}`, display: 'block', margin: '0 auto 8px' }} />
        )}
        <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 24, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {pi.firstName} {pi.lastName}
        </div>
        {pi.profession && (
          <div style={{ fontSize: 9.5, color: '#6b7280', fontWeight: 500, marginTop: 3, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {pi.profession}
          </div>
        )}
        {pi.summary && (
          <div style={{ fontSize: 8.5, color: '#6b7280', marginTop: 6, lineHeight: 1.65, maxWidth: 380, margin: '6px auto 0' }}>
            {pi.summary}
          </div>
        )}
        {/* contact strip */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '3px 14px', marginTop: 8 }}>
          {[
            { icon: Mail, val: pi.email },
            { icon: Phone, val: pi.phone },
            { icon: MapPin, val: pi.location },
            data.showLinkedin !== false && { icon: Linkedin, val: pi.linkedin },
            data.showPortfolio !== false && { icon: Globe, val: pi.portfolio },
          ].filter(Boolean).map(({ icon: Icon, val }, i) => val ? (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon size={8.5} style={{ color: c }} />
              <span style={{ fontSize: 8.5, color: '#4b5563' }}>{val}</span>
            </span>
          ) : null)}
        </div>
        {/* decorative line */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0 0' }}>
          <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${c})` }} />
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: c }} />
          <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${c}, transparent)` }} />
        </div>
      </div>

      {/* TWO COLUMN */}
      <div style={{ display: 'grid', gridTemplateColumns: '61% 35%', gap: '0 4%' }}>

        {/* LEFT */}
        <div>
          {exp.length > 0 && (<>
            <H>Experience</H>
            {exp.map((e, i) => (
              <div key={e.id || i} style={{ marginBottom: 9 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>
                    {e.role}
                    {e.company && <span style={{ fontWeight: 500, color: '#6b7280' }}> · {e.company}</span>}
                  </div>
                  {e.period && <span style={{ fontSize: 7.5, color: '#9ca3af', flexShrink: 0, marginLeft: 6 }}>{e.period}</span>}
                </div>
                <BulletList bullets={e.bullets} color={c} />
              </div>
            ))}
          </>)}

          {pr.length > 0 && (<>
            <H>Projects</H>
            {pr.map((p, i) => (
              <div key={p.id || i} style={{ marginBottom: 9 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 3 }}>
                  <div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{p.name}</span>
                    {p.link && <span style={{ fontSize: 8, color: c, marginLeft: 5 }}>↗ {p.link}</span>}
                    {p.tech && <span style={{ fontSize: 8, color: '#9ca3af', marginLeft: 5 }}>· {p.tech}</span>}
                  </div>
                  {p.period && <span style={{ fontSize: 7.5, color: '#9ca3af' }}>{p.period}</span>}
                </div>
                <BulletList bullets={p.bullets} color={c} />
              </div>
            ))}
          </>)}

          {ql.length > 0 && (<>
            <H>Qualifications</H>
            {ql.map((q, i) => (
              <div key={q.id || i} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>
                    {q.title}
                    {q.issuer && <span style={{ fontWeight: 500, color: c }}> · {q.issuer}</span>}
                  </div>
                  {q.year && <span style={{ fontSize: 7.5, color: '#9ca3af', flexShrink: 0, marginLeft: 6 }}>{q.year}</span>}
                </div>
                {q.description && <div style={{ fontSize: 8.5, color: '#6b7280', marginTop: 2, lineHeight: 1.55 }}>{q.description}</div>}
              </div>
            ))}
          </>)}
        </div>

        {/* RIGHT */}
        <div>
          {edu.length > 0 && (<>
            <H>Education</H>
            {edu.map((e, i) => (
              <div key={e.id || i} style={{ marginBottom: 9 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{e.degree}</div>
                {e.school && <div style={{ fontSize: 8.5, color: c, fontWeight: 600, marginTop: 1 }}>{e.school}</div>}
                <div style={{ fontSize: 8, color: '#9ca3af', marginTop: 1 }}>
                  {e.year}{e.gpa ? ` · GPA ${e.gpa}` : ''}
                </div>
              </div>
            ))}
          </>)}

          {sk.length > 0 && (<>
            <H>Skills</H>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {sk.map((s, i) => <Pill key={s.id || i} children={s.name} color={c} />)}
            </div>
          </>)}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TEMPLATE 3 — SLATE  (ultra clean, left accent bar)
   Inspired by Notion / Linear design system
───────────────────────────────────────────── */
const SlateTemplate = ({ data }) => {
  const pi = data.personalInfo || {};
  const c = data.themeColor || '#7c3aed';
  const exp = data.experience || [];
  const edu = data.education || [];
  const sk = data.skills || [];
  const pr = data.projects || [];
  const ql = data.qualifications || [];

  const H = ({ children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 13, marginBottom: 7 }}>
      <div style={{ width: 3, height: 14, borderRadius: 2, background: c, flexShrink: 0 }} />
      <span style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 11, fontWeight: 600, color: '#0f172a', letterSpacing: '0.01em' }}>
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: '#f1f5f9' }} />
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', fontFamily: "'Sora', system-ui, sans-serif", background: '#fff', display: 'flex' }}>

      {/* THIN LEFT ACCENT */}
      <div style={{ width: 4, background: c, flexShrink: 0 }} />

      <div style={{ flex: 1, padding: '22px 22px 18px 20px', display: 'flex', flexDirection: 'column' }}>

        {/* HEADER */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, paddingBottom: 12, borderBottom: `1.5px solid ${c}30` }}>
          {data.showPhoto !== false && pi.image && (
            <img src={pi.image} alt=""
              style={{ width: 54, height: 54, borderRadius: 10, objectFit: 'cover', flexShrink: 0, border: `1px solid ${c}30` }} />
          )}
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 21, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.01em', lineHeight: 1.1 }}>
              {pi.firstName} {pi.lastName}
            </div>
            {pi.profession && (
              <div style={{ fontSize: 9.5, color: c, fontWeight: 600, marginTop: 3, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {pi.profession}
              </div>
            )}
            {pi.summary && (
              <div style={{ fontSize: 8.5, color: '#6b7280', marginTop: 5, lineHeight: 1.65, maxWidth: 400 }}>{pi.summary}</div>
            )}
          </div>
          <div style={{ flexShrink: 0, minWidth: 145 }}>
            <ContactLine icon={Mail} text={pi.email} color={c} />
            <ContactLine icon={Phone} text={pi.phone} color={c} />
            <ContactLine icon={MapPin} text={pi.location} color={c} />
            {data.showLinkedin !== false && <ContactLine icon={Linkedin} text={pi.linkedin} color={c} />}
            {data.showPortfolio !== false && <ContactLine icon={Globe} text={pi.portfolio} color={c} />}
          </div>
        </div>

        {/* COLUMNS */}
        <div style={{ display: 'grid', gridTemplateColumns: '60% 36%', gap: '0 4%', flex: 1, overflow: 'hidden' }}>

          {/* LEFT */}
          <div style={{ overflowY: 'hidden' }}>
            {exp.length > 0 && (<>
              <H>Experience</H>
              {exp.map((e, i) => (
                <div key={e.id || i} style={{ marginBottom: 10, paddingLeft: 9, borderLeft: `1.5px solid ${c}25` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{e.role}</div>
                      {e.company && <div style={{ fontSize: 9, color: c, fontWeight: 600, marginTop: 0.5 }}>{e.company}</div>}
                    </div>
                    {e.period && (
                      <span style={{ fontSize: 7.5, color: '#9ca3af', whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 6 }}>{e.period}</span>
                    )}
                  </div>
                  <BulletList bullets={e.bullets} color={c} />
                </div>
              ))}
            </>)}

            {pr.length > 0 && (<>
              <H>Projects</H>
              {pr.map((p, i) => (
                <div key={p.id || i} style={{ marginBottom: 10, paddingLeft: 9, borderLeft: `1.5px solid ${c}25` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
                    <div>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{p.name}</span>
                      {p.link && <span style={{ fontSize: 8, color: c, marginLeft: 5, fontWeight: 500 }}>↗ {p.link}</span>}
                    </div>
                    {p.period && <span style={{ fontSize: 7.5, color: '#9ca3af' }}>{p.period}</span>}
                  </div>
                  {p.tech && (
                    <div style={{ marginTop: 2 }}>
                      {p.tech.split(',').map(t => <Pill key={t} children={t.trim()} color={c} />)}
                    </div>
                  )}
                  <BulletList bullets={p.bullets} color={c} />
                </div>
              ))}
            </>)}

            {ql.length > 0 && (<>
              <H>Qualifications</H>
              {ql.map((q, i) => (
                <div key={q.id || i} style={{ marginBottom: 8, paddingLeft: 9, borderLeft: `1.5px solid ${c}25` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{q.title}</div>
                      {q.issuer && <div style={{ fontSize: 8.5, color: c, fontWeight: 600, marginTop: 1 }}>{q.issuer}</div>}
                      {q.description && <div style={{ fontSize: 8.5, color: '#6b7280', marginTop: 2, lineHeight: 1.5 }}>{q.description}</div>}
                    </div>
                    {q.year && <span style={{ fontSize: 7.5, color: '#9ca3af', flexShrink: 0, marginLeft: 6 }}>{q.year}</span>}
                  </div>
                </div>
              ))}
            </>)}
          </div>

          {/* RIGHT */}
          <div style={{ overflowY: 'hidden' }}>
            {edu.length > 0 && (<>
              <H>Education</H>
              {edu.map((e, i) => (
                <div key={e.id || i} style={{ marginBottom: 9 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{e.degree}</div>
                  {e.school && <div style={{ fontSize: 9, color: c, fontWeight: 600, marginTop: 1 }}>{e.school}</div>}
                  <div style={{ fontSize: 8, color: '#9ca3af', marginTop: 1 }}>
                    {e.year}{e.gpa ? ` · GPA ${e.gpa}` : ''}
                  </div>
                </div>
              ))}
            </>)}

            {sk.length > 0 && (<>
              <H>Skills</H>
              {sk.map((s, i) => <SkillBar key={s.id || i} name={s.name} level={s.level} color={c} />)}
            </>)}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TEMPLATE 4 — PRISM  (rich sidebar, premium executive)
   Inspired by top-tier consulting & finance resumes
───────────────────────────────────────────── */
const PrismTemplate = ({ data }) => {
  const pi = data.personalInfo || {};
  const c = data.themeColor || '#7c3aed';
  const exp = data.experience || [];
  const edu = data.education || [];
  const sk = data.skills || [];
  const pr = data.projects || [];
  const ql = data.qualifications || [];

  // Darken the theme color for sidebar bg
  const sidebarBg = c;

  const SH = ({ children }) => (
    <div style={{ marginTop: 14, marginBottom: 7 }}>
      <div style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>
        {children}
      </div>
      <div style={{ height: 1, background: 'rgba(255,255,255,0.15)' }} />
    </div>
  );

  const MH = ({ children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 13, marginBottom: 7 }}>
      <span style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 11, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap' }}>
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: `${c}30` }} />
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', fontFamily: "'Sora', system-ui, sans-serif", background: '#fff', display: 'flex' }}>

      {/* ── SIDEBAR ── */}
      <div style={{ width: '30%', background: `linear-gradient(170deg, ${sidebarBg} 0%, ${sidebarBg}e0 100%)`, padding: '22px 15px', display: 'flex', flexDirection: 'column', overflowY: 'hidden' }}>

        {/* avatar */}
        {data.showPhoto !== false && pi.image && (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <img src={pi.image} alt=""
              style={{ width: 66, height: 66, borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.35)' }} />
          </div>
        )}

        {/* name */}
        <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 16, fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: 2 }}>
          {pi.firstName}
          <br />{pi.lastName}
        </div>
        {pi.profession && (
          <div style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.68)', letterSpacing: '0.05em', marginBottom: 10, lineHeight: 1.4 }}>
            {pi.profession}
          </div>
        )}

        {/* contact */}
        <SH>Contact</SH>
        <ContactLine icon={Mail} text={pi.email} color={c} light />
        <ContactLine icon={Phone} text={pi.phone} color={c} light />
        <ContactLine icon={MapPin} text={pi.location} color={c} light />
        {data.showLinkedin !== false && <ContactLine icon={Linkedin} text={pi.linkedin} color={c} light />}
        {data.showPortfolio !== false && <ContactLine icon={Globe} text={pi.portfolio} color={c} light />}

        {/* education in sidebar */}
        {edu.length > 0 && (<>
          <SH>Education</SH>
          {edu.map((e, i) => (
            <div key={e.id || i} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{e.degree}</div>
              {e.school && <div style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.6)', marginTop: 1 }}>{e.school}</div>}
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>
                {e.year}{e.gpa ? ` · GPA ${e.gpa}` : ''}
              </div>
            </div>
          ))}
        </>)}

        {/* skills in sidebar */}
        {sk.length > 0 && (<>
          <SH>Skills</SH>
          {sk.map((s, i) => <SkillBar key={s.id || i} name={s.name} level={s.level} color={c} onLight />)}
        </>)}
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, padding: '20px 20px 16px 18px', display: 'flex', flexDirection: 'column', overflowY: 'hidden' }}>

        {/* name echo + summary for print */}
        <div style={{ paddingBottom: 10, borderBottom: `1.5px solid ${c}20`, marginBottom: 2 }}>
          <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 18, fontWeight: 700, color: '#0f172a', lineHeight: 1.1 }}>
            {pi.firstName} {pi.lastName}
          </div>
          {pi.summary && (
            <div style={{ fontSize: 8.5, color: '#6b7280', marginTop: 5, lineHeight: 1.65 }}>{pi.summary}</div>
          )}
        </div>

        {exp.length > 0 && (<>
          <MH>Experience</MH>
          {exp.map((e, i) => (
            <div key={e.id || i} style={{ marginBottom: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: '#111827' }}>{e.role}</div>
                  {e.company && <div style={{ fontSize: 9, fontWeight: 600, color: c, marginTop: 1 }}>{e.company}</div>}
                </div>
                {e.period && (
                  <span style={{ fontSize: 7.5, color: '#9ca3af', background: '#f9fafb', border: '1px solid #f0f0f0', padding: '2px 7px', borderRadius: 99, whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {e.period}
                  </span>
                )}
              </div>
              <BulletList bullets={e.bullets} color={c} />
            </div>
          ))}
        </>)}

        {pr.length > 0 && (<>
          <MH>Projects</MH>
          {pr.map((p, i) => (
            <div key={p.id || i} style={{ marginBottom: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 3 }}>
                <div>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: '#111827' }}>{p.name}</span>
                  {p.link && <span style={{ fontSize: 8, color: c, marginLeft: 6, fontWeight: 500 }}>↗ {p.link}</span>}
                </div>
                {p.period && <span style={{ fontSize: 7.5, color: '#9ca3af' }}>{p.period}</span>}
              </div>
              {p.tech && (
                <div style={{ marginTop: 2 }}>
                  {p.tech.split(',').map(t => <Pill key={t} children={t.trim()} color={c} />)}
                </div>
              )}
              <BulletList bullets={p.bullets} color={c} />
            </div>
          ))}
        </>)}

        {ql.length > 0 && (<>
          <MH>Qualifications</MH>
          {ql.map((q, i) => (
            <div key={q.id || i} style={{ display: 'flex', gap: 8, marginBottom: 7, alignItems: 'flex-start' }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: c, flexShrink: 0, marginTop: 5 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#111827' }}>{q.title}</span>
                    {q.issuer && <span style={{ fontSize: 8.5, color: c, fontWeight: 600, marginLeft: 5 }}>· {q.issuer}</span>}
                  </div>
                  {q.year && <span style={{ fontSize: 7.5, color: '#9ca3af', flexShrink: 0, marginLeft: 6 }}>{q.year}</span>}
                </div>
                {q.description && <div style={{ fontSize: 8.5, color: '#6b7280', marginTop: 2, lineHeight: 1.5 }}>{q.description}</div>}
              </div>
            </div>
          ))}
        </>)}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   EXPORT
───────────────────────────────────────────── */
const ResumePreview = ({ data }) => {
  const map = {
    modern: NovaTemplate,
    classic: ApexTemplate,
    minimal: SlateTemplate,
    executive: PrismTemplate,
  };
  const Template = map[data?.template] || NovaTemplate;
  return <Template data={data || {}} />;
};

export default ResumePreview;