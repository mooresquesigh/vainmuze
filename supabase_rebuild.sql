-- ═══════════════════════════════════════════════════════════════
-- VAINMUZE — FULL REBUILD FOR A BRAND-NEW SUPABASE PROJECT
-- ═══════════════════════════════════════════════════════════════
-- Paste ALL of this into Supabase → SQL Editor → New query → Run.
-- It creates everything the site needs, in one go:
--   tables, security rules, storage buckets, your artist profile and 9 songs.
-- Safe to run twice.
-- (Replaces running the three older SQL files one by one.)

-- ── 1. Tables ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.artists (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  name        text NOT NULL,
  slug        text NOT NULL UNIQUE,
  location    text,
  established text,
  bio1        text,
  bio2        text,
  bio3        text,
  genres      text[] DEFAULT '{}',
  photo_url   text,
  status      text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.songs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id   uuid NOT NULL REFERENCES public.artists(id) ON DELETE CASCADE,
  title       text NOT NULL,
  genre       text,
  duration    text,
  price       numeric NOT NULL DEFAULT 0.99,
  audio_url   text,
  preview_url text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- ── 2. Who can read / write what ──────────────────────────────
GRANT SELECT, INSERT, UPDATE, DELETE ON public.artists TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.songs   TO authenticated;
GRANT SELECT ON public.artists TO anon;
GRANT SELECT ON public.songs   TO anon;

ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.songs   ENABLE ROW LEVEL SECURITY;

-- Artists
DROP POLICY IF EXISTS "Public can view approved artists" ON public.artists;
DROP POLICY IF EXISTS "Artist can view own profile"      ON public.artists;
DROP POLICY IF EXISTS "Artist can update own profile"    ON public.artists;
DROP POLICY IF EXISTS "Artist can insert own profile"    ON public.artists;
DROP POLICY IF EXISTS "Admin can view all artists"       ON public.artists;
DROP POLICY IF EXISTS "Admin can update all artists"     ON public.artists;
DROP POLICY IF EXISTS "Admin can delete artists"         ON public.artists;

CREATE POLICY "Public can view approved artists" ON public.artists FOR SELECT USING (status = 'approved');
CREATE POLICY "Artist can view own profile"      ON public.artists FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Artist can update own profile"    ON public.artists FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Artist can insert own profile"    ON public.artists FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admin can view all artists"   ON public.artists FOR SELECT USING (auth.jwt() ->> 'email' = 'mooresquesigh@gmail.com');
CREATE POLICY "Admin can update all artists" ON public.artists FOR UPDATE USING (auth.jwt() ->> 'email' = 'mooresquesigh@gmail.com');
CREATE POLICY "Admin can delete artists"     ON public.artists FOR DELETE USING (auth.jwt() ->> 'email' = 'mooresquesigh@gmail.com');

-- Songs
DROP POLICY IF EXISTS "Public can view songs of approved artists" ON public.songs;
DROP POLICY IF EXISTS "Artist can view own songs"   ON public.songs;
DROP POLICY IF EXISTS "Artist can insert own songs" ON public.songs;
DROP POLICY IF EXISTS "Artist can update own songs" ON public.songs;
DROP POLICY IF EXISTS "Artist can delete own songs" ON public.songs;
DROP POLICY IF EXISTS "Admin can view all songs"    ON public.songs;
DROP POLICY IF EXISTS "Admin can update all songs"  ON public.songs;
DROP POLICY IF EXISTS "Admin can delete all songs"  ON public.songs;

CREATE POLICY "Public can view songs of approved artists" ON public.songs FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.artists a WHERE a.id = songs.artist_id AND a.status = 'approved'));
CREATE POLICY "Artist can view own songs" ON public.songs FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.artists a WHERE a.id = songs.artist_id AND a.user_id = auth.uid()));
CREATE POLICY "Artist can insert own songs" ON public.songs FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM public.artists a WHERE a.id = songs.artist_id AND a.user_id = auth.uid()));
CREATE POLICY "Artist can update own songs" ON public.songs FOR UPDATE
  USING (EXISTS (SELECT 1 FROM public.artists a WHERE a.id = songs.artist_id AND a.user_id = auth.uid()));
CREATE POLICY "Artist can delete own songs" ON public.songs FOR DELETE
  USING (EXISTS (SELECT 1 FROM public.artists a WHERE a.id = songs.artist_id AND a.user_id = auth.uid()));
CREATE POLICY "Admin can view all songs"   ON public.songs FOR SELECT USING (auth.jwt() ->> 'email' = 'mooresquesigh@gmail.com');
CREATE POLICY "Admin can update all songs" ON public.songs FOR UPDATE USING (auth.jwt() ->> 'email' = 'mooresquesigh@gmail.com');
CREATE POLICY "Admin can delete all songs" ON public.songs FOR DELETE USING (auth.jwt() ->> 'email' = 'mooresquesigh@gmail.com');

