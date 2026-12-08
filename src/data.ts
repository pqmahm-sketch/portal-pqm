// Reference lists from the Formulir LKH MD - AHM workbook.
export const MD_LIST = [
  'B10 · PT Indako Trading Co.',
  'B3Z · PT Capella Dinamik Nusantara - Aceh',
  'C10 · PT Menara Agung',
  'G5Z · PT Asia Surya Perkasa',
  'H2Z · PT Tunas Dwipa Matra',
  'I01 · Astra Motor Jakarta',
  'I3Z · PT Wahana Makmur Sejati',
  'J10 · PT Daya Adicipta Motora',
  'J20 · PT Mitra Sendang Kemakmuran',
  'L01 · Astra Motor Yogyakarta',
];

export const TYPE_MOTOR = [
  'ADV 160',
  'BEAT',
  'BEAT STREET',
  'CB150 VERZA',
  'CBR150R',
  'CBR250RR',
  'CRF250 RALLY',
  'GENIO',
  'PCX160',
  'SCOOPY',
  'VARIO 125',
  'VARIO 160',
  'SUPRA GTR',
  'Lainnya',
];

export const RANKS = ['A', 'B', 'C'];
export const SERVIS_TYPES = ['KPB 1', 'KPB 2', 'KPB 3', 'KPB 4', 'Lainnya'];

export const PUD_CATEGORIES = [
  'Noxudol Anti Karat',
  'Pemeriksaan Unit Display',
  'Kelengkapan Alat Servis',
  'Standar Fasilitas AHASS',
];

export const PROC_OPTIONS = ['Sesuai', 'Tidak Sesuai', 'Tidak Ada'];
export const BANDING_RESULT = ['Diterima', 'Ditolak'];
export const SAMPLING_REASONS = ['Kualitas video buruk', 'Audio tidak jelas', 'Salah LCR / bukan treatment', 'Durasi tidak lengkap', 'Lainnya'];

// ITI Feedback — B10 & B3Z sesuai spreadsheet; MD lain contoh representatif.
export type ItiRow = { md: string; tek: number; sub: number; pct: number; score: number };
export const ITI_BATCHES = [
  { id: 'AHM-ITI-2026-0031', rilis: '10 Apr 2026', due: '16 Apr 2026', status: 'Closed' },
  { id: 'AHM-ITI-2026-0056', rilis: '17 Jun 2026', due: '23 Jun 2026', status: 'Closed' },
  { id: 'AHM-ITI-2026-0071', rilis: '3 Agu 2026', due: '9 Agu 2026', status: 'Closed' },
];
export const ITI_DATA: Record<string, ItiRow[]> = {
  'AHM-ITI-2026-0031': [
    { md: 'B10 · Indako Trading', tek: 921, sub: 772, pct: 83.8, score: 84.3 },
    { md: 'B3Z · Capella Aceh', tek: 409, sub: 415, pct: 100, score: 91.4 },
    { md: 'I01 · Astra Jakarta', tek: 640, sub: 505, pct: 78.9, score: 79.5 },
    { md: 'J10 · Daya Adicipta', tek: 880, sub: 742, pct: 84.3, score: 82.1 },
    { md: 'I3Z · Wahana Makmur', tek: 720, sub: 559, pct: 77.6, score: 76.8 },
    { md: 'G5Z · Asia Surya', tek: 410, sub: 372, pct: 90.7, score: 88.0 },
    { md: 'C10 · Menara Agung', tek: 365, sub: 300, pct: 82.2, score: 81.4 },
    { md: 'H2Z · Tunas Dwipa', tek: 690, sub: 540, pct: 78.3, score: 80.2 },
    { md: 'L01 · Astra Yogyakarta', tek: 280, sub: 248, pct: 88.6, score: 86.9 },
    { md: 'J20 · Mitra Sendang', tek: 210, sub: 171, pct: 81.4, score: 83.0 },
  ],
  'AHM-ITI-2026-0056': [
    { md: 'B10 · Indako Trading', tek: 915, sub: 860, pct: 94.0, score: 96.5 },
    { md: 'B3Z · Capella Aceh', tek: 378, sub: 384, pct: 100, score: 94.9 },
    { md: 'I01 · Astra Jakarta', tek: 650, sub: 585, pct: 90.0, score: 88.4 },
    { md: 'J10 · Daya Adicipta', tek: 890, sub: 810, pct: 91.0, score: 89.7 },
    { md: 'I3Z · Wahana Makmur', tek: 730, sub: 620, pct: 84.9, score: 83.6 },
    { md: 'G5Z · Asia Surya', tek: 415, sub: 405, pct: 97.6, score: 92.3 },
    { md: 'C10 · Menara Agung', tek: 360, sub: 331, pct: 91.9, score: 87.1 },
    { md: 'H2Z · Tunas Dwipa', tek: 700, sub: 602, pct: 86.0, score: 84.9 },
    { md: 'L01 · Astra Yogyakarta', tek: 285, sub: 270, pct: 94.7, score: 90.2 },
    { md: 'J20 · Mitra Sendang', tek: 215, sub: 198, pct: 92.1, score: 88.8 },
  ],
  'AHM-ITI-2026-0071': [
    { md: 'B10 · Indako Trading', tek: 915, sub: 815, pct: 89.1, score: 96.0 },
    { md: 'B3Z · Capella Aceh', tek: 378, sub: 382, pct: 100, score: 98.5 },
    { md: 'I01 · Astra Jakarta', tek: 655, sub: 612, pct: 93.4, score: 91.2 },
    { md: 'J10 · Daya Adicipta', tek: 895, sub: 788, pct: 88.0, score: 90.4 },
    { md: 'I3Z · Wahana Makmur', tek: 735, sub: 648, pct: 88.2, score: 86.0 },
    { md: 'G5Z · Asia Surya', tek: 420, sub: 410, pct: 97.6, score: 93.8 },
    { md: 'C10 · Menara Agung', tek: 355, sub: 300, pct: 84.5, score: 85.2 },
    { md: 'H2Z · Tunas Dwipa', tek: 705, sub: 560, pct: 79.4, score: 82.7 },
    { md: 'L01 · Astra Yogyakarta', tek: 288, sub: 279, pct: 96.9, score: 92.6 },
    { md: 'J20 · Mitra Sendang', tek: 218, sub: 205, pct: 94.0, score: 89.3 },
  ],
};
