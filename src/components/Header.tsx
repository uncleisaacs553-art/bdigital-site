import { useEffect, useState } from 'react';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 12);
    handle();
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      style={{
        position: 'fixed',
        inset: '0 0 auto 0',
        zIndex: 50,
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        background: scrolled ? 'rgba(12,11,9,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #E8921A 0%, #FFC85E 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: '#fff',
            boxShadow: '0 2px 12px rgba(232,146,26,0.4)',
          }}>B</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#FFFDF9', letterSpacing: '0.08em' }}>
            DIGITAL
          </span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          {NAV.map(n => (
            <a key={n.href} href={n.href} style={{ fontSize: '0.875rem', fontWeight: 500, color: 'rgba(255,253,249,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#FFFDF9')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,253,249,0.7)')}
            >{n.label}</a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a href="#contact" className="btn-amber" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
            Free quote
          </a>
          {/* Hamburger */}
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
            style={{ display: 'none', flexDirection: 'column', gap: 5, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)', borderRadius: 10, cursor: 'pointer' }}
            className="hamburger-btn"
          >
            <span style={{ width: 18, height: 1.5, background: '#FFFDF9', display: 'block', borderRadius: 2, transition: 'transform 0.25s, opacity 0.25s', transform: open ? 'rotate(45deg) translate(4.5px, 4.5px)' : 'none' }} />
            <span style={{ width: 18, height: 1.5, background: '#FFFDF9', display: 'block', borderRadius: 2, transition: 'opacity 0.25s', opacity: open ? 0 : 1 }} />
            <span style={{ width: 18, height: 1.5, background: '#FFFDF9', display: 'block', borderRadius: 2, transition: 'transform 0.25s, opacity 0.25s', transform: open ? 'rotate(-45deg) translate(4.5px, -4.5px)' : 'none' }} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', inset: '68px 0 0 0', background: '#0C0B09', zIndex: 49,
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        opacity: open ? 1 : 0,
        transform: open ? 'translateY(0)' : 'translateY(-8px)',
        pointerEvents: open ? 'auto' : 'none',
        display: 'flex', flexDirection: 'column', padding: '2rem 1.5rem', gap: '0.5rem',
      }}>
        {NAV.map((n, i) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}
            style={{ fontSize: '1.75rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#FFFDF9', textDecoration: 'none', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)', transition: 'color 0.2s', animationDelay: `${i * 60}ms` }}
          >{n.label}</a>
        ))}
        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-amber" style={{ justifyContent: 'center' }}>Get a free quote</a>
          <a href="https://wa.me/264814794693" target="_blank" rel="noopener noreferrer" className="btn-outline-light" style={{ justifyContent: 'center' }}>
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
