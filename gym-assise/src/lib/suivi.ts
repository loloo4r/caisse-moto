import { PROGRAMMES, type IdProg } from '../data/exercices';

export type Ressenti = 'facile' | 'bien' | 'dur' | 'mal';
export type Fait = { date: string; titre: string; ressenti?: Ressenti };
/** `dernier` : place de la dernière séance terminée, pour y ajouter le ressenti. */
export type Suivi = { debut: string | null; semaines: (Fait | null)[][]; dernier?: [number, number] };
export type Reglages = { voix: boolean; prog: IdProg; reps: 8 | 10; grand: boolean; lente: boolean; sans: boolean };
/** Séance interrompue, à reprendre le jour même. */
export type EnCours = { prog: IdProg; n: number; etape: number; date: string };

export const SUIVI_VIDE: Suivi = { debut: null, semaines: [[], [], [], []] };
export const REGLAGES_DEFAUT: Reglages = { voix: true, prog: 'B', reps: 8, grand: false, lente: false, sans: false };

/** Date locale AAAA-MM-JJ (et non UTC : une séance du soir reste au bon jour). */
export function jour(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const enDate = (s: string) => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j); };
export const dateLisible = (s: string) => enDate(s).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

const ecart = (debut: string, auj: string) => Math.round((enDate(auj).getTime() - enDate(debut).getTime()) / 86400000);

/** Semaine en cours, de 0 à 3 (reste à 3 une fois le mois écoulé). */
export function semaineEnCours(s: Suivi, auj = jour()) {
  return s.debut ? Math.min(3, Math.max(0, Math.floor(ecart(s.debut, auj) / 7))) : 0;
}
export const moisTermine = (s: Suivi, auj = jour()) => !!s.debut && ecart(s.debut, auj) >= 28;

/** Cases à afficher : celles du programme, plus les séances faites en supplément. */
export function cases(s: Suivi, semaine: number, prog: IdProg): (Fait | null)[] {
  const l = s.semaines[semaine];
  let dernier = l.length;
  while (dernier && !l[dernier - 1]) dernier--;
  return Array.from({ length: Math.max(PROGRAMMES[prog].parSemaine, dernier) }, (_, i) => l[i] ?? null);
}

export function basculer(s: Suivi, semaine: number, i: number, titre: string, auj = jour()): Suivi {
  const semaines = s.semaines.map((l) => [...l]);
  while (semaines[semaine].length <= i) semaines[semaine].push(null);
  semaines[semaine][i] = semaines[semaine][i] ? null : { date: auj, titre };
  return { ...s, debut: s.debut ?? auj, semaines };
}

/** Note une séance terminée dans la semaine en cours : case de son thème, sinon case suivante, sinon en supplément. */
export function noterSeance(s: Suivi, titre: string, prog: IdProg, auj = jour()): Suivi {
  const w = semaineEnCours(s, auj);
  const { seances, parSemaine } = PROGRAMMES[prog];
  let i = seances.length > 1 ? seances.findIndex((x) => x.titre === titre) : 0;
  if (s.semaines[w][i]) i = seances.length > 1 ? parSemaine : 1;
  while (s.semaines[w][i]) i++;
  return { ...basculer(s, w, i, titre, auj), dernier: [w, i] };
}

export function noterRessenti(s: Suivi, ressenti: Ressenti): Suivi {
  if (!s.dernier) return s;
  const [w, i] = s.dernier;
  return { ...s, semaines: s.semaines.map((l, a) => (a === w ? l.map((c, b) => (b === i && c ? { ...c, ressenti } : c)) : l)) };
}

/** Conseil de repos avant de démarrer, ou null. */
export function conseilRepos(s: Suivi, prog: IdProg, auj = jour()): string | null {
  const dates = s.semaines.flat().flatMap((c) => (c ? [c.date] : []));
  if (!dates.length) return null;
  const jours = Math.min(...dates.map((d) => ecart(d, auj)).filter((n) => n >= 0));
  if (jours === 0) return 'Vous avez déjà fait une séance aujourd’hui. Bravo ! Le mieux est de vous reposer jusqu’à demain.';
  if (jours === 1 && prog === 'A') return 'Vous avez fait une séance hier. Avec le programme A, un jour de repos entre deux séances est préférable.';
  return null;
}

/** « du 5 au 11 janvier » */
export function datesSemaine(s: Suivi, w: number): string | null {
  if (!s.debut) return null;
  const jourDe = (n: number) => { const d = enDate(s.debut!); d.setDate(d.getDate() + n); return d; };
  const a = jourDe(w * 7);
  const b = jourDe(w * 7 + 6);
  const long = (d: Date) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  return `du ${a.getMonth() === b.getMonth() ? a.getDate() : long(a)} au ${long(b)}`;
}

export const repriseValide = (r: Partial<EnCours>, auj = jour()): r is EnCours =>
  r.date === auj && !!r.prog && r.prog in PROGRAMMES && !!PROGRAMMES[r.prog].seances[r.n ?? -1] && (r.etape ?? 0) > 0;

export const total = (s: Suivi) => s.semaines.flat().filter(Boolean).length;

/** Thème conseillé : le premier thème pas encore fait cette semaine. */
export function prochaine(s: Suivi, prog: IdProg) {
  const faits = s.semaines[semaineEnCours(s)].map((c) => c?.titre);
  const i = PROGRAMMES[prog].seances.findIndex((x) => !faits.includes(x.titre));
  return i < 0 ? 0 : i;
}

export function lire<T extends object>(cle: string, defaut: T, valide: (v: T) => boolean = () => true): T {
  try {
    const v = { ...defaut, ...JSON.parse(localStorage.getItem(cle) ?? '{}') } as T;
    return valide(v) ? v : defaut;
  } catch { return defaut; }
}
export function ecrire(cle: string, v: unknown) {
  try { localStorage.setItem(cle, JSON.stringify(v)); return true; } catch { return false; }
}
export const suiviValide = (s: Suivi) => Array.isArray(s.semaines) && s.semaines.length === 4 && s.semaines.every(Array.isArray);
export const reglagesValides = (r: Reglages) => r.prog in PROGRAMMES && (r.reps === 8 || r.reps === 10);
