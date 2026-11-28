// Turn to true only when Stripe is in live mode AND buyers get their download.
export const SALES_OPEN = false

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
  'i-dont-wanna-fake-it': {
    title: 'I Don\'t Wanna Fake It',
    spotify: 'https://open.spotify.com/album/7BmJNgGrrzrx41VTzfK1hQ',
    cover: 'https://i.scdn.co/image/ab67616d0000b273d50ea4af2772ad8e7dc870f2',
  },
  'show-me-today': {
    title: 'Show Me Today',
    spotify: 'https://open.spotify.com/album/79287IsZEl4rcqOu2sVfxl',
    cover: 'https://i.scdn.co/image/ab67616d0000b273e83f0991eecbf277638dfd2f',
  },
  'merry-christmas': {
    title: 'Merry Christmas',
    spotify: 'https://open.spotify.com/album/6i9dqJ11zxDByjDJm2ze9k',
    cover: 'https://i.scdn.co/image/ab67616d0000b273796dedbb1226be6818ed9330',
  },
  'i-call-babe': {
    title: 'I Call, babe',
    spotify: 'https://open.spotify.com/album/3seKb0IGavMpbn4QPkEZTE',
    cover: 'https://i.scdn.co/image/ab67616d0000b2739a9f38bc13431e1143764e60',
  },
  'your-voice': {
    title: 'Your Voice',
    spotify: 'https://open.spotify.com/album/3PKbh2grH2iWr9Al5KV0QB',
    cover: 'https://i.scdn.co/image/ab67616d0000b2731a87dbf56e88f65dc53c392e',
  },
  'not-from-eden': {
    title: 'Not From Eden',
    spotify: 'https://open.spotify.com/album/65SWybDF6hkN85Ek3nlDWR',
    cover: 'https://i.scdn.co/image/ab67616d0000b273571b4100ab224eb079a55ca6',
  },
  'they-knock-at-my-door': {
    title: 'They Knock at My Door',
    spotify: 'https://open.spotify.com/album/5ClGTt5cKma2Zv7WruK8hK',
    cover: 'https://i.scdn.co/image/ab67616d0000b27353324406ae07926904588c23',
  },
  'if-you-think': {
    title: 'If You Think',
    spotify: 'https://open.spotify.com/album/7DZBuRd9vVUU44CMYaygKe',
    cover: 'https://i.scdn.co/image/ab67616d0000b273bdb0211cac0db0d9689f71cf',
  },
  'tell-me-do-you-love-me': {
    title: 'Tell Me Do You Love Me?',
    spotify: 'https://open.spotify.com/album/6xrT4snhJLZzIQx8f4UHlx',
    cover: 'https://i.scdn.co/image/ab67616d0000b273fc005c903f26f6ffb334aa3f',
  },
  'strong-believer': {
    title: 'Strong Believer',
    spotify: 'https://open.spotify.com/album/6O6Pxo6MzL0n8QKLNJuiur',
    cover: 'https://i.scdn.co/image/ab67616d0000b2735379574eed177e071180be7c',
  },
  'the-way-i-am': {
    title: 'The Way I Am',
    spotify: 'https://open.spotify.com/album/65kf5H8x7jj7XcG3StAsQr',
    cover: 'https://i.scdn.co/image/ab67616d0000b273cff0d5735225da6ddda3251f',
  },
  'tell-me-now': {
    title: 'Tell Me Now',
    spotify: 'https://open.spotify.com/album/3xUOqa0GE4XJ6bJMww60iB',
    cover: 'https://i.scdn.co/image/ab67616d0000b27358adf5fd25ea8fa06bfa1ace',
  },
  'queen-of-the-south': {
    title: 'Queen of the South',
    spotify: 'https://open.spotify.com/album/3U0d8B4WrVDuM07oD3gfM1',
    cover: 'https://i.scdn.co/image/ab67616d0000b2734774ea1cadbea4cdb57c9395',
  },
  'as-the-heart-falls': {
    title: 'As the Heart Falls',
    spotify: 'https://open.spotify.com/album/36vQqKMVOc8p3TBdcnggOa',
    cover: 'https://i.scdn.co/image/ab67616d0000b273ed45e52f7c3e6be882b9fc91',
  },
  'when-i-saw-you': {
    title: 'When I Saw You',
    spotify: 'https://open.spotify.com/album/3LV6I5ZscrB5xHNsBGgU8v',
    cover: 'https://i.scdn.co/image/ab67616d0000b2735671e876d839acf6b72d6c0b',
  },
  'under-the-moon': {
    title: 'Under the Moon',
    spotify: 'https://open.spotify.com/album/57RWCsCPtxMO8dUb5vGmXf',
    cover: 'https://i.scdn.co/image/ab67616d0000b273c1ffd964cd4f696338e3dc04',
  },
  heartless: {
    title: 'Heartless',
    spotify: 'https://open.spotify.com/album/5U8JPawwSermqefq1oQzzc',
    cover: 'https://i.scdn.co/image/ab67616d0000b273d88a8d8a45f7949df2bef1c2',
  },
  'shes-heartless': {
    title: 'She\'s Heartless',
    spotify: 'https://open.spotify.com/album/6oNwut5dKqXocJZtP43ely',
    cover: 'https://i.scdn.co/image/ab67616d0000b27383468081f4eec73df6c07271',
  },
  shanghaied: {
    title: 'Shanghaied',
    spotify: 'https://open.spotify.com/album/4yY9uUgPrUum2Ih4jDouxB',
    cover: 'https://i.scdn.co/image/ab67616d0000b27365299ec256df83cdc9d2197a',
  },
  'snake-charmer': {
    title: 'Snake Charmer',
    spotify: 'https://open.spotify.com/album/4d3shfZGCCeB2dgD9SaAad',
    cover: 'https://i.scdn.co/image/ab67616d0000b27369c32f661a2f1e87b611836a',
  },
  'gypsy-woman': {
    title: 'Gypsy Woman',
    spotify: 'https://open.spotify.com/album/33YkVqWXkdj4QknFLKYB5t',
    cover: 'https://i.scdn.co/image/ab67616d0000b27315db4866eb8ac26248bcbee6',
  },
  'human-tragedy': {
    title: 'Human Tragedy',
    spotify: 'https://open.spotify.com/album/3zk5LKurgTA70ux1Bw799M',
    cover: 'https://i.scdn.co/image/ab67616d0000b2739282cf3ccc60d1fc01658ef7',
  },
  lady: {
    title: 'Lady',
    spotify: 'https://open.spotify.com/album/6vGpkyhtNPHnkkErIiV3Mz',
    cover: 'https://i.scdn.co/image/ab67616d0000b273ce9e00ed8a1f399a01ed5a70',
  },
  'american-eulogy': {
    title: 'American Eulogy',
    spotify: 'https://open.spotify.com/album/5T9S3aomXiiSnWFB4LvgP4',
    cover: 'https://i.scdn.co/image/ab67616d0000b2738095c5166d15a39a8de07136',
  },
  falling: {
    title: 'Falling',
    spotify: 'https://open.spotify.com/track/6HxJveOoqGVL30BbC5Mc61',
    cover: '/covers/falling.jpg',
  },
  'maybe-in-the-next-hour': {
    title: 'Maybe in the Next Hour',
    spotify: 'https://open.spotify.com/track/3ttB5IENpTwSmbX6eZWbtj',
    cover: 'https://i.scdn.co/image/ab67616d0000b273c4776ff22a0518440c141a84',
  },
  'god-answer-me': {
    title: 'God, Answer Me.',
    spotify: 'https://open.spotify.com/track/7pVaYcoBvn4cDe9ksNJANo',
    cover: 'https://i.scdn.co/image/ab67616d0000b273b02c642f95f7ac6e5ef14038',
  },
  'america-this-america-that': {
    title: 'America this, America That.',
    spotify: 'https://open.spotify.com/track/3RCGSqfMD6ZEf6QkCSh5Fi',
    cover: 'https://i.scdn.co/image/ab67616d0000b2734abeb684adfc93672000cd09',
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

// Finds the song page for a store title (e.g. store "America" → "America this, America That.")
const norm = (t) => (t || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()
export function songPageFor(title) {
  const x = norm(title)
  if (!x) return null
  const hit = Object.entries(SONGS).find(([, s]) => norm(s.title) === x)
    || Object.entries(SONGS).find(([, s]) => ` ${norm(s.title)} `.includes(` ${x} `))   // whole words only
  return hit ? { slug: hit[0], ...hit[1] } : null
}
