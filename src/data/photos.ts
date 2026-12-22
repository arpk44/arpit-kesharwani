export interface PhotoSlot {
  id: string;
  src: string;
  caption: string;
  subcaption: string;
  aspect: 'portrait' | 'landscape';
  rotation: number;
  objectPosition?: string;
}

export const HERO_PHOTO: PhotoSlot = {
  id: 'graduation',
  src: 'photos/graduation.jpg',
  caption: 'Commencement speech',
  subcaption: "SGA President · Class of '25",
  aspect: 'portrait',
  rotation: 2.2,
  objectPosition: 'center 22%',
};

export const PHOTO_SLOTS: PhotoSlot[] = [
  {
    id: 'buzz',
    src: 'photos/buzz.jpg',
    caption: 'With Buzz',
    subcaption: 'Georgia Tech',
    aspect: 'portrait',
    rotation: -2.1,
    objectPosition: 'center 24%',
  },
  {
    id: 'travel-bridge',
    src: 'photos/travel-bridge.jpg',
    caption: 'On the move',
    subcaption: 'Travel & hikes',
    aspect: 'landscape',
    rotation: 1.7,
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
    caption: 'Georgetown trip',
    subcaption: 'DC sunset',
    aspect: 'landscape',
    rotation: 2.0,
    objectPosition: 'center 32%',
  },
  {
    id: 'after-hours',
    src: 'photos/after-hours.jpg',
    caption: 'After hours',
    subcaption: 'With the crew',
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
  {
    id: 'trophy',
    src: 'photos/trophy.jpg',
    caption: 'Celebration mode',
    subcaption: 'For fun',
    aspect: 'portrait',
    rotation: -1.4,
    objectPosition: 'center 30%',
  },
];
