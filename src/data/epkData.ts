export type GigCategory = 'festival' | 'club';

export interface GigEntry {
  id: string;
  date: string;
  venue: string;
  slot: string;
  city: string;
  type: GigCategory;
  highlight?: boolean;
}

export interface MixTrackCue {
  time: string;
  artist: string;
  title: string;
  label: string;
}

export interface LiveMix {
  id: string;
  title: string;
  locationLabel: string;
  bpm: number;
  description: string;
  artworkUrl: string;
  artworkAlt: string;
  durationSeconds: number;
  initialProgressPct: number;
  synthMode: 'berlin' | 'ibiza';
  signalChain: string;
  cues: MixTrackCue[];
}

export interface StatCardItem {
  value: string;
  label: string;
  tag: string;
}

export interface RiderSpecRow {
  category: string;
  primary: string;
  notes: string;
}

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/DSC03038.jpg',
  alt: 'Kai Vance performing live on a dark festival stage with cyan laser lighting',
};

export const GENRE_FOCUS = ['Melodic Techno', 'Peak-Time', 'Modular Live'];

export const ABOUT_STATS: StatCardItem[] = [
  {
    value: '140+',
    label: 'Club & festival appearances',
    tag: '22 Countries',
  },
  {
    value: '12 YRS',
    label: 'International touring',
    tag: 'Since 2014',
  },
  {
    value: '4.8M',
    label: 'Streamed live recordings',
    tag: 'SC / YT',
  },
];

export const GIG_HISTORY: GigEntry[] = [
  {
    id: 'time-warp-2025',
    date: 'Oct 2025',
    venue: 'Time Warp',
    slot: 'Main Floor · 02:00–04:30 Set',
    city: 'Mannheim, DE',
    type: 'festival',
    highlight: true,
  },
  {
    id: 'hi-ibiza-2025',
    date: 'Aug 2025',
    venue: 'Hï Ibiza',
    slot: 'Theatre Room · Closing Set',
    city: 'Ibiza, ES',
    type: 'club',
  },
  {
    id: 'printworks-2025',
    date: 'Jun 2025',
    venue: 'Printworks',
    slot: 'Press Halls · Substrata Showcase',
    city: 'London, UK',
    type: 'club',
  },
  {
    id: 'berghain-2025',
    date: 'Mar 2025',
    venue: 'Berghain',
    slot: 'Klubnacht · Peak-Time Slot',
    city: 'Berlin, DE',
    type: 'club',
  },
  {
    id: 'dekmantel-2024',
    date: 'Nov 2024',
    venue: 'Dekmantel Festival',
    slot: 'UFO I Stage · Hybrid Live',
    city: 'Amsterdam, NL',
    type: 'festival',
  },
  {
    id: 'movement-detroit-2024',
    date: 'Sep 2024',
    venue: 'Movement Detroit',
    slot: 'Underground Stage · Late Night',
    city: 'Detroit, US',
    type: 'festival',
  },
];

export const LIVE_MIXES: LiveMix[] = [
  {
    id: 'warehouse-04-berlin',
    title: 'Warehouse 04 — Kraftwerk Main Floor',
    locationLabel: 'Live Recording · Berlin',
    bpm: 134,
    description:
      'Peak-time modular techno and hypnotic percussion captured direct from the Xone:96 master bus.',
    artworkUrl: '/src/assets/images/mix_cover_user.jpeg',
    artworkAlt: 'Portrait photo for the live mix',
    durationSeconds: 4720,
    initialProgressPct: 28,
    synthMode: 'berlin',
    signalChain: '4× CDJ-3000 · Allen & Heath Xone:96 · 6U Eurorack Return',
    cues: [
      {
        time: '00:00',
        artist: 'Kai Vance',
        title: 'Concrete Lattice (Modular Intro)',
        label: 'Substrata Audio',
      },
      {
        time: '00:22',
        artist: 'Rødhåd & JakoJako',
        title: 'Helios Drive (KV Re-Edit)',
        label: 'WSNWG',
      },
      {
        time: '00:49',
        artist: 'Kai Vance',
        title: 'Phase Lock 09',
        label: 'Drumcode',
      },
    ],
  },
  {
    id: 'solstice-ibiza',
    title: 'Solstice — Theatre Closing Session',
    locationLabel: 'Festival Set · Ibiza',
    bpm: 128,
    description:
      'Deep melodic arpeggios and driving sub-bass recorded during the August closing residency.',
    artworkUrl: '/src/assets/images/mix_cover_ibiza_1796314802957.jpg',
    artworkAlt: 'Cover artwork for Solstice Sunset Closing Set',
    durationSeconds: 3855,
    initialProgressPct: 12,
    synthMode: 'ibiza',
    signalChain: '4× CDJ-3000 · Xone:96 · Strymon BigSky Send · Prophet-6',
    cues: [
      {
        time: '00:00',
        artist: 'Kai Vance',
        title: 'Tidal Horizon',
        label: 'Afterlife',
      },
      {
        time: '00:19',
        artist: 'Stephan Bodzin',
        title: 'Astronautin (Substrata Dub)',
        label: 'Herzblut',
      },
      {
        time: '00:44',
        artist: 'Kai Vance',
        title: 'Solstice Bell',
        label: 'Substrata Audio',
      },
    ],
  },
];

export const TECHNICAL_RIDER_SPECS: RiderSpecRow[] = [
  {
    category: 'Media Players',
    primary: '4× Pioneer DJ CDJ-3000 (Linked via Pro DJ Link)',
    notes: 'Latest firmware verified prior to doors. All four units on Ethernet switch with backup LAN.',
  },
  {
    category: 'Mixer Console',
    primary: '1× Allen & Heath Xone:96 (Preferred) or Pioneer DJM-V10',
    notes: 'Channels 1–4 assigned to CDJ-3000s; Return A/B reserved for live Eurorack modular stem inputs.',
  },
  {
    category: 'Booth Monitoring',
    primary: '2× L-Acoustics X15 HiQ or d&b M4 + 1× Sub',
    notes: 'True stereo booth feed at ear height, independent Booth Level control from mixer.',
  },
  {
    category: 'Booth Footprint',
    primary: 'Minimum 2.6m × 1.1m Heavy-Duty Decoupled Riser',
    notes: 'Anti-vibration isolation required when modular rig is active. 2× EU/UK/US clean power drops.',
  },
];

export const BOOKING_CONTACTS = {
  agency: 'Apex Talent Agency',
  directEmail: 'bookings@kaivance.audio',
  pressEmail: 'press@kaivance.audio',
};
