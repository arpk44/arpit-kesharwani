/**
 * Photo collage slots — inspired by candid, personality-forward portfolios.
 *
 * TO ADD YOUR OWN PHOTOS LATER:
 * 1. Drop your images into `public/photos/` (e.g., `portrait.jpg`, `running.jpg`, etc.).
 * 2. Set `src` below to `'/photos/your-filename.jpg'` for each slot.
 * 3. Save — the site automatically swaps the editorial placeholder for your photo!
 */

export interface PhotoSlot {
  id: string;
  filename: string;
  src?: string; // e.g. '/photos/portrait.jpg'
  caption: string;
  meta: string;
  aspect: 'portrait' | 'landscape';
  rotation: number; // subtle polaroid tilt in degrees
  accent: 'gold' | 'teal' | 'stone';
  prompt: string;
}

export const PHOTO_SLOTS: PhotoSlot[] = [
  {
    id: 'portrait',
    filename: 'portrait.jpg',
    // src: '/photos/portrait.jpg',
    caption: 'Atlanta / GT Campus',
    meta: 'FRAME 01 · 4:5',
    aspect: 'portrait',
    rotation: -2.2,
    accent: 'gold',
    prompt: 'Headshot or candid on Tech Green',
  },
  {
    id: 'hackathon',
    filename: 'hackathon.jpg',
    // src: '/photos/hackathon.jpg',
    caption: 'HackGT 13 · Care Circle',
    meta: 'FRAME 02 · 4:3',
    aspect: 'landscape',
    rotation: 1.8,
    accent: 'teal',
    prompt: 'Team demo or 3 AM build moment',
  },
  {
    id: 'hardware',
    filename: 'hardware.jpg',
    // src: '/photos/hardware.jpg',
    caption: 'Lab & Breadboard',
    meta: 'FRAME 03 · 4:3',
    aspect: 'landscape',
    rotation: -1.4,
    accent: 'stone',
    prompt: 'ESP32 uLCD game, FPGA, or DiscoBerry',
  },
  {
    id: 'policy',
    filename: 'policy.jpg',
    // src: '/photos/policy.jpg',
    caption: 'Annapolis & Policy',
    meta: 'FRAME 04 · 4:3',
    aspect: 'landscape',
    rotation: 2.1,
    accent: 'gold',
    prompt: 'Maryland Chamber / State House / SGA',
  },
  {
    id: 'running',
    filename: 'running.jpg',
    // src: '/photos/running.jpg',
    caption: 'Miles & Reset',
    meta: 'FRAME 05 · 4:3',
    aspect: 'landscape',
    rotation: -2.0,
    accent: 'teal',
    prompt: 'Race day, trail, or Piedmont Park run',
  },
  {
    id: 'travel',
    filename: 'travel.jpg',
    // src: '/photos/travel.jpg',
    caption: 'Travel & Music',
    meta: 'FRAME 06 · 4:5',
    aspect: 'portrait',
    rotation: 1.5,
    accent: 'stone',
    prompt: 'Favorite trip, concert, or friends',
  },
];
