import { useReveal } from '../hooks/useReveal';

const PLANS = [
  {
    name: 'Starter',
    price: 'N$1,500',
    tagline: 'For businesses that need a proper online home.',
    features: [
      'Up to 5 pages',
      'Mobile-first design',
      'Contact form + WhatsApp button',
      'Google-ready (basic SEO)',
      '1 round of revisions',
      '1 month free support',
    ],
    cta: 'Get started',
    highlight: false,
  },
  {
    name: 'Growth',
    price: 'N$3,500',
    tagline: 'Website + brand identity — everything in one go.',
    features: [
      'Up to 8 pages',
      'Custom logo & brand kit',
      'Social media templates (3)',
      'Google Analytics setup',
      '2 rounds of revisions',
      '3 months free support',
    ],
    cta: 'Most popular',
    highlight: true,
  },
  {
    name: 'Full Stack',
    price: 'N$5,500',
    tagline: 'Website, brand, and your first ad campaign — ready to grow.',
    features: [
      'Everything in Growth',
      'Facebook/Instagram ad setup',
      '1 month ad management',
      'Ad creative (2 designs)',
      'WhatsApp Business profile',
      '6 months free support',
    ],
    cta: 'Get full stack',
    highlight: false,
  },
];

export function Pricing() {
  const { ref, visible } = useReveal();

  return (
    <section id="pricing" style={{ background: '#F2EDE5', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div ref={ref} className={visible ? 'reveal' : ''} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E8921A', marginBottom: '0.75rem' }}>Pricing</p>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#0C0B09', marginBottom: '1rem' }}>
            Transparent prices,{' '}
            <span className="text-amber-gradient">no surprises.</span>
          </h2>
          <p style={{ color: '#8B7B68', fontSize: '1.0625rem', lineHeight: 1.65 }}>
            All prices include design, development, and revisions. You own everything.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {PLANS.map((p, i) => <PlanCard key={p.name} {...p} delay={i * 100} />)}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem', color: '#8B7B68', fontSize: '0.9375rem' }}>
          Need something custom?{' '}
          <a href="https://wa.me/264814794693" target="_blank" rel="noopener noreferrer" style={{ color: '#E8921A', fontWeight: 600 }}>
            Let's talk on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}

function PlanCard({ name, price, tagline, features, cta, highlight, delay }: typeof PLANS[0] & { delay: number }) {
  const { ref, visible } = useReveal();

  return (
    <div ref={ref} className={visible ? 'reveal' : ''}
      style={{
        animationDelay: `${delay}ms`,
        background: highlight ? '#0C0B09' : '#fff',
        border: highlight ? '2px solid #E8921A' : '1px solid rgba(12,11,9,0.07)',
        borderRadius: 20,
        padding: '2rem',
        boxShadow: highlight ? '0 12px 48px rgba(232,146,26,0.2)' : '0 2px 16px rgba(12,11,9,0.05)',
        position: 'relative',
        transition: 'transform 0.25s ease',
      }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}
    >
      {highlight && (
        <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #E8921A, #FFC85E)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 1rem', borderRadius: 9999, letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          Most Popular
        </div>
      )}

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9375rem', color: highlight ? '#E8921A' : '#8B7B68', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{name}</div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2.25rem', color: highlight ? '#FFFDF9' : '#0C0B09', lineHeight: 1, marginBottom: '0.5rem' }}>{price}</div>
        <div style={{ fontSize: '0.875rem', color: highlight ? 'rgba(255,253,249,0.5)' : '#8B7B68', lineHeight: 1.55 }}>{tagline}</div>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {features.map(f => (
          <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.875rem', color: highlight ? 'rgba(255,253,249,0.75)' : '#4A3F35' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8921A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M20 6L9 17l-5-5" />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <a href="#contact" className={highlight ? 'btn-amber' : 'btn-outline-dark'} style={{ width: '100%', justifyContent: 'center' }}>
        {highlight ? 'Get started' : cta}
      </a>
    </div>
  );
}
