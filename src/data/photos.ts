export interface PhotoSlot {
  id: string;
  src: string;
  caption: string;
  subcaption: string;
  aspect: 'portrait' | 'landscape';
  rotation: number;
  objectPosition?: string;
}

export const PHOTO_SLOTS: PhotoSlot[] = [
  {
    id: 'graduation',
    src: 'photos/graduation.jpg',
    caption: 'Commencement speech',
    subcaption: "SGA President · '25",
    aspect: 'portrait',
    rotation: -2.6,
    objectPosition: 'center 22%',
  },
  {
    id: 'travel-bridge',
    src: 'photos/travel-bridge.jpg',
    caption: 'On the move',
    subcaption: 'Travel & hikes',
    aspect: 'landscape',
    rotation: 2.0,
    objectPosition: 'center 62%',
  },
  {
    id: 'concert',
    src: 'photos/concert.jpg',
    caption: 'Live music',
    subcaption: 'Concerts & shows',
    aspect: 'portrait',
    rotation: -1.6,
    objectPosition: 'center 42%',
  },
  {
    id: 'sunset-bridge',
    src: 'photos/sunset-bridge.jpg',
    caption: 'Golden hour',
    subcaption: 'Riverfront sunset',
    aspect: 'landscape',
    rotation: 2.2,
    objectPosition: 'center 32%',
  },
  {
    id: 'rave-night',
    src: 'photos/rave-night.jpg',
    caption: 'Late-night sets',
    subcaption: 'Orioles #35',
    aspect: 'landscape',
    rotation: -1.8,
    objectPosition: 'center 28%',
  },
  {
    id: 'stone-mountain',
    src: 'photos/stone-mountain.jpg',
    caption: 'Post-hike summit',
    subcaption: 'Sunset crew',
    aspect: 'landscape',
    rotation: 1.5,
    objectPosition: 'center 38%',
  },
];