-- ── 3. Storage buckets (song uploads + artist photos) ────────
INSERT INTO storage.buckets (id, name, public) VALUES ('audio', 'audio', true)                 ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('artist-photos', 'artist-photos', true) ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Anyone can listen to audio"    ON storage.objects;
DROP POLICY IF EXISTS "Artists can upload audio"      ON storage.objects;
DROP POLICY IF EXISTS "Artists can update own audio"  ON storage.objects;
DROP POLICY IF EXISTS "Artists can delete own audio"  ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view artist photos" ON storage.objects;
DROP POLICY IF EXISTS "Artists can upload own photo"  ON storage.objects;
DROP POLICY IF EXISTS "Artists can update own photo"  ON storage.objects;

CREATE POLICY "Anyone can listen to audio"    ON storage.objects FOR SELECT USING (bucket_id = 'audio');
CREATE POLICY "Artists can upload audio"      ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'audio' AND auth.role() = 'authenticated');
CREATE POLICY "Artists can update own audio"  ON storage.objects FOR UPDATE USING (bucket_id = 'audio' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Artists can delete own audio"  ON storage.objects FOR DELETE USING (bucket_id = 'audio' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Anyone can view artist photos" ON storage.objects FOR SELECT USING (bucket_id = 'artist-photos');
CREATE POLICY "Artists can upload own photo"  ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'artist-photos' AND auth.role() = 'authenticated');
CREATE POLICY "Artists can update own photo"  ON storage.objects FOR UPDATE USING (bucket_id = 'artist-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- ── 4. Your artist profile ───────────────────────────────────
INSERT INTO public.artists (name, slug, location, established, bio1, bio2, bio3, genres, photo_url, status)
VALUES (
  'VainMuze', 'vainmuze', 'Portland, Oregon', '2004',
  'A Portland songwriter and producer, rooted in the beautiful Pacific Northwest. For two decades I have been writing songs that do not apologize.',
  'Hip hop that bleeds truth. Blues that aches. Indie anthems for the ones who will not give up. Cinematic pop for moments that deserve a score.',
  'VainMuze started as an artist name. Now it is becoming a platform where independent voices sell their music directly, without gatekeepers.',
  ARRAY['Hip Hop', 'Blues', 'Indie', 'Cinematic Pop'],
  '/VainMuze_avatar.png',
  'approved'
)
ON CONFLICT (slug) DO NOTHING;

-- ── 5. Your 9 songs (the audio files already live in the site's public folder) ──
INSERT INTO public.songs (artist_id, title, genre, duration, price, audio_url, preview_url)
SELECT a.id, s.title, s.genre, s.duration, 1.15, s.audio_url, s.audio_url
FROM public.artists a,
(VALUES
  ('America',                'Hip Hop',   '3:45', '/America.wav'),
  ('Human Tragedy',          'Indie',     '4:00', '/Human Tragedy.wav'),
  ('My Shadow and I',        'Blues',     '3:30', '/My Shadow and I.wav'),
  ('Crying',                 'Indie Pop', '3:30', '/Crying.wav'),
  ('Falling',                'Indie',     '3:30', '/Falling.wav'),
  ('I Pray for You',         'Indie',     '3:30', '/I Pray for You.wav'),
  ('Maybe in the Next Hour', 'Blues',     '3:30', '/Maybe in the Next Hour.wav'),
  ('My Life',                'Indie',     '3:30', '/My Life.wav'),
  ('Pretty for Me',          'Blues',     '3:30', '/Pretty for Me.wav')
) AS s(title, genre, duration, audio_url)
WHERE a.slug = 'vainmuze'
  AND NOT EXISTS (SELECT 1 FROM public.songs x WHERE x.artist_id = a.id AND x.title = s.title);

-- ── 6. Link the profile to your login ────────────────────────
-- Only does something once you've created your user under
-- Authentication → Users. If you run this file before that, just run
-- these two lines again afterwards.
UPDATE public.artists
   SET user_id = (SELECT id FROM auth.users WHERE email = 'mooresquesigh@gmail.com' LIMIT 1)
 WHERE slug = 'vainmuze'
   AND EXISTS (SELECT 1 FROM auth.users WHERE email = 'mooresquesigh@gmail.com');

-- Check: you should see "VainMuze | 9"
SELECT a.name, count(s.id) AS songs FROM public.artists a LEFT JOIN public.songs s ON s.artist_id = a.id GROUP BY a.name;
