// Keeps the free Supabase project awake.
// Supabase pauses free projects after a week with no activity, and a paused
// project can end up deleted. Vercel runs this once a day (see "crons" in
// vercel.json); it just reads one row so Supabase sees the project in use.

export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return res.status(500).json({ ok: false, error: 'Supabase env vars missing' })

  try {
    const r = await fetch(`${url}/rest/v1/artists?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() })
  } catch (err) {
    res.status(502).json({ ok: false, error: err.message })
  }
}
