/**
 * Central wedding configuration.
 *
 * Every piece of wedding information shown on the website, used by the RSVP
 * form or exported from the admin dashboard is read from this file. Edit the
 * values here — components never hard-code wedding details.
 *
 * Items marked "PLACEHOLDER" are waiting for content from the couple.
 */

const bride = 'Dilki';
const groom = 'Supun';

export const wedding = {
  couple: {
    bride,
    groom,
    names: `${bride} & ${groom}`,
    monogram: { left: bride[0], right: groom[0] },
  },

  families: {
    bride: {
      label: 'Parents of the Bride',
      father: 'Mr. Primatha Sirigampala',
      mother: 'Mrs. Yamuna Sirigampala',
    },
    groom: {
      label: 'Parents of the Groom',
      father: 'Mr. Ananda Gamini',
      mother: 'Mrs. M.P. Leelawathi',
    },
  },

  invitation: {
    request: 'request the honor of your presence to celebrate the marriage of',
    wording:
      'Mr. Primatha Sirigampala & Mrs. Yamuna Sirigampala and Mr. Ananda Gamini & Mrs. M.P. Leelawathi request the honor of your presence to celebrate the marriage of Dilki & Supun.',
  },

  date: {
    // Sri Lanka has a fixed UTC+05:30 offset (Asia/Colombo, no daylight saving).
    timezone: 'Asia/Colombo',
    start: '2027-01-21T10:00:00+05:30',
    end: '2027-01-21T15:00:00+05:30',
    long: 'Thursday, January 21, 2027',
    hero: '21 January 2027',
    dotted: '21 · 01 · 2027',
    weekday: 'Thursday',
    startTime: '10:00 AM',
    time: '10:00 AM – 3:00 PM',
  },

  venue: {
    hotel: 'Saminro Grand Palace',
    hall: 'Crystal Ballroom (2nd Floor)',
    city: 'Makola',
    country: 'Sri Lanka',
    short: 'Saminro Grand Palace, Makola',
    // Map destination. This is a search for the venue name — it does not guess
    // coordinates. Once you have the exact Google Maps listing, paste its share
    // link into `directionsUrl` (and optionally an embed URL into `embedUrl`).
    mapsQuery: 'Saminro Grand Palace, Makola, Sri Lanka',
    directionsUrl: '',
    embedUrl: '',
  },

  /**
   * Official events. These also become the "Event attendance" choices in the
   * RSVP form and the admin exports.
   */
  events: [
    {
      id: 'poruwa',
      title: 'Poruwa Ceremony',
      time: '10:00 AM onwards',
      description: 'The traditional Poruwa ceremony marks the beginning of the celebration.',
    },
    {
      id: 'ceremony',
      title: 'The Wedding Ceremony',
      time: '10:00 AM – 3:00 PM',
      description: 'Join us for the wedding celebration at the Crystal Ballroom.',
    },
  ],

  contacts: [
    { name: 'Kasun', phone: '0716096978', display: '071 609 6978', tel: '+94716096978' },
    { name: 'Ayodhya', phone: '0705717793', display: '070 571 7793', tel: '+94705717793' },
  ],

  /** PLACEHOLDER — replace the copy below with the couple's own words. */
  story: {
    intro:
      'Every love story is beautiful, but ours is our favourite. Here is a little of how two hearts found their way to one another.',
    bride: {
      role: 'The Bride',
      bio: 'A few words about Dilki will be shared here soon — her warmth, her passions and the little things that make her who she is.',
    },
    groom: {
      role: 'The Groom',
      bio: 'A few words about Supun will be shared here soon — his kindness, his passions and the little things that make him who he is.',
    },
    together: {
      title: 'Together',
      text: 'Our story together will be told here — how we met, the moments that brought us closer, and the promise we are about to make.',
    },
  },

  /** Message revealed inside the envelope. PLACEHOLDER — edit freely. */
  letter: {
    greeting: 'Dear friends & family,',
    body: 'Two hearts, one promise. As we begin this beautiful new chapter of our lives, nothing would make us happier than to have you beside us, sharing the love, laughter and blessings of our wedding day.',
    signOff: 'With love,',
  },

  scratch: {
    teaser: 'Something beautiful is waiting for you…',
    reveal: 'Dilki & Supun are getting married!',
  },

  rsvp: {
    headline: 'Will You Be Joining Our Celebration?',
    // RSVP deadline. PLACEHOLDER — set an ISO date (e.g. '2026-12-31') to show it.
    deadline: '',
    // When true, anyone with the main link can RSVP. Each open response gets
    // `defaultMaxGuests`. Personal invitation links use the per-guest limit
    // set in the admin dashboard.
    allowOpenRsvp: true,
    // Total party size allowed, including the guest themself.
    defaultMaxGuests: 2,
    maxGuestsLimit: 12,
    acceptedMessage: "We can't wait to celebrate this special day with you!",
    declinedMessage: "Thank you for letting us know. You'll be missed!",
  },

  music: {
    // Local audio file — see public/audio/README.md for replacing it.
    src: '/audio/wedding-theme.mp3',
    title: 'Ivory & Gold',
    artist: 'Original piano theme',
    volume: 0.55,
  },

  images: {
    // Pre-shoot photographs, named after the photographer's originals. Give a
    // replacement photo a new file name, or caches keep showing the old one.
    // See public/images/README.md.
    hero: {
      src: '/images/hero/RAV05471.jpg', // landscape screens, cropped so the couple is left of the names
      portraitSrc: '/images/hero/RAV04801.jpg', // upright phones
      alt: 'Dilki and Supun',
    },
    bride: { src: '/images/story/RAV05390.jpg', alt: 'Dilki standing in a satin gown in a tropical garden' },
    groom: { src: '/images/story/RAV05263.jpg', alt: 'Supun in a cream jacket on the garden steps' },
    together: { src: '/images/story/RAV05033.jpg', alt: 'Dilki and Supun kissing on a stone staircase framed by tropical plants' },
    invitation: { src: '/images/story/RAV05129.jpg', alt: 'Dilki and Supun on the garden staircase' },
    rsvp: { src: '/images/gallery/RAV05231.jpg' }, // faint backdrop behind the RSVP form
  },

  /**
   * Pre-wedding photoshoot gallery. `layout` controls the editorial grid:
   * 'feature' (full width), 'wide', 'tall' or 'square'. The grid is built from
   * groups of tall, square, square, wide, with feature images between them. A
   * trio of talls may come just before a group. Keep that rhythm to avoid gaps.
   * `position` (optional) moves the crop in the grid, as CSS object-position;
   * the full photo always shows when opened.
   */
  gallery: [
    { src: '/images/gallery/RAV04717.jpg', layout: 'feature', position: 'center 30%', caption: 'By the lake', alt: 'Dilki and Supun smiling beside a lake, Dilki holding a bouquet of white flowers' },

    { src: '/images/gallery/RAV04747.jpg', layout: 'tall', position: '72% center', caption: 'Along the water', alt: 'Dilki and Supun walking along the edge of a lake beneath tall trees' },
    { src: '/images/gallery/RAV04994.jpg', layout: 'square', caption: 'Close', alt: 'Dilki and Supun face to face, holding hands' },
    { src: '/images/gallery/RAV04948.jpg', layout: 'square', position: 'center 65%', caption: 'Forehead to forehead', alt: 'Dilki and Supun resting their foreheads together on a lawn by the lake' },
    { src: '/images/gallery/RAV05231.jpg', layout: 'wide', position: 'center 70%', caption: 'A twirl on the lawn', alt: 'Black-and-white photograph of Supun twirling Dilki on a lawn' },

    { src: '/images/gallery/RAV04905.jpg', layout: 'tall', caption: 'Soft light', alt: 'Dilki and Supun embracing in soft light beneath the trees' },
    { src: '/images/gallery/RAV04801.jpg', layout: 'tall', caption: 'Reflections', alt: 'Dilki and Supun embracing beside a lake that mirrors the trees and sky' },
    { src: '/images/gallery/RAV05159.jpg', layout: 'tall', position: '35% center', caption: 'Hand in hand', alt: 'Dilki and Supun laughing as they walk hand in hand across a lawn' },

    { src: '/images/gallery/RAV05213.jpg', layout: 'tall', caption: 'In the garden', alt: 'Dilki and Supun embracing on a garden lawn' },
    { src: '/images/gallery/RAV05202.jpg', layout: 'square', position: 'center 30%', caption: 'A kiss on the cheek', alt: 'Supun kissing Dilki on the cheek as she smiles' },
    { src: '/images/gallery/RAV05057.jpg', layout: 'square', position: 'center 65%', caption: 'On the steps', alt: 'Dilki and Supun sitting close together on garden steps' },
    { src: '/images/gallery/RAV05033.jpg', layout: 'wide', position: 'center 60%', caption: 'The staircase', alt: 'Dilki and Supun kissing on a stone staircase framed by tropical plants' },

    { src: '/images/gallery/RAV05471.jpg', layout: 'feature', caption: 'By the long pool', alt: 'Dilki and Supun standing at the edge of a long reflecting pool in a tropical garden' },

    { src: '/images/gallery/RAV05607.jpg', layout: 'tall', position: '60% center', caption: 'Among the vines', alt: 'Dilki and Supun holding hands beside a vine-covered wall' },
    { src: '/images/gallery/RAV05449.jpg', layout: 'tall', caption: 'Poolside', alt: 'Dilki and Supun walking hand in hand along the edge of a pool' },
    { src: '/images/gallery/RAV05710.jpg', layout: 'tall', caption: 'After dark', alt: 'Dilki and Supun sitting together on a wooden jetty at night' },

    { src: '/images/gallery/RAV05423.jpg', layout: 'tall', caption: 'Nose to nose', alt: 'Dilki and Supun smiling nose to nose, hands clasped' },
    { src: '/images/gallery/RAV05298.jpg', layout: 'square', caption: 'A warm embrace', alt: 'Supun holding Dilki from behind and kissing her cheek in front of green wooden shutters' },
    { src: '/images/gallery/RAV05403.jpg', layout: 'square', position: 'center 20%', caption: 'Side by side', alt: 'Dilki and Supun sitting cheek to cheek, smiling at the camera' },
    { src: '/images/gallery/RAV05590.jpg', layout: 'wide', position: 'center 40%', caption: 'Laughter', alt: 'Dilki hugging Supun from behind as they both smile' },

    { src: '/images/gallery/RAV05826.jpg', layout: 'feature', position: 'center 35%', caption: 'Under the branches', alt: 'Dilki and Supun leaning together on a low tree branch at night' },
  ],

  // Shown in link previews, before anyone opens the invitation, so keep the
  // date and venue out of it.
  seo: {
    title: 'Dilki & Supun — Wedding Invitation',
    shareTitle: 'You are invited to the wedding of Dilki & Supun',
    description: 'Open to view your invitation.',
  },
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'details', label: 'Wedding Details' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'rsvp', label: 'RSVP' },
];

export function mapsSearchUrl() {
  const { directionsUrl, mapsQuery } = wedding.venue;
  if (directionsUrl) return directionsUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
}

export function mapsDirectionsUrl() {
  const { directionsUrl, mapsQuery } = wedding.venue;
  if (directionsUrl) return directionsUrl;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
}

export function mapsEmbedUrl() {
  const { embedUrl, mapsQuery } = wedding.venue;
  if (embedUrl) return embedUrl;
  return `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
}

/**
 * Public site address: NEXT_PUBLIC_SITE_URL if set (e.g. a custom domain),
 * otherwise the production address Vercel provides automatically.
 */
export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}
