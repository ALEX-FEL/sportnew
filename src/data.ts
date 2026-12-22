// Données fictives de la maquette. À remplacer par les appels à l'API NestJS.

export type EventKind = 'but' | 'tir' | 'corner' | 'coup-franc' | 'faute' | 'action';
export type EventSource = 'manuel' | 'ia';
export type EventStatus = 'confirme' | 'suggere' | 'rejete';

export interface MatchEvent {
  id: string;
  kind: EventKind;
  minute: number; // secondes de match
  team: 'home' | 'away';
  source: EventSource;
  status: EventStatus;
  confidence?: number;
  player?: string;
  clip: 'pret' | 'en-cours';
}

export interface Team {
  name: string;
  short: string;
  color: string;
}

export interface Match {
  id: string;
  competition: string;
  field: string;
  venue: string;
  kickoff: string; // ISO
  status: 'live' | 'a-venir' | 'termine';
  home: Team;
  away: Team;
  score: [number, number];
  clock: number; // secondes écoulées
  viewers?: number;
  visibility: 'public' | 'prive';
  events: MatchEvent[];
}

export const EVENT_LABEL: Record<EventKind, string> = {
  but: 'But',
  tir: 'Tir',
  corner: 'Corner',
  'coup-franc': 'Coup franc',
  faute: 'Faute',
  action: 'Action',
};

// Durées de clip par défaut (pré-roll / post-roll), configurables par type
export const CLIP_WINDOW: Record<EventKind, [number, number]> = {
  but: [15, 10],
  tir: [10, 6],
  corner: [6, 12],
  'coup-franc': [6, 10],
  faute: [8, 6],
  action: [12, 8],
};

const ESY: Team = { name: 'Académie Espoirs de Yaoundé', short: 'ESY', color: '#F5C518' };
const ETD: Team = { name: 'Étoile de Douala FC', short: 'ETD', color: '#4FA3E0' };
const LBF: Team = { name: 'Lions de Bafoussam', short: 'LBF', color: '#E14B4B' };
const CSG: Team = { name: 'Centre sportif de Garoua', short: 'CSG', color: '#EDF2EA' };
const KRB: Team = { name: 'Kribi Football Académie', short: 'KFA', color: '#9B7BE0' };
const MVL: Team = { name: 'Mvolyé United', short: 'MVU', color: '#3FC08A' };

export const MATCHES: Match[] = [
  {
    id: 'esy-etd',
    competition: 'Tournoi des académies U17 · Journée 3',
    field: 'Terrain A',
    venue: 'Stade annexe de Mfandena',
    kickoff: '2026-12-21T15:00:00',
    status: 'live',
    home: ESY,
    away: ETD,
    score: [2, 1],
    clock: 61 * 60 + 12,
    viewers: 184,
    visibility: 'public',
    events: [
      { id: 'e1', kind: 'tir', minute: 6 * 60 + 40, team: 'home', source: 'manuel', status: 'confirme', player: 'B. Ngono', clip: 'pret' },
      { id: 'e2', kind: 'but', minute: 12 * 60 + 5, team: 'home', source: 'manuel', status: 'confirme', player: 'B. Ngono', clip: 'pret' },
      { id: 'e3', kind: 'corner', minute: 19 * 60 + 30, team: 'away', source: 'ia', status: 'confirme', confidence: 0.91, clip: 'pret' },
      { id: 'e4', kind: 'faute', minute: 27 * 60 + 2, team: 'away', source: 'manuel', status: 'confirme', clip: 'pret' },
      { id: 'e5', kind: 'but', minute: 33 * 60 + 48, team: 'away', source: 'manuel', status: 'confirme', player: 'S. Eboa', clip: 'pret' },
      { id: 'e6', kind: 'tir', minute: 41 * 60 + 15, team: 'away', source: 'ia', status: 'suggere', confidence: 0.64, clip: 'pret' },
      { id: 'e7', kind: 'coup-franc', minute: 48 * 60 + 20, team: 'home', source: 'ia', status: 'suggere', confidence: 0.72, clip: 'pret' },
      { id: 'e8', kind: 'but', minute: 55 * 60 + 9, team: 'home', source: 'manuel', status: 'confirme', player: 'J. Atangana', clip: 'pret' },
      { id: 'e9', kind: 'corner', minute: 59 * 60 + 41, team: 'home', source: 'ia', status: 'suggere', confidence: 0.58, clip: 'pret' },
    ],
  },
  {
    id: 'lbf-csg',
    competition: 'Tournoi des académies U17 · Journée 3',
    field: 'Terrain B',
    venue: 'Stade annexe de Mfandena',
    kickoff: '2026-12-21T17:00:00',
    status: 'a-venir',
    home: LBF,
    away: CSG,
    score: [0, 0],
    clock: 0,
    visibility: 'public',
    events: [],
  },
  {
    id: 'kfa-mvu',
    competition: 'Championnat régional U15',
    field: 'Terrain A',
    venue: 'Stade annexe de Mfandena',
    kickoff: '2026-12-20T10:00:00',
    status: 'termine',
    home: KRB,
    away: MVL,
    score: [1, 3],
    clock: 80 * 60,
    visibility: 'prive',
    events: [
      { id: 'k1', kind: 'but', minute: 14 * 60, team: 'away', source: 'manuel', status: 'confirme', clip: 'pret' },
      { id: 'k2', kind: 'but', minute: 37 * 60, team: 'home', source: 'manuel', status: 'confirme', clip: 'pret' },
      { id: 'k3', kind: 'but', minute: 52 * 60, team: 'away', source: 'manuel', status: 'confirme', clip: 'pret' },
      { id: 'k4', kind: 'but', minute: 71 * 60, team: 'away', source: 'ia', status: 'confirme', confidence: 0.88, clip: 'pret' },
    ],
  },
];

