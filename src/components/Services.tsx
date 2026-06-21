import { useReveal } from '../hooks/useReveal';

const SERVICES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 18v2m8-2v2M7 20h10" />
      </svg>
    ),
    title: 'Website Design & Development',
    copy: 'Fast, mobile-first websites that look the part and actually bring in customers — not just a pretty page that nobody finds.',
    bullets: ['Custom design, never a template', 'Mobile-first & lightning fast', 'You own it completely'],
    price: 'From N$1,500',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l18-7-4 18-5-8-9-3z" />
      </svg>
    ),
    title: 'Paid Advertising',
    copy: 'Facebook, Instagram and Google ads that put your business in front of the right Windhoek customers — and stay within your budget.',
    bullets: ['Campaign setup & smart targeting', 'Ad creatives that get clicks', 'Monthly plain-English reports'],
    price: 'From N$1,500/mo',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" />
      </svg>
    ),
    title: 'Branding & Logo Design',
    copy: 'A clean, memorable identity so your business looks trustworthy from the very first impression — online and offline.',
    bullets: ['Logo + colour & font system', 'Social media kit included', 'Business card & WhatsApp profile'],
    price: 'From N$1,200',
  },
];

export function Services() {
  const { ref, visible } = useReveal();

  return (
    <section id="services" style={{ background: '#FFFDF9', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Heading */}
        <div ref={ref} className={visible ? 'reveal' : ''} style={{ marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E8921A', marginBottom: '0.75rem' }}>What I do</p>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#0C0B09', maxWidth: 560 }}>
            Three services,{' '}
            <span className="text-amber-gradient">done properly.</span>
          </h2>
          <p style={{ marginTop: '1rem', color: '#8B7B68', fontSize: '1.0625rem', lineHeight: 1.7, maxWidth: 520 }}>
            I keep things focused so every project gets my full attention — no juniors, no handoffs, no surprises.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, copy, bullets, price, delay }: typeof SERVICES[0] & { delay: number }) {
  const { ref, visible } = useReveal();

  return (
    <article
      ref={ref}
      className={visible ? 'reveal' : ''}
      style={{
        animationDelay: `${delay}ms`,
        background: '#fff',
        border: '1px solid rgba(12,11,9,0.07)',
        borderRadius: 20,
        padding: '2rem',
        boxShadow: '0 2px 16px rgba(12,11,9,0.05)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(12,11,9,0.1)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(12,11,9,0.05)';
      }}
    >
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #E8921A, #FFC85E)', opacity: 0, transition: 'opacity 0.25s' }} className="accent-line" />

      <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, #E8921A, #F5A835)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '1.25rem', boxShadow: '0 4px 16px rgba(232,146,26,0.3)' }}>
        {icon}
      </div>

      <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#0C0B09', marginBottom: '0.625rem' }}>{title}</h3>
      <p style={{ color: '#8B7B68', lineHeight: 1.65, fontSize: '0.9375rem', marginBottom: '1.25rem' }}>{copy}</p>

      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {bullets.map(b => (
          <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.875rem', color: '#4A3F35' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E8921A', flexShrink: 0, marginTop: 7 }} />
            {b}
          </li>
        ))}
      </ul>

      <div style={{ borderTop: '1px solid rgba(12,11,9,0.07)', paddingTop: '1rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#E8921A' }}>
        {price}
      </div>
    </article>
  );
}
