// ═══════════════════════════════════════════════════════
// SHORT LINKS  —  vainmuze.vercel.app/<name>
// ═══════════════════════════════════════════════════════
//
// Each line below becomes a short link on the site.
//   spotify: '...'   →   vainmuze.vercel.app/spotify
//
// To add a song, copy a line, change the name and paste the song's link, e.g.
//   static: 'https://open.spotify.com/track/XXXXXXXX',
// Names: lowercase letters, numbers and dashes only (no spaces).
// Don't use a name the site already uses: store, about, artists, artist,
// dashboard, admin, success, cancel, listen.

export const LINKS = {
  spotify: 'https://open.spotify.com/artist/3t80O1ANl1pRs9crfgsshB',
  youtube: 'https://www.youtube.com/@VainMuze',
  tiktok: 'https://www.tiktok.com/@vainmuze1',
  // songs ↓ (one line each)
}

// ═══════════════════════════════════════════════════════
// LATEST RELEASE  —  shown at the top of /listen
// ═══════════════════════════════════════════════════════
//
// Fill this in when a new song comes out. Leave it as null to hide the box.
//   export const LATEST = {
//     title: 'Song Title',
//     link: 'https://open.spotify.com/track/XXXXXXXX',
//     cover: '/song-cover.png',   // optional: put the image in the public folder
//   }

export const LATEST = null
