import { useState, useEffect } from 'react';

const PASSWORD = 'bdigital2024';

const TABS = ['Today', 'All Leads', 'Hot Leads', 'Stats', 'Social Media'] as const;
type Tab = typeof TABS[number];

/* ─── Types ─── */
interface Lead {
  id: string;
  business_name: string;
  owner_name?: string;
  industry?: string;
  city_area?: string;
  phone?: string;
  email?: string;
  score?: number;
  status: string;
  whatsapp_draft?: string;
  email_draft?: string;
  created_at: string;
}

interface DailyStats {
  date: string;
  leads_found: number;
  emails_sent: number;
  whatsapp_queued: number;
  replies_received: number;
  hot_leads: number;
}

interface SocialPost {
  id: string;
  platform: string;
  caption: string;
  posted: boolean;
  created_at: string;
}

/* ─── Supabase fetch helpers ─── */
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

async function supabase<T>(table: string, params = ''): Promise<T[]> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return [];
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${params}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' },
  });
  if (!res.ok) return [];
  return res.json();
}

async function patchLead(id: string, patch: Partial<Lead>) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${id}`, {
    method: 'PATCH',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(patch),
  });
}

async function patchSocialPost(id: string, posted: boolean) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  await fetch(`${SUPABASE_URL}/rest/v1/social_posts?id=eq.${id}`, {
    method: 'PATCH',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ posted }),
  });
}

const statusColor: Record<string, string> = {
  new: '#8B7B68',
  researched: '#E8921A',
  emailed: '#3B82F6',
  whatsapp_queued: '#8B5CF6',
  replied: '#10B981',
  quoted: '#F59E0B',
  client: '#22C55E',
  no_response: '#6B7280',
};

/* ─── Component ─── */
export function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [tab, setTab] = useState<Tab>('Today');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<DailyStats[]>([]);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!authed) return;
    setLoading(true);
    Promise.all([
      supabase<Lead>('leads', 'order=created_at.desc&limit=200'),
      supabase<DailyStats>('daily_stats', 'order=date.desc&limit=30'),
      supabase<SocialPost>('social_posts', 'order=created_at.desc&limit=50'),
    ]).then(([l, s, sp]) => {
      setLeads(l);
      setStats(s);
      setSocialPosts(sp);
      setLoading(false);
    });
  }, [authed]);

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: '#0C0B09', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
        <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '2.5rem', width: '100%', maxWidth: 380, textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #E8921A, #FFC85E)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 28, color: '#fff' }}>B</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#FFFDF9', marginBottom: '0.5rem' }}>B Digital</h1>
          <p style={{ color: 'rgba(255,253,249,0.4)', fontSize: '0.875rem', marginBottom: '2rem' }}>Admin Dashboard</p>
          <input
            type="password"
            placeholder="Enter password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && pw === PASSWORD && setAuthed(true)}
            style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '0.875rem 1rem', fontSize: '0.9375rem', color: '#FFFDF9', fontFamily: 'Inter, sans-serif', outline: 'none', marginBottom: '0.75rem', boxSizing: 'border-box' }}
          />
          <button onClick={() => pw === PASSWORD && setAuthed(true)}
            style={{ width: '100%', background: 'linear-gradient(135deg, #E8921A, #F5A835)', border: 'none', borderRadius: 12, padding: '0.875rem', fontSize: '0.9375rem', fontWeight: 600, color: '#fff', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    );
  }

  const todayLeads = leads.filter(l => l.created_at.startsWith(today));
  const waQueue = leads.filter(l => l.status === 'whatsapp_queued' && l.created_at.startsWith(today));
  const hotLeads = leads.filter(l => ['replied', 'quoted'].includes(l.status));
  const todayStats = stats.find(s => s.date === today);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0C0B09', fontFamily: 'Inter, sans-serif' }}>
      {/* Top bar */}
      <div style={{ background: '#1C1915', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #E8921A, #FFC85E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: '#fff' }}>B</div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9375rem', color: '#FFFDF9' }}>B Digital — Command Center</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,253,249,0.35)' }}>{new Date().toLocaleDateString('en-NA', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
          </div>
        </div>
        <a href="/" style={{ fontSize: '0.8125rem', color: 'rgba(255,253,249,0.4)', textDecoration: 'none' }}>← Back to site</a>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '0 1.5rem', display: 'flex', gap: '0.25rem', overflowX: 'auto' }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: '0.875rem 1.25rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: tab === t ? 600 : 400, color: tab === t ? '#E8921A' : 'rgba(255,253,249,0.45)', borderBottom: tab === t ? '2px solid #E8921A' : '2px solid transparent', transition: 'all 0.2s', whiteSpace: 'nowrap', fontFamily: 'Inter, sans-serif' }}
          >{t}</button>
        ))}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,253,249,0.4)', fontSize: '0.9375rem' }}>Loading…</div>
      )}

      {!loading && (
        <div style={{ padding: '1.5rem', maxWidth: 1200, margin: '0 auto' }}>
          {/* ── TODAY ── */}
          {tab === 'Today' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Stat cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
                {[
                  { label: 'Leads found', value: todayStats?.leads_found ?? todayLeads.length },
                  { label: 'Emails sent', value: todayStats?.emails_sent ?? 0 },
                  { label: 'WA queued', value: todayStats?.whatsapp_queued ?? waQueue.length },
                  { label: 'Replies', value: todayStats?.replies_received ?? 0 },
                  { label: 'Hot leads', value: hotLeads.length },
                ].map(c => (
                  <div key={c.label} style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '1.25rem' }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#FFFDF9', lineHeight: 1 }}>{c.value}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'rgba(255,253,249,0.4)', marginTop: 4 }}>{c.label}</div>
                  </div>
                ))}
              </div>

              {/* WhatsApp queue */}
              <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.0625rem', color: '#FFFDF9', marginBottom: '1rem' }}>
                  📱 WhatsApp Queue ({waQueue.length})
                </h3>
                {waQueue.length === 0 ? (
                  <p style={{ color: 'rgba(255,253,249,0.35)', fontSize: '0.875rem' }}>No messages queued for today. The agent runs at 11am.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {waQueue.map(l => (
                      <div key={l.id} style={{ background: '#2A2520', borderRadius: 12, padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#FFFDF9', marginBottom: 4 }}>{l.business_name}</div>
                          <div style={{ fontSize: '0.8125rem', color: '#25D366', marginBottom: 8 }}>{l.phone}</div>
                          <div style={{ fontSize: '0.875rem', color: 'rgba(255,253,249,0.55)', lineHeight: 1.6 }}>{l.whatsapp_draft}</div>
                        </div>
                        <button onClick={() => copyText(l.whatsapp_draft ?? '', l.id)}
                          style={{ flexShrink: 0, background: copied === l.id ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '0.5rem 0.875rem', fontSize: '0.8125rem', color: copied === l.id ? '#22C55E' : 'rgba(255,253,249,0.6)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap' }}
                        >
                          {copied === l.id ? '✓ Copied' : 'Copy'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── ALL LEADS ── */}
          {tab === 'All Leads' && (
            <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    {['Business', 'Industry', 'Area', 'Score', 'Status', 'Date'].map(h => (
                      <th key={h} style={{ padding: '0.875rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,253,249,0.35)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leads.map(l => (
                    <tr key={l.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '0.875rem 1rem', fontWeight: 500, color: '#FFFDF9', fontSize: '0.875rem' }}>{l.business_name}</td>
                      <td style={{ padding: '0.875rem 1rem', color: 'rgba(255,253,249,0.5)', fontSize: '0.8125rem' }}>{l.industry ?? '—'}</td>
                      <td style={{ padding: '0.875rem 1rem', color: 'rgba(255,253,249,0.5)', fontSize: '0.8125rem' }}>{l.city_area ?? '—'}</td>
                      <td style={{ padding: '0.875rem 1rem', fontSize: '0.875rem', color: l.score && l.score >= 4 ? '#E8921A' : 'rgba(255,253,249,0.5)' }}>{l.score ? `${l.score}/5` : '—'}</td>
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <span style={{ background: `${statusColor[l.status] ?? '#6B7280'}22`, color: statusColor[l.status] ?? '#6B7280', fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.625rem', borderRadius: 6, textTransform: 'capitalize' }}>
                          {l.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td style={{ padding: '0.875rem 1rem', color: 'rgba(255,253,249,0.35)', fontSize: '0.8125rem' }}>{new Date(l.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {leads.length === 0 && (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,253,249,0.3)', fontSize: '0.875rem' }}>No leads yet. The Prospector runs at 9am on weekdays.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* ── HOT LEADS ── */}
          {tab === 'Hot Leads' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {hotLeads.length === 0 ? (
                <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '3rem', textAlign: 'center', color: 'rgba(255,253,249,0.35)', fontSize: '0.9375rem' }}>
                  No hot leads yet. They appear here when someone replies to your outreach.
                </div>
              ) : hotLeads.map(l => (
                <div key={l.id} style={{ background: '#1C1915', border: '1.5px solid rgba(232,146,26,0.2)', borderRadius: 16, padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.125rem', color: '#FFFDF9' }}>{l.business_name}</div>
                      <div style={{ fontSize: '0.8125rem', color: 'rgba(255,253,249,0.45)', marginTop: 2 }}>{l.industry} · {l.city_area}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {l.phone && <a href={`https://wa.me/${l.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: 8, padding: '0.5rem 0.875rem', fontSize: '0.8125rem', color: '#25D366', fontWeight: 600, textDecoration: 'none' }}>
                        📱 WhatsApp
                      </a>}
                      {l.email && <a href={`mailto:${l.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', background: 'rgba(232,146,26,0.12)', border: '1px solid rgba(232,146,26,0.2)', borderRadius: 8, padding: '0.5rem 0.875rem', fontSize: '0.8125rem', color: '#E8921A', fontWeight: 600, textDecoration: 'none' }}>
                        ✉️ Email
                      </a>}
                      <button onClick={() => patchLead(l.id, { status: 'quoted' })}
                        style={{ background: 'linear-gradient(135deg, #E8921A, #F5A835)', border: 'none', borderRadius: 8, padding: '0.5rem 0.875rem', fontSize: '0.8125rem', fontWeight: 600, color: '#fff', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
                      >Draft Quote</button>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'rgba(255,253,249,0.4)' }}>Score: {l.score}/5 · {l.email ?? 'No email'} · {l.phone ?? 'No phone'}</div>
                </div>
              ))}
            </div>
          )}

          {/* ── STATS ── */}
          {tab === 'Stats' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
                {[
                  { label: 'Total leads', value: leads.length },
                  { label: 'Emails sent', value: stats.reduce((a, s) => a + (s.emails_sent ?? 0), 0) },
                  { label: 'WA sent', value: stats.reduce((a, s) => a + (s.whatsapp_queued ?? 0), 0) },
                  { label: 'Replies', value: stats.reduce((a, s) => a + (s.replies_received ?? 0), 0) },
                  { label: 'Hot leads', value: hotLeads.length },
                ].map(c => (
                  <div key={c.label} style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '1.25rem' }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8921A', lineHeight: 1 }}>{c.value}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'rgba(255,253,249,0.4)', marginTop: 4 }}>{c.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#FFFDF9', marginBottom: '1.25rem' }}>Daily Activity (last 14 days)</h3>
                {stats.length === 0 ? (
                  <p style={{ color: 'rgba(255,253,249,0.3)', fontSize: '0.875rem' }}>No stats yet. Data populates once agents start running.</p>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', minWidth: 480, height: 160 }}>
                      {stats.slice(0, 14).reverse().map(s => {
                        const max = Math.max(...stats.map(x => x.leads_found ?? 0), 1);
                        const h = Math.round(((s.leads_found ?? 0) / max) * 120);
                        return (
                          <div key={s.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                            <div style={{ width: '100%', height: h, background: 'linear-gradient(180deg, #E8921A, rgba(232,146,26,0.3))', borderRadius: '4px 4px 0 0', minHeight: 4 }} title={`Leads: ${s.leads_found}`} />
                            <div style={{ fontSize: '0.625rem', color: 'rgba(255,253,249,0.3)', transform: 'rotate(-45deg)', transformOrigin: 'top left', whiteSpace: 'nowrap', marginTop: 4 }}>
                              {new Date(s.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── SOCIAL MEDIA ── */}
          {tab === 'Social Media' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {socialPosts.length === 0 ? (
                <div style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '3rem', textAlign: 'center', color: 'rgba(255,253,249,0.35)', fontSize: '0.9375rem' }}>
                  No posts yet. The Social Media Creator runs Tue/Thu/Sat at 8am.
                </div>
              ) : socialPosts.map(post => (
                <div key={post.id} style={{ background: '#1C1915', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.875rem' }}>
                    <span style={{ background: 'rgba(232,146,26,0.12)', border: '1px solid rgba(232,146,26,0.2)', borderRadius: 8, padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: 600, color: '#E8921A', textTransform: 'capitalize' }}>{post.platform}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.8125rem', color: 'rgba(255,253,249,0.35)' }}>{new Date(post.created_at).toLocaleDateString()}</span>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input type="checkbox" checked={post.posted} onChange={e => { patchSocialPost(post.id, e.target.checked); setSocialPosts(sp => sp.map(p => p.id === post.id ? { ...p, posted: e.target.checked } : p)); }} style={{ width: 16, height: 16, accentColor: '#E8921A', cursor: 'pointer' }} />
                        <span style={{ fontSize: '0.8125rem', color: post.posted ? '#22C55E' : 'rgba(255,253,249,0.4)', fontWeight: 500 }}>{post.posted ? 'Posted ✓' : 'Not posted'}</span>
                      </label>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.9375rem', color: 'rgba(255,253,249,0.65)', lineHeight: 1.7, marginBottom: '1rem' }}>{post.caption}</p>
                  <button onClick={() => copyText(post.caption, post.id)}
                    style={{ background: copied === post.id ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '0.5rem 1rem', fontSize: '0.8125rem', color: copied === post.id ? '#22C55E' : 'rgba(255,253,249,0.55)', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
                  >{copied === post.id ? '✓ Copied' : 'Copy caption'}</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
