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
