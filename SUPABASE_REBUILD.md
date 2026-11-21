# Bringing the store back (new Supabase project)

The old Supabase project (`jjhphtvblycudqjjenqf`) is gone, so the Store stays on
"Loading tracks...". This sets up a new one. It takes about 15 minutes.
Your songs aren't lost: the 9 audio files live in this site's `public` folder,
so they come back as soon as the database is rebuilt.

## 1. Create the project (you, on supabase.com)
1. Go to supabase.com → your **Vainmuze (FREE)** org → **New project**.
2. Name: `vainmuze`. Region: **West US (Oregon)**. Pick a database password
   and save it in your password manager. You won't need it for the site.
3. Wait a minute or two until the project finishes setting up.

## 2. Build the database (one paste)
1. Left menu → **SQL Editor** → **New query**.
2. Open `supabase_rebuild.sql` from this folder, copy all of it, paste it in, click **Run**.
3. The result at the bottom should say **VainMuze | 9**.

## 3. Your login for The Backstage / Admin
1. Left menu → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Email: your usual Gmail. Choose a password. Tick **Auto Confirm User**.
3. Back in **SQL Editor**, run section 6 of `supabase_rebuild.sql` again (the
   `UPDATE public.artists ...` lines). That connects the VainMuze profile to your login.

## 4. Copy the two keys into Vercel
1. In Supabase: **Project Settings** → **API Keys** (or **Data API**). Copy:
   - the **Project URL**, which looks like `https://abcdefgh.supabase.co`
   - the **Publishable key** (`sb_publishable_...`) or, if shown, the **anon public** key.
   Both are meant to be public. Do **not** use the *secret* / *service_role* key.
2. On vercel.com → your vainmuze project → **Settings** → **Environment Variables**.
   Edit these two, or add them if they're missing, for Production, Preview and Development:
   - `VITE_SUPABASE_URL` = the Project URL
   - `VITE_SUPABASE_ANON_KEY` = the publishable/anon key
3. For running the site on your Mac, put the same two lines in the `.env.local` file
   in this folder, replacing the old ones.

## 5. Redeploy
Vercel only picks up new keys on a new deploy: **Deployments** → latest → **⋯** → **Redeploy**.
Pushing new code to GitHub also redeploys. Then open vainmuze.vercel.app/store.
The 9 tracks should load.

## 6. Keeping it awake (already built)
Free Supabase projects pause after a week with no visitors, and that's what killed
the old one. `api/keep-alive.js` plus the `crons` entry in `vercel.json` make Vercel
ping the database once a day automatically. You don't need to do anything. To check
it's running, open Vercel → your project → **Settings** → **Cron Jobs**.

## What doesn't come back
Anything uploaded through the Backstage **Upload** page, or artist photos, was stored
inside the old project and is gone. Re-upload those songs from your files through
**The Backstage → Upload** once you're logged in. Artist sign-ups other than yours
would need to sign up again.
