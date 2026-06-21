import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const SERVICES_LIST = [
  'Website Design & Development',
  'Paid Advertising (Facebook/Instagram/Google)',
  'Branding & Logo Design',
  'Growth Package (Website + Branding)',
  'Full Stack Package',
  'Something else',
];

export function Contact() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState({ name: '', business: '', email: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Send via mailto for now — replace with Resend/Supabase if desired
    const subject = encodeURIComponent(`B Digital Enquiry — ${form.business}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:brianisaacs533@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1.5px solid rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: '0.875rem 1rem',
    fontSize: '0.9375rem',
    color: '#FFFDF9',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box' as const,
  };

  return (
    <section id="contact" style={{ background: '#0C0B09', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '4rem', alignItems: 'start' }}>
        {/* Left */}
        <div ref={ref} className={visible ? 'reveal' : ''}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E8921A', marginBottom: '0.75rem' }}>Get in touch</p>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', lineHeight: 1.12, letterSpacing: '-0.02em', color: '#FFFDF9', marginBottom: '1.25rem' }}>
            Ready to get your business{' '}
            <span className="text-amber-gradient">online properly?</span>
          </h2>
          <p style={{ color: 'rgba(255,253,249,0.5)', lineHeight: 1.75, fontSize: '1rem', marginBottom: '2.5rem' }}>
            Tell me about your business and what you need — I'll come back with an honest quote within 24 hours.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <a href="https://wa.me/264814794693" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', color: '#FFFDF9', textDecoration: 'none' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>WhatsApp</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255,253,249,0.45)' }}>+264 81 479 4693</div>
              </div>
            </a>

            <a href="mailto:brianisaacs533@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', color: '#FFFDF9', textDecoration: 'none' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(232,146,26,0.12)', border: '1px solid rgba(232,146,26,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8921A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>Email</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255,253,249,0.45)' }}>brianisaacs533@gmail.com</div>
              </div>
            </a>
          </div>
        </div>

        {/* Right: Form */}
        <div className="reveal" style={{ animationDelay: '150ms' }}>
          {sent ? (
            <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '3rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.375rem', color: '#FFFDF9', marginBottom: '0.75rem' }}>Message sent!</h3>
              <p style={{ color: 'rgba(255,253,249,0.5)', fontSize: '0.9375rem', lineHeight: 1.65 }}>
                I'll get back to you within 24 hours. You can also chat directly on WhatsApp for a faster response.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,253,249,0.6)', marginBottom: '0.375rem' }}>Your name</label>
                  <input style={inputStyle} placeholder="Brian Isaacs" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    onFocus={e => (e.target.style.borderColor = '#E8921A')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,253,249,0.6)', marginBottom: '0.375rem' }}>Business name</label>
                  <input style={inputStyle} placeholder="Acme Windhoek" required value={form.business} onChange={e => setForm(f => ({ ...f, business: e.target.value }))}
                    onFocus={e => (e.target.style.borderColor = '#E8921A')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,253,249,0.6)', marginBottom: '0.375rem' }}>Email</label>
                  <input type="email" style={inputStyle} placeholder="you@example.com" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    onFocus={e => (e.target.style.borderColor = '#E8921A')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,253,249,0.6)', marginBottom: '0.375rem' }}>WhatsApp / Phone</label>
                  <input style={inputStyle} placeholder="+264 81 ..." value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    onFocus={e => (e.target.style.borderColor = '#E8921A')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,253,249,0.6)', marginBottom: '0.375rem' }}>What do you need?</label>
                <select style={{ ...inputStyle, appearance: 'none' }} value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                  onFocus={e => (e.target.style.borderColor = '#E8921A')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                >
                  <option value="" style={{ background: '#1C1915' }}>Select a service…</option>
                  {SERVICES_LIST.map(s => <option key={s} value={s} style={{ background: '#1C1915' }}>{s}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,253,249,0.6)', marginBottom: '0.375rem' }}>Tell me a bit more (optional)</label>
                <textarea rows={4} style={{ ...inputStyle, resize: 'vertical' }} placeholder="What's your business? What do you want customers to do when they find you online?" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  onFocus={e => (e.target.style.borderColor = '#E8921A')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </div>

              <button type="submit" className="btn-amber" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9375rem' }}>
                Send enquiry — free quote within 24h
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
