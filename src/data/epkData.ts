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
  youtubeVideoId: string;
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

export const ARTIST_NAME = 'Ridho Gimank DJ Remix';

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/DSC03038.jpg',
  alt: 'Ridho Gimank DJ Remix tampil live di panggung festival gelap dengan pencahayaan laser cyan',
};

export const GENRE_FOCUS = ['Melodic Techno', 'Peak-Time', 'Modular Live'];

export const ABOUT_STATS: StatCardItem[] = [
  {
    value: '140+',
    label: 'Penampilan klub & festival',
    tag: '22 Negara',
  },
  {
    value: '12 THN',
    label: 'Tur internasional',
    tag: 'Sejak 2014',
  },
  {
    value: '4.8M',
    label: 'Streaming rekaman live',
    tag: 'SC / YT',
  },
];

export const GIG_HISTORY: GigEntry[] = [
  {
    id: 'time-warp-2025',
    date: 'Okt 2025',
    venue: 'Time Warp',
    slot: 'Main Floor · Set 02:00–04:30',
    city: 'Mannheim, DE',
    type: 'festival',
    highlight: true,
  },
  {
    id: 'hi-ibiza-2025',
    date: 'Agu 2025',
    venue: 'Hï Ibiza',
    slot: 'Theatre Room · Set Penutup',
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
    slot: 'Klubnacht · Slot Peak-Time',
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
    slot: 'Underground Stage · Larut Malam',
    city: 'Detroit, US',
    type: 'festival',
  },
];

export const LIVE_MIXES: LiveMix[] = [
  {
    id: 'warehouse-04-berlin',
    youtubeVideoId: 'SGBmea0F-7M',
    title: 'Warehouse 04 — Kraftwerk Main Floor',
    locationLabel: 'Rekaman Live · Berlin',
    bpm: 134,
    description:
      'Techno modular peak-time dan perkusi hipnotis yang direkam langsung dari master bus Xone:96.',
    artworkUrl: '/src/assets/images/mix_cover_user.jpeg',
    artworkAlt: 'Foto potret untuk live mix',
    durationSeconds: 4720,
    initialProgressPct: 28,
    synthMode: 'berlin',
    signalChain: '4× CDJ-3000 · Allen & Heath Xone:96 · 6U Eurorack Return',
    cues: [
      {
        time: '00:00',
        artist: 'Ridho Gimank DJ Remix',
        title: 'Concrete Lattice (Modular Intro)',
        label: 'Substrata Audio',
      },
      {
        time: '00:22',
        artist: 'Rødhåd & JakoJako',
        title: 'Helios Drive (RG Re-Edit)',
        label: 'WSNWG',
      },
      {
        time: '00:49',
        artist: 'Ridho Gimank DJ Remix',
        title: 'Phase Lock 09',
        label: 'Drumcode',
      },
    ],
  },
  {
    id: 'solstice-ibiza',
    youtubeVideoId: 'UfJ7ptoKdI0',
    title: 'Solstice — Sesi Penutup Theatre',
    locationLabel: 'Set Festival · Ibiza',
    bpm: 128,
    description:
      'Arpeggio melodis yang dalam dan sub-bass bertenaga, direkam saat residensi penutupan bulan Agustus.',
    artworkUrl: '/src/assets/images/mix_cover_ibiza_1796314802957.jpg',
    artworkAlt: 'Sampul karya seni untuk Solstice Sunset Closing Set',
    durationSeconds: 3855,
    initialProgressPct: 12,
    synthMode: 'ibiza',
    signalChain: '4× CDJ-3000 · Xone:96 · Strymon BigSky Send · Prophet-6',
    cues: [
      {
        time: '00:00',
        artist: 'Ridho Gimank DJ Remix',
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
        artist: 'Ridho Gimank DJ Remix',
        title: 'Solstice Bell',
        label: 'Substrata Audio',
      },
    ],
  },
];

export const TECHNICAL_RIDER_SPECS: RiderSpecRow[] = [
  {
    category: 'Pemutar Media',
    primary: '4× Pioneer DJ CDJ-3000 (Terhubung via Pro DJ Link)',
    notes: 'Firmware terbaru diverifikasi sebelum pintu dibuka. Keempat unit terhubung ke switch Ethernet dengan LAN cadangan.',
  },
  {
    category: 'Konsol Mixer',
    primary: '1× Allen & Heath Xone:96 (Diutamakan) atau Pioneer DJM-V10',
    notes: 'Channel 1–4 untuk CDJ-3000; Return A/B disiapkan untuk input stem modular Eurorack live.',
  },
  {
    category: 'Monitor Booth',
    primary: '2× L-Acoustics X15 HiQ atau d&b M4 + 1× Sub',
    notes: 'Feed booth stereo sejati setinggi telinga, dengan kontrol Booth Level independen dari mixer.',
  },
  {
    category: 'Ukuran Booth',
    primary: 'Minimum 2.6m × 1.1m Riser Kokoh Anti-Getar',
    notes: 'Isolasi anti-getaran wajib tersedia saat rig modular aktif. 2× jalur listrik bersih standar EU/UK/US.',
  },
];

export const BOOKING_CONTACTS = {
  agency: 'Apex Talent Agency',
  directEmail: 'bookings@ridhogimank.audio',
  pressEmail: 'press@ridhogimank.audio',
};