export interface Site {
  id: string;
  name: string;
  city: string;
  edge: { online: boolean; gpu: number; disk: number; uplinkMbps: number; ups: number; lastSync: string };
  cameras: { id: string; name: string; field: string; status: 'ok' | 'degrade' | 'hors-ligne'; bitrate: number; fps: number }[];
}

export const SITES: Site[] = [
  {
    id: 'mfandena',
    name: 'Stade annexe de Mfandena',
    city: 'Yaoundé',
    edge: { online: true, gpu: 47, disk: 38, uplinkMbps: 11.4, ups: 92, lastSync: 'il y a 12 s' },
    cameras: [
      { id: 'cam-a1', name: 'Axe central 4K', field: 'Terrain A', status: 'ok', bitrate: 19.8, fps: 25 },
      { id: 'cam-b1', name: 'Axe central 4K', field: 'Terrain B', status: 'ok', bitrate: 20.1, fps: 25 },
    ],
  },
  {
    id: 'bonamoussadi',
    name: 'Complexe sportif de Bonamoussadi',
    city: 'Douala',
    edge: { online: true, gpu: 3, disk: 71, uplinkMbps: 3.2, ups: 100, lastSync: 'il y a 4 min' },
    cameras: [{ id: 'cam-c1', name: 'Axe central 4K', field: 'Terrain principal', status: 'degrade', bitrate: 12.4, fps: 18 }],
  },
  {
    id: 'garoua',
    name: 'Centre de formation de Garoua',
    city: 'Garoua',
    edge: { online: false, gpu: 0, disk: 22, uplinkMbps: 0, ups: 0, lastSync: 'hier, 21 h 40' },
    cameras: [{ id: 'cam-d1', name: 'Axe central 4K', field: 'Terrain 1', status: 'hors-ligne', bitrate: 0, fps: 0 }],
  },
];

// Flux de démonstration public (Mux). Remplacer par l'URL LL-HLS signée renvoyée par l'API.
export const DEMO_STREAM = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

export function fmtClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function fmtMinute(seconds: number): string {
  return `${Math.floor(seconds / 60) + 1}e`;
}

// Positions fictives pour la carte de chaleur (générateur déterministe)
export function heatPoints(seed: number, n: number, bias: [number, number]): [number, number][] {
  let x = seed;
  const rnd = () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const gx = (rnd() + rnd() + rnd()) / 3;
    const gy = (rnd() + rnd() + rnd()) / 3;
    pts.push([Math.min(1, Math.max(0, bias[0] + (gx - 0.5) * 0.9)), Math.min(1, Math.max(0, bias[1] + (gy - 0.5) * 1.1))]);
  }
  return pts;
}
