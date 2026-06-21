import { useReveal } from '../hooks/useReveal';

const STEPS = [
  {
    num: '01',
    title: 'We talk',
    copy: 'A quick WhatsApp call or message — you tell me about your business and what you need. I give you an honest quote within 24 hours.',
  },
  {
    num: '02',
    title: 'I build',
    copy: 'I start work and send you a first draft within 48 hours. You give feedback, I refine it until it\'s exactly right.',
  },
  {
    num: '03',
    title: 'You grow',
    copy: 'Your site goes live, your ads run, your brand looks sharp. I stay available for support and updates whenever you need.',
  },
];

export function Process() {
  const { ref, visible } = useReveal();

  return (
    <section id="process" style={{ background: '#FFFDF9', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div ref={ref} className={visible ? 'reveal' : ''} style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E8921A', marginBottom: '0.75rem' }}>How it works</p>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#0C0B09' }}>
            Three steps to a better{' '}
            <span className="text-amber-gradient">online presence.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', position: 'relative' }}>
          {STEPS.map((s, i) => (
            <StepCard key={s.num} {...s} delay={i * 120} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <a href="#contact" className="btn-amber" style={{ fontSize: '1rem', padding: '0.875rem 2.25rem' }}>
            Start the conversation
          </a>
        </div>
      </div>
    </section>
  );
}

function StepCard({ num, title, copy, delay }: { num: string; title: string; copy: string; delay: number }) {
  const { ref, visible } = useReveal();

  return (
    <div ref={ref} className={visible ? 'reveal' : ''}
      style={{
        animationDelay: `${delay}ms`,
        background: '#fff',
        border: '1px solid rgba(12,11,9,0.07)',
        borderRadius: 20,
        padding: '2rem',
        boxShadow: '0 2px 12px rgba(12,11,9,0.04)',
        position: 'relative',
      }}
    >
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '3rem', lineHeight: 1, color: 'rgba(232,146,26,0.12)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>{num}</div>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#0C0B09', marginBottom: '0.625rem' }}>{title}</h3>
      <p style={{ color: '#8B7B68', lineHeight: 1.65, fontSize: '0.9375rem' }}>{copy}</p>
    </div>
  );
}
