import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const FAQS = [
  {
    q: 'How long does it take to build a website?',
    a: 'I send the first draft within 48 hours. A full 5-page website is usually ready in 5–7 business days once I have your content and logo.',
  },
  {
    q: 'Do I need to know anything about websites?',
    a: "No. I handle everything — design, development, and launch. I'll also show you how to make simple updates yourself once it's live.",
  },
  {
    q: 'What do I need to get started?',
    a: "Just a WhatsApp message or email. I'll ask you a few questions about your business and we go from there. No lengthy briefs needed.",
  },
  {
    q: 'Can you update my existing website?',
    a: "Yes — I can redesign or update most existing websites. Send me the link and I'll give you an honest assessment and quote.",
  },
  {
    q: 'How does payment work?',
    a: '50% deposit to start, 50% on completion. I accept EFT, FNB, or Bank Windhoek. No payment before you approve the final design.',
  },
  {
    q: 'What happens after the website launches?',
    a: 'All packages include free support — so if something breaks or needs updating, just WhatsApp me. Longer support periods depend on your package.',
  },
];

export function FAQ() {
  const { ref, visible } = useReveal();

  return (
    <section id="faq" style={{ background: '#0C0B09', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div ref={ref} className={visible ? 'reveal' : ''} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E8921A', marginBottom: '0.75rem' }}>FAQ</p>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#FFFDF9' }}>
            Questions you're probably{' '}
            <span className="text-amber-gradient">already thinking.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {FAQS.map((item, i) => <FAQItem key={i} {...item} delay={i * 60} />)}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a, delay }: { q: string; a: string; delay: number }) {
  const [open, setOpen] = useState(false);
  const { ref, visible } = useReveal();

  return (
    <div ref={ref} className={visible ? 'reveal' : ''}
      style={{
        animationDelay: `${delay}ms`,
        background: '#1C1915',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 14,
        overflow: 'hidden',
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '1.25rem 1.5rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: '1rem',
          color: '#FFFDF9',
          lineHeight: 1.4,
        }}
      >
        {q}
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8921A"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          style={{ flexShrink: 0, transition: 'transform 0.3s ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div style={{
        maxHeight: open ? 300 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.35s ease',
      }}>
        <p style={{ padding: '0 1.5rem 1.25rem', fontSize: '0.9375rem', color: 'rgba(255,253,249,0.55)', lineHeight: 1.7 }}>{a}</p>
      </div>
    </div>
  );
}
