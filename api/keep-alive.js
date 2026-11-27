// Keeps the free Supabase project awake.
// Supabase pauses free projects after a week with no activity, and a paused
// project can end up deleted. Vercel runs this once a day (see "crons" in
// vercel.json); it just reads one row so Supabase sees the project in use.

export default async function handler(req, res) {
  // Same public address + publishable key as src/supabase.js
  const url = 'https://mzbnqhzfnczqezmdosiq.supabase.co'
  const key = 'sb_publishable_3H6n2ZdfiSORIj3QTqiKxw_ve1MtYys'

  try {
    const r = await fetch(`${url}/rest/v1/artists?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() })
  } catch (err) {
    res.status(502).json({ ok: false, error: err.message })
  }
}
