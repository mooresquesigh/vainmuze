// ═══════════════════════════════════════════════════════
// SHORT LINKS  —  vainmuze.vercel.app/<name>
// ═══════════════════════════════════════════════════════
//
// Each line below becomes a short link that jumps straight to that page.
//   spotify: '...'   →   vainmuze.vercel.app/spotify
// (Songs live further down in SONG PAGES.)
// Names: lowercase letters, numbers and dashes only (no spaces).
// Don't use a name the site already uses: store, about, artists, artist,
// dashboard, admin, success, cancel, listen.

export const LINKS = {
  spotify: 'https://open.spotify.com/artist/3t80O1ANl1pRs9crfgsshB',
  youtube: 'https://www.youtube.com/@VainMuze',
  tiktok: 'https://www.tiktok.com/@vainmuze1',
}

// ═══════════════════════════════════════════════════════
// SONG PAGES  —  vainmuze.vercel.app/<song>
// ═══════════════════════════════════════════════════════
//
// Each song gets its own landing page: cover, a player, and buttons.
// Only title + spotify are needed. Optional extras (add the line if you have it):
//   youtube: 'https://youtu.be/XXXXXXX',          → "Watch the video" button
//   apple:   'https://music.apple.com/...',       → "Apple Music" button
//   tagline: 'One short line about the song',     → shown under the title
// A "Buy" button appears by itself when the song is in the store (same title).
// To add a song: copy a block, change the name (lowercase-with-dashes) and the details.

export const SONGS = {
  'walk-into-the-storm': {
    title: 'Walk Into the Storm',
    spotify: 'https://open.spotify.com/album/3hGwfG9MfpvLVAlYEsqOiG',
    cover: 'https://i.scdn.co/image/ab67616d0000b273617e250fb2a0a53a575a06e1',
  },
  'my-life': {
    title: 'My Life',
    spotify: 'https://open.spotify.com/album/06ygcjB9G9WPjeFJzKMdAq',
    cover: 'https://i.scdn.co/image/ab67616d0000b273b644c52758998b49fe55e8b8',
  },
  animal: {
    title: 'Animal',
    spotify: 'https://open.spotify.com/album/1FoOQuJLFwjvbwF6m38nNG',
    cover: 'https://i.scdn.co/image/ab67616d0000b273272c7474f79f2ee98c2a7bd4',
  },
  'slow-slow': {
    title: 'Slow Slow',
    spotify: 'https://open.spotify.com/album/1W2I8rzbNkfvIaPI3ceoAr',
    cover: 'https://i.scdn.co/image/ab67616d0000b273484be3da5ce1650e901c8ec1',
  },
  crying: {
    title: 'She Came to Me, Crying.',
    spotify: 'https://open.spotify.com/album/1dgqfusDkCdbL0Y3HNqtaT',
    cover: 'https://i.scdn.co/image/ab67616d0000b273313aac8851851cf18431e8f8',
  },
  'lift-me-higher': {
    title: 'Lift Me Higher',
    spotify: 'https://open.spotify.com/album/1kXew4Cy1Yw8dhgmoxPtxT',
    cover: 'https://i.scdn.co/image/ab67616d0000b27339b30c768b2199006cf4a426',
  },
  'walking-in-colors': {
    title: 'Walking in Colors',
    spotify: 'https://open.spotify.com/album/23TbxRwgXQhbu0q8p5qmBd',
    cover: 'https://i.scdn.co/image/ab67616d0000b273e6c9a2ea47151cb97943ddb4',
  },
  'i-wont-give-up': {
    title: 'I Won\'t Give up',
    spotify: 'https://open.spotify.com/album/2P9E1hV7gDDKR4CTnRBelm',
    cover: 'https://i.scdn.co/image/ab67616d0000b2735c485654ec1525a301a1f0ed',
  },
  morocco: {
    title: 'Morocco',
    spotify: 'https://open.spotify.com/album/2aFZKnTeRGHfpmyNFjKFGl',
    cover: 'https://i.scdn.co/image/ab67616d0000b27306e6df853bf224efb9fdb41c',
  },
  hurricane: {
    title: 'Hurricane',
    spotify: 'https://open.spotify.com/album/2eeiw2ucSO6xG3P25H0ClW',
    cover: 'https://i.scdn.co/image/ab67616d0000b27355629f14ba4153f28f56baa4',
  },
  'baby-baby': {
    title: 'Baby Baby Do You Love Me?',
    spotify: 'https://open.spotify.com/track/7n4zzUzbhlnpOMST4vcqMs',
    cover: 'https://i.scdn.co/image/ab67616d0000b27315453329600af8f03cfb5912',
  },
  'you-left-me-for-dead': {
    title: 'You Left Me for Dead',
    spotify: 'https://open.spotify.com/track/7EYsbTZrwKAvUaEn2lHgQf',
    cover: 'https://i.scdn.co/image/ab67616d0000b2738c75f6e36cd7c36336a82697',
  },
  static: {
    title: 'Static',
    spotify: 'https://open.spotify.com/track/4QQOy2GhgN6jyTwdaexg72',
    cover: 'https://i.scdn.co/image/ab67616d0000b2735a40fbaa3a5a40d57871766e',
  },
  'din-dan-do': {
    title: 'Din Dan Do',
    spotify: 'https://open.spotify.com/track/39WdTdlHRGWHCAs2BPIxFL',
    cover: 'https://i.scdn.co/image/ab67616d0000b273d8486ca9bbb05f6e6019a7cd',
  },
  gravedigger: {
    title: 'Gravedigger',
    spotify: 'https://open.spotify.com/track/47OKf1wfjCmQTJPXFlBcyj',
    cover: 'https://i.scdn.co/image/ab67616d0000b27314a0535ff7776aabc15ba6b1',
  },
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
