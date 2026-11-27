-- VainMuze genres: no more Hip Hop.
-- Paste into Supabase → SQL Editor → New query → Run.

-- Your artist profile genres
UPDATE public.artists
   SET genres = ARRAY['Dark Pop', 'Cinematic Pop', 'Pop', 'Blues', 'Blues Folk', 'Instrumental']
 WHERE slug = 'vainmuze';

-- America was labelled Hip Hop in the store → now Dark Pop (change the word if you prefer)
UPDATE public.songs SET genre = 'Dark Pop' WHERE title = 'America';

-- Check
SELECT genres FROM public.artists WHERE slug = 'vainmuze';
SELECT title, genre FROM public.songs ORDER BY title;
