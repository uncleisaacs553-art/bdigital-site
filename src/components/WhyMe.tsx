import { useReveal } from '../hooks/useReveal';

const REASONS = [
  {
    icon: '🎯',
    title: 'You deal with me directly',
    copy: 'No account managers, no juniors. I handle everything from design to delivery myself — your project gets my full attention.',
  },
  {
    icon: '⚡',
    title: 'Fast turnaround',
    copy: 'First draft in 48 hours, full website in 5–7 days. I move quickly because I know your time matters.',
  },
  {
    icon: '🇳🇦',
    title: 'I know the Namibian market',
    copy: "I'm based in Windhoek. I understand what local customers respond to and what makes Namibian businesses stand out.",
  },
  {
    icon: '💬',
    title: 'No jargon, no surprises',
    copy: 'Plain English updates throughout. You always know what\'s happening, what it costs, and what to expect next.',
  },
];

export function WhyMe() {
  const { ref, visible } = useReveal();

  return (
    <section style={{ background: '#0C0B09', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* Left: text */}
          <div ref={ref} className={visible ? 'reveal' : ''}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E8921A', marginBottom: '0.75rem' }}>Why B Digital</p>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', lineHeight: 1.12, letterSpacing: '-0.02em', color: '#FFFDF9', marginBottom: '1.25rem' }}>
              The same results as a big agency,{' '}
              <span className="text-amber-gradient">at a fraction of the price.</span>
            </h2>
            <p style={{ color: 'rgba(255,253,249,0.55)', lineHeight: 1.75, fontSize: '1.0625rem', marginBottom: '2.5rem' }}>
              I started B Digital because I saw how much Windhoek businesses were being overcharged for basic digital work.
              You deserve a proper online presence without paying big-city agency fees.
            </p>
            <a href="https://wa.me/264814794693" target="_blank" rel="noopener noreferrer" className="btn-amber">
              Let's talk about your business
            </a>
          </div>

          {/* Right: reason cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {REASONS.map((r, i) => (
              <ReasonCard key={r.title} {...r} delay={i * 100} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function ReasonCard({ icon, title, copy, delay }: { icon: string; title: string; copy: string; delay: number }) {
  const { ref, visible } = useReveal();

  return (
    <div ref={ref} className={visible ? 'reveal' : ''}
      style={{
        animationDelay: `${delay}ms`,
        background: '#1C1915',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        padding: '1.25rem 1.5rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-start',
      }}
    >
      <span style={{ fontSize: '1.5rem', lineHeight: 1, flexShrink: 0, marginTop: 2 }}>{icon}</span>
      <div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#FFFDF9', marginBottom: '0.375rem' }}>{title}</div>
        <div style={{ fontSize: '0.875rem', color: 'rgba(255,253,249,0.5)', lineHeight: 1.65 }}>{copy}</div>
      </div>
    </div>
  );
}
