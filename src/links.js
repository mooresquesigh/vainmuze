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
  'walk-into-the-storm': 'https://open.spotify.com/album/3hGwfG9MfpvLVAlYEsqOiG',
  'my-life': 'https://open.spotify.com/album/06ygcjB9G9WPjeFJzKMdAq',
  animal: 'https://open.spotify.com/album/1FoOQuJLFwjvbwF6m38nNG',
  'slow-slow': 'https://open.spotify.com/album/1W2I8rzbNkfvIaPI3ceoAr',
  crying: 'https://open.spotify.com/album/1dgqfusDkCdbL0Y3HNqtaT',
  'lift-me-higher': 'https://open.spotify.com/album/1kXew4Cy1Yw8dhgmoxPtxT',
  'walking-in-colors': 'https://open.spotify.com/album/23TbxRwgXQhbu0q8p5qmBd',
  'i-wont-give-up': 'https://open.spotify.com/album/2P9E1hV7gDDKR4CTnRBelm',
  morocco: 'https://open.spotify.com/album/2aFZKnTeRGHfpmyNFjKFGl',
  hurricane: 'https://open.spotify.com/album/2eeiw2ucSO6xG3P25H0ClW',
  'baby-baby': 'https://open.spotify.com/track/7n4zzUzbhlnpOMST4vcqMs',
  'you-left-me-for-dead': 'https://open.spotify.com/track/7EYsbTZrwKAvUaEn2lHgQf',
  static: 'https://open.spotify.com/track/4QQOy2GhgN6jyTwdaexg72',
  'din-dan-do': 'https://open.spotify.com/track/39WdTdlHRGWHCAs2BPIxFL',
  gravedigger: 'https://open.spotify.com/track/47OKf1wfjCmQTJPXFlBcyj',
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

export const LATEST = {
  title: 'Walk Into the Storm',
  link: '/walk-into-the-storm',
  cover: 'https://i.scdn.co/image/ab67616d00001e02617e250fb2a0a53a575a06e1',
}
