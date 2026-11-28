import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LINKS, SONGS, LATEST, SALES_OPEN } from './links'
import { supabase } from './supabase'

const gold = '#c8a96e'
const muted = '#a8a29a'

const page = {
  background: '#060608', color: '#f0ece4', minHeight: '100svh',
  display: 'flex', flexDirection: 'column', alignItems: 'center',
  padding: '48px 16px 40px', boxSizing: 'border-box', textAlign: 'center',
  backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(200,169,110,0.10) 0%, transparent 60%)',
}

const label = { fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: gold }

const button = (primary) => ({
  display: 'block', width: '100%', boxSizing: 'border-box', padding: '17px 20px',
  background: primary ? gold : 'transparent', color: primary ? '#060608' : gold,
  border: `1px solid ${primary ? gold : 'rgba(200,169,110,0.4)'}`,
  fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase',
  textDecoration: 'none', fontWeight: 'bold',
})

const NAMES = { spotify: 'Spotify', youtube: 'YouTube', tiktok: 'TikTok' }

// ── /spotify, /youtube, /tiktok, /<song> ─────────────────
// Shows a short "Opening…" screen so Vercel Analytics can count the visit,
// then sends the visitor on to the real link.
export function ShortLink({ name }) {
  const url = LINKS[name]
  const pretty = NAMES[name] || name

  useEffect(() => {
    const t = setTimeout(() => window.location.replace(url), 900)
    return () => clearTimeout(t)
  }, [url])

  return (
    <div style={{ ...page, justifyContent: 'center' }}>
      <p style={{ fontFamily: 'Georgia, serif', fontSize: '28px', letterSpacing: '6px', color: gold, fontWeight: 'bold', margin: '0 0 16px' }}>VAINMUZE</p>
      <p style={{ fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', color: muted, margin: '0 0 32px' }}>Opening {pretty}…</p>
      <a href={url} style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: muted }}>Tap here if nothing happens</a>
    </div>
  )
}

// ── /<song>  (song landing page) ──────────────────────────
// Cover, a Spotify player, and buttons. Every visit is counted by Vercel Analytics.
const norm = (t) => (t || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()

export function SongPage({ slug }) {
  const s = SONGS[slug]
  const [store, setStore] = useState(null)   // the matching store song, if any

  useEffect(() => {
    const before = document.title
    document.title = `${s.title} — VainMuze`
    return () => { document.title = before }
  }, [s.title])

  useEffect(() => {
    supabase.from('songs').select('title, price').then(({ data }) => {
      const t = norm(s.title)
      setStore((data || []).find(r => { const x = norm(r.title); return x && (x === t || ` ${t} `.includes(` ${x} `)) }) || null)
    })
  }, [s.title])

  const m = s.spotify.match(/open\.spotify\.com\/(album|track)\/([A-Za-z0-9]+)/)
  const embed = m && `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0`

  return (
    <div style={page}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <Link to="/listen" style={{ ...label, textDecoration: 'none', display: 'inline-block', margin: '0 0 20px', letterSpacing: '6px' }}>VainMuze</Link>

        {s.cover && (
          <img src={s.cover} alt={s.title}
            style={{ width: 'min(100%, 34svh, 340px)', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', border: '1px solid rgba(200,169,110,0.2)', margin: '0 auto 22px' }} />
        )}

        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '30px', lineHeight: 1.15, fontWeight: 'bold', margin: '0 0 6px' }}>{s.title}</h1>
        <p style={{ ...label, color: muted, margin: s.tagline ? '0 0 12px' : '0 0 20px' }}>VainMuze</p>
        {s.tagline && <p style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '16px', color: muted, margin: '0 0 28px' }}>{s.tagline}</p>}

        {embed && (
          <iframe title={`${s.title} on Spotify`} src={embed} width="100%" height="152" frameBorder="0" loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            style={{ display: 'block', borderRadius: '12px', margin: '0 0 14px' }} />
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a href={s.spotify} style={button(true)}>Listen on Spotify</a>
          {s.youtube && <a href={s.youtube} style={button(false)}>Watch the Video</a>}
          {s.apple && <a href={s.apple} style={button(false)}>Apple Music</a>}
          {SALES_OPEN && store && <Link to="/store" style={button(false)}>Buy the Song — ${Number(store.price).toFixed(2)}</Link>}
          {!s.youtube && <a href={LINKS.youtube} style={button(false)}>YouTube</a>}
        </div>

        <Link to="/listen" style={{ display: 'inline-block', marginTop: '40px', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: muted, textDecoration: 'none' }}>More from VainMuze →</Link>
      </div>
    </div>
  )
}

// ── /listen  (link-in-bio page) ───────────────────────────
export default function Listen() {
  useEffect(() => {
    const before = document.title
    document.title = 'VainMuze — Listen'
    return () => { document.title = before }
  }, [])

  return (
    <div style={page}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <img src="/VainMuze_avatar.png" alt="VainMuze"
          style={{ width: '112px', height: '112px', objectFit: 'cover', objectPosition: 'center top', borderRadius: '50%', border: `1px solid rgba(200,169,110,0.4)`, display: 'block', margin: '0 auto 20px' }} />
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '34px', letterSpacing: '6px', color: gold, fontWeight: 'bold', margin: '0 0 8px' }}>VAINMUZE</h1>
        <p style={{ ...label, color: muted, margin: '0 0 36px' }}>Songwriter — Portland, OR</p>

        {LATEST && (
          <a href={LATEST.link}
            style={{ display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left', padding: '16px', marginBottom: '28px', background: 'rgba(200,169,110,0.06)', border: '1px solid rgba(200,169,110,0.3)', textDecoration: 'none', color: '#f0ece4' }}>
            {LATEST.cover && <img src={LATEST.cover} alt="" style={{ width: '64px', height: '64px', objectFit: 'cover', flexShrink: 0 }} />}
            <div style={{ minWidth: 0 }}>
              <p style={{ ...label, margin: '0 0 6px' }}>Latest Release</p>
              <p style={{ fontFamily: 'Georgia, serif', fontSize: '20px', fontWeight: 'bold', margin: 0 }}>{LATEST.title}</p>
            </div>
            <span style={{ marginLeft: 'auto', color: gold, fontSize: '20px' }}>→</span>
          </a>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* These go through the short links so each tap shows up in Analytics */}
          <Link to="/spotify" style={button(true)}>Listen on Spotify</Link>
          <Link to="/youtube" style={button(false)}>YouTube</Link>
          <Link to="/tiktok" style={button(false)}>TikTok</Link>
          {SALES_OPEN && <Link to="/store" style={button(false)}>Buy Music — Store</Link>}
        </div>

        <Link to="/" style={{ display: 'inline-block', marginTop: '40px', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: muted, textDecoration: 'none' }}>vainmuze.vercel.app</Link>
      </div>
    </div>
  )
}
