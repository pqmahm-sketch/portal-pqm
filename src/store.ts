// Simple per-viewer submission store (localStorage) shared across ported pages.
export type Sub = {
  id: string;
  type: string;
  md: string;
  status: string;
  tgl: string;
  [k: string]: unknown;
};

const KEY = 'qp_subs';

export function getSubs(): Sub[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveSubs(s: Sub[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable — ignore */
  }
}

export function addSub(s: Sub): Sub {
  const all = getSubs();
  all.push(s);
  saveSubs(all);
  return s;
}

export function updateSub(id: string, patch: Partial<Sub>): void {
  const all = getSubs();
  const i = all.findIndex((x) => x.id === id);
  if (i >= 0) {
    all[i] = { ...all[i], ...patch };
    saveSubs(all);
  }
}

export function nextId(prefix: string): string {
  return prefix + '-' + Math.floor(1000 + Math.random() * 9000);
}

const SEED: Sub[] = [
  { id: 'LKHMD-1042', type: 'lkh', md: 'B10 · PT Indako Trading Co.', ahassNo: '00137', ahassNama: 'Indako Makmur', judul: 'BEAT – Keausan tidak wajar kampas rem', rangka: 'MH1JF8110MK402218', mesin: 'JF81E1402233', tipe: 'BEAT', partNo: '06455-K1A-N01', namaPart: 'Pad Set, FR.', rank: 'B', symptom: 'Keausan tidak wajar', status: 'selesai', tgl: '2026-11-10', nilai: 88, tglNilai: '2026-11-12' },
  { id: 'LKHMD-1051', type: 'lkh', md: 'B10 · PT Indako Trading Co.', ahassNo: '00141', ahassNama: 'Mitra Makmur', judul: 'SCOOPY – Indikasi cacat kelistrikan', rangka: 'MH1JM0210RK118880', mesin: 'JM02E1118771', tipe: 'SCOOPY', partNo: '32100-K2F-N00', namaPart: 'Wire Harness', rank: 'A', symptom: 'Tidak bekerja dengan tepat', status: 'diperiksa', tgl: '2026-11-21', nilai: null, tglNilai: '' },
  { id: 'LKHMD-1055', type: 'lkh', md: 'B10 · PT Indako Trading Co.', ahassNo: '00343', ahassNama: 'Honda Servis Tarutung', judul: 'PCX160 – Diagnostic tool error', rangka: 'MH1KF4120RK220145', mesin: 'KF41E1220090', tipe: 'PCX160', partNo: '-', namaPart: '-', rank: 'C', symptom: '-', status: 'draft', tgl: '2026-11-23', nilai: null, tglNilai: '' },
  { id: 'LKHMD-2210', type: 'lkh', md: 'J10 · PT Daya Adicipta Motora', ahassNo: '12633', ahassNama: 'DAM Soreang', judul: 'VARIO 160 – Noise mesin setelah KPB II', rangka: 'MH1KF2110PK883221', mesin: 'KF21E1883004', tipe: 'VARIO 160', partNo: '14100-K1A-A00', namaPart: 'Camshaft Comp.', rank: 'B', symptom: 'Noise mesin', status: 'terkirim', tgl: '2026-11-22', nilai: null, tglNilai: '' },
  { id: 'LKHMD-3301', type: 'lkh', md: 'I3Z · PT Wahana Makmur Sejati', ahassNo: '18409', ahassNama: 'WMS Bekasi', judul: 'GENIO – Korosi frame body area footstep', rangka: 'MH1JM9120PK818754', mesin: 'JM91E1818740', tipe: 'GENIO', partNo: '50100-K0J-N00', namaPart: 'Frame Body', rank: 'A', symptom: 'Korosi', status: 'terkirim', tgl: '2026-11-23', nilai: null, tglNilai: '' },

  { id: 'PUD-308', type: 'pud', md: 'B10 · PT Indako Trading Co.', kategori: 'Noxudol Anti Karat', ahassNo: '00137', ahassNama: 'Indako Makmur', tgl: '2026-11-20', frame: 'MH1JF8110MK402218', engine: 'JF81E1402233', status: 'diajukan' },
  { id: 'PUD-301', type: 'pud', md: 'B10 · PT Indako Trading Co.', kategori: 'Noxudol Anti Karat', ahassNo: '00141', ahassNama: 'Mitra Makmur', tgl: '2026-10-19', frame: 'MH1JM0210RK118880', engine: 'JM02E1118771', status: 'disetujui' },
  { id: 'PUD-312', type: 'pud', md: 'J10 · PT Daya Adicipta Motora', kategori: 'Noxudol Anti Karat', ahassNo: '12633', ahassNama: 'DAM Soreang', tgl: '2026-11-22', frame: 'MH1KF2110PK883221', engine: 'KF21E1883004', status: 'diajukan' },

  { id: 'BND-77', type: 'banding', md: 'B10 · PT Indako Trading Co.', ahassNo: '00137', ahassNama: 'Indako Makmur', claim: 'CLM-2026-14822', rangka: 'MH1JF8110MK402218', alasan: 'Proses aplikasi flinkote telah sesuai SOP namun dinilai kurang pada video.', status: 'diajukan', hasil: '-' },
  { id: 'BND-71', type: 'banding', md: 'J10 · PT Daya Adicipta Motora', ahassNo: '12633', ahassNama: 'DAM Soreang', claim: 'CLM-2026-14790', rangka: 'MH1KF2110PK883221', alasan: 'Setting regulator sudah benar, mohon ditinjau ulang.', status: 'diterima', hasil: 'Diterima' },

  { id: 'SMP-40', type: 'sampling', md: 'B10 · PT Indako Trading Co.', ahassNo: '00286', ahassNama: 'Sungai Mas', claim: 'CLM-2026-14701', rangka: 'MH1JM0210RK118880', tglEntry: '2026-11-12', tglReject: '2026-11-15', tglSampling: '', tgl: '2026-11-17', status: 'diproses' },
  { id: 'SMP-38', type: 'sampling', md: 'B10 · PT Indako Trading Co.', ahassNo: '00137', ahassNama: 'Indako Makmur', claim: 'CLM-2026-14655', rangka: 'MH1JF8110MK402218', tglEntry: '2026-11-02', tglReject: '2026-11-05', tglSampling: '2026-11-09', tgl: '2026-11-06', status: 'selesai' },
];

export function ensureSeed(): void {
  if (getSubs().length === 0) saveSubs(SEED);
}

