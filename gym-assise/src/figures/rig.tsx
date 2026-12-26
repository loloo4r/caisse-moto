// Squelette articulé partagé par tous les dessins : personnage, chaise, bande, poignées, flèches.
// Repère : 600 x 760. Le sol est à y = 640. De profil, le personnage regarde vers la droite.
import { createContext, useContext, type ReactNode } from 'react';

export type P = [number, number];

export const VERT = '#157A35';
export const ROUGE = '#C62828';
export const BLEU = '#1565D8';
const TRAIT = '#22304F';
const PEAU = '#F2C6A5';
const PEAU_LOIN = '#DDAE8C';
const HAUT = '#EDF1F6';
const HAUT_LOIN = '#CBD4E0';
const PANTALON = '#8C8078';
const PANTALON_LOIN = '#6E645D';
const CHAUSSURE = '#33415F';
const CHEVEUX = '#FFFFFF';
const BOIS = '#D3A06A';
const BOIS_FONCE = '#A87642';

export const SOL = 640;
const BRAS = 88;
const CUISSE = 135;
const TIBIA = 155;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const pts = (...p: P[]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');

/** Articulation à deux segments (coude ou genou). `sens` choisit le côté du pli. */
export function articuler(a: P, b: P, l1: number, l2: number, sens: 1 | -1): [P, P] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const reel = Math.hypot(dx, dy) || 1;
  const d = Math.min(Math.max(reel, Math.abs(l1 - l2) + 1), l1 + l2 - 0.1);
  const base = Math.atan2(dy, dx);
  const ouverture = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const angle = base + sens * ouverture;
  const milieu: P = [a[0] + l1 * Math.cos(angle), a[1] + l1 * Math.sin(angle)];
  return [milieu, [a[0] + (dx / reel) * d, a[1] + (dy / reel) * d]];
}

const Miroir = createContext(false);

/** Vrai quand la séance se fait sans élastique : bande et poignées disparaissent des dessins. */
export const SansElastique = createContext(false);

/** Cadre du dessin. `compact` recadre sur le personnage et masque les légendes. */
const Compact = createContext(false);

export function Scene({
  titre, miroir = false, compact = false, children,
}: { titre: string; miroir?: boolean; compact?: boolean; children: ReactNode }) {
  return (
    <svg viewBox={compact ? '0 145 600 505' : '0 0 600 760'} role="img" aria-label={titre} className="block h-full w-full">
      <Compact.Provider value={compact}>
        <Miroir.Provider value={miroir}>
          <g transform={miroir ? 'translate(600 0) scale(-1 1)' : undefined}>
            <rect x="0" y={SOL} width="600" height="8" rx="4" fill="#D9D2C5" />
            {children}
          </g>
        </Miroir.Provider>
      </Compact.Provider>
    </svg>
  );
}

/** Membre arrondi avec contour. */
function Membre({ p, l, c }: { p: P[]; l: number; c: string }) {
  const commun = { points: pts(...p), fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <>
      <polyline {...commun} stroke={TRAIT} strokeWidth={l + 6} />
      <polyline {...commun} stroke={c} strokeWidth={l} />
    </>
  );
}

function Pied({ a, r = 0, loin = false }: { a: P; r?: number; loin?: boolean }) {
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${r})`}>
      <path d="M-19 -10 L17 -10 Q26 6 50 10 Q62 14 62 26 L62 33 L-19 33 Z" fill={loin ? '#26314A' : CHAUSSURE} stroke={TRAIT} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-19 28 H62" stroke="#fff" strokeWidth="5" />
    </g>
  );
}

/** Milieu de la semelle, là où passe la bande. */
export function semelle(a: P, r: number, x = 24): P {
  const k = (r * Math.PI) / 180;
  return [a[0] + x * Math.cos(k) - 36 * Math.sin(k), a[1] + x * Math.sin(k) + 36 * Math.cos(k)];
}

export function ChaiseProfil({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={TRAIT} strokeWidth="3" strokeLinejoin="round">
      <rect x="282" y="488" width="17" height="152" rx="4" fill={BOIS_FONCE} />
      <path d="M150 640 L158 300 Q159 288 168 288 Q178 288 178 300 L172 640 Z" fill={BOIS} />
      <rect x="150" y="480" width="162" height="22" rx="9" fill={BOIS} />
    </g>
  );
}

export function ChaiseFace() {
  return (
    <g stroke={TRAIT} strokeWidth="3" strokeLinejoin="round">
      <rect x="196" y="300" width="208" height="190" rx="20" fill={BOIS} />
      <rect x="204" y="490" width="20" height="150" rx="4" fill={BOIS_FONCE} />
      <rect x="376" y="490" width="20" height="150" rx="4" fill={BOIS_FONCE} />
      <rect x="186" y="468" width="228" height="28" rx="12" fill={BOIS} />
    </g>
  );
}

function TeteProfil({ c, r = 0, triste = false }: { c: P; r?: number; triste?: boolean }) {
  return (
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${r})`}>
      <path d="M33 -4 Q47 7 44 11 Q40 14 32 12" fill={PEAU} stroke={TRAIT} strokeWidth="3" strokeLinejoin="round" />
      <circle r="37" fill={PEAU} stroke={TRAIT} strokeWidth="3" />
      <path d="M26 -25 Q8 -14 2 -12 Q4 8 -8 14 Q-12 30 -20 33 Q-42 22 -42 -4 Q-38 -44 2 -43 Q22 -42 29 -26 Z" fill={CHEVEUX} stroke={TRAIT} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-6 0 q8 -8 10 2 q0 8 -8 10" fill={PEAU} stroke={TRAIT} strokeWidth="2.5" />
      <circle cx="22" cy="-3" r="9" fill="#fff" fillOpacity=".6" stroke={TRAIT} strokeWidth="3" />
      <path d="M13 -4 L3 -3" stroke={TRAIT} strokeWidth="3" />
      <circle cx="24" cy="-2" r="3" fill={TRAIT} />
      <path d={triste ? 'M19 24 Q25 17 33 20' : 'M18 18 Q24 25 32 20'} fill="none" stroke={TRAIT} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export type PoseProfil = {
  hanche: P;
  epaule: P;
  /** Courbure du dos : positif = dos arrondi vers l'arrière. */
  dos?: number;
  tete?: P;
  teteR?: number;
  triste?: boolean;
  main: P;
  coude?: 1 | -1;
  mainLoin?: P;
  cheville: P;
  piedR?: number;
  chevilleLoin?: P;
  piedLoinR?: number;
};

export function resoudre(p: PoseProfil) {
  const [coude, main] = articuler(p.epaule, p.main, BRAS, BRAS, p.coude ?? 1);
  const [genou, cheville] = articuler(p.hanche, p.cheville, CUISSE, TIBIA, -1);
  return { coude, main, genou, cheville };
}

/** Personnage de profil. Les emplacements permettent de glisser muscles et bande entre les couches. */
export function Profil({
  pose, chaiseX = 0, surTorse, surCuisse, bande, surBras, poignee, fond,
}: {
  pose: PoseProfil; chaiseX?: number; surTorse?: ReactNode; surCuisse?: ReactNode;
  bande?: ReactNode; surBras?: ReactNode; poignee?: ReactNode; fond?: ReactNode;
}) {
  const { coude, main, genou, cheville } = resoudre(pose);
  const { hanche: h, epaule: e } = pose;
  const eL: P = [e[0] + 14, e[1] + 2];
  const visee: P = pose.mainLoin ?? [pose.main[0] + 14, pose.main[1] - 8];
  const [coudeL, mainL] = articuler(eL, visee, BRAS, BRAS, pose.coude ?? 1);
  const loin: P = pose.chevilleLoin ?? [pose.cheville[0] + 16, pose.cheville[1]];
  const [genouL, chevilleL] = articuler([h[0] + 8, h[1]], loin, CUISSE, TIBIA, -1);
  const tete: P = pose.tete ?? [e[0] + 10, e[1] - 82];
  const nx = -(e[1] - h[1]);
  const ny = e[0] - h[0];
  const n = Math.hypot(nx, ny) || 1;
  const dos = pose.dos ?? 0;
  const ctrl: P = [(h[0] + e[0]) / 2 - (nx / n) * dos * 1.6, (h[1] + e[1]) / 2 - (ny / n) * dos * 1.6];
  const torse = `M${h[0]} ${h[1]} Q${ctrl[0]} ${ctrl[1]} ${e[0]} ${e[1] + 6}`;
  const mancheL = mix(eL, coudeL, 0.42);
  const manche = mix(e, coude, 0.42);
  return (
    <>
      <ChaiseProfil x={chaiseX} />
      <Membre p={[coudeL, mainL]} l={23} c={PEAU_LOIN} />
      <Membre p={[eL, coudeL]} l={27} c={PEAU_LOIN} />
      <Membre p={[eL, mancheL]} l={34} c={HAUT_LOIN} />
      <circle cx={mainL[0]} cy={mainL[1]} r="15" fill={PEAU_LOIN} stroke={TRAIT} strokeWidth="3" />
      <Pied a={chevilleL} r={pose.piedLoinR ?? pose.piedR ?? 0} loin />
      <Membre p={[genouL, chevilleL]} l={34} c={PANTALON_LOIN} />
      <Membre p={[[h[0] + 8, h[1]], genouL]} l={46} c={PANTALON_LOIN} />
      {fond}
      <Membre p={[[e[0] + 2, e[1] - 8], [(e[0] * 1.2 + tete[0]) / 2.2, (e[1] + tete[1] * 1.2) / 2.2]]} l={24} c={PEAU} />
      <path d={torse} fill="none" stroke={TRAIT} strokeWidth="74" strokeLinecap="round" />
      <path d={torse} fill="none" stroke={HAUT} strokeWidth="68" strokeLinecap="round" />
      <TeteProfil c={tete} r={pose.teteR} triste={pose.triste} />
      {surTorse}
      <Pied a={cheville} r={pose.piedR ?? 0} />
      <Membre p={[genou, cheville]} l={37} c={PANTALON} />
      <Membre p={[h, genou]} l={51} c={PANTALON} />
      <polyline points={pts(genou, mix(genou, cheville, 0.25))} stroke={PANTALON} strokeWidth="37" strokeLinecap="round" />
      {surCuisse}
      {bande}
      <Membre p={[coude, main]} l={25} c={PEAU} />
      <Membre p={[e, coude]} l={30} c={PEAU} />
      <polyline points={pts(coude, mix(coude, main, 0.3))} stroke={PEAU} strokeWidth="25" strokeLinecap="round" />
      <Membre p={[e, manche]} l={37} c={HAUT} />
      {surBras}
      {poignee}
      <circle cx={main[0]} cy={main[1]} r="16" fill={PEAU} stroke={TRAIT} strokeWidth="3" />
    </>
  );
}

function TeteFace({ c, regard = 0, triste = false, r = 0 }: { c: P; regard?: number; triste?: boolean; r?: number }) {
  const o = regard * 15;
  return (
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${r})`}>
      <circle cx={-37 + Math.max(0, -regard) * 8} cy="4" r="8" fill={PEAU} stroke={TRAIT} strokeWidth="3" />
      <circle cx={37 - Math.max(0, regard) * 8} cy="4" r="8" fill={PEAU} stroke={TRAIT} strokeWidth="3" />
      <circle r="38" fill={PEAU} stroke={TRAIT} strokeWidth="3" />
      <path d={`M-39 2 Q-48 -46 0 -46 Q48 -46 39 2 Q34 -20 ${14 + o} -23 Q${-10 + o} -16 -30 -18 Q-36 -10 -39 2 Z`} fill={CHEVEUX} stroke={TRAIT} strokeWidth="3" strokeLinejoin="round" />
      <g transform={`translate(${o} 0)`}>
        <circle cx="-14" cy="-1" r="10" fill="#fff" fillOpacity=".6" stroke={TRAIT} strokeWidth="3" />
        <circle cx="14" cy="-1" r="10" fill="#fff" fillOpacity=".6" stroke={TRAIT} strokeWidth="3" />
        <path d="M-4 -2 Q0 -5 4 -2" fill="none" stroke={TRAIT} strokeWidth="3" />
        <circle cx="-14" cy="0" r="3.2" fill={TRAIT} />
        <circle cx="14" cy="0" r="3.2" fill={TRAIT} />
        <path d="M-3 9 Q1 13 4 9" fill="none" stroke={TRAIT} strokeWidth="2.5" strokeLinecap="round" />
        <path d={triste ? 'M-10 25 Q0 16 10 25' : 'M-11 18 Q0 29 11 18'} fill="none" stroke={TRAIT} strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
}

export type PoseFace = {
  epauleY?: number;
  /** Décalage horizontal du haut du corps (buste penché). */
  penche?: number;
  tete?: P;
  teteR?: number;
  regard?: number;
  triste?: boolean;
  coudes: [P, P];
  mains: [P, P];
  genoux?: [P, P];
  chevilles?: [P, P];
  /** Pointe de pied relevée, de 0 à 1. */
  pointes?: number;
  souffle?: number;
  mainsDerriere?: boolean;
};

export const GENOUX: [P, P] = [[262, 520], [338, 520]];
export const CHEVILLES: [P, P] = [[258, 608], [342, 608]];

export function Face({
  pose, surTorse, surCuisses, bande, poignees,
}: { pose: PoseFace; surTorse?: ReactNode; surCuisses?: ReactNode; bande?: ReactNode; poignees?: ReactNode }) {
  const y = pose.epauleY ?? 296;
  const dx = pose.penche ?? 0;
  const dy = Math.abs(dx) * 0.25;
  const signe = [-1, 1] as const;
  const epaules: [P, P] = [[242 + dx, y + (dx < 0 ? dy : -dy * 0.4)], [358 + dx, y + (dx > 0 ? dy : -dy * 0.4)]];
  const genoux = pose.genoux ?? GENOUX;
  const chevilles = pose.chevilles ?? CHEVILLES;
  const tete: P = pose.tete ?? [300 + dx * 1.35, 204 + dy];
  const s = (pose.souffle ?? 0) * 7;
  const bras = signe.map((_, i) => {
    const e = epaules[i];
    return (
      <g key={i}>
        <Membre p={[pose.coudes[i], pose.mains[i]]} l={25} c={PEAU} />
        <Membre p={[e, pose.coudes[i]]} l={30} c={PEAU} />
        <polyline points={pts(pose.coudes[i], mix(pose.coudes[i], pose.mains[i], 0.3))} stroke={PEAU} strokeWidth="25" strokeLinecap="round" />
        <Membre p={[e, mix(e, pose.coudes[i], 0.45)]} l={37} c={HAUT} />
      </g>
    );
  });
  const mains = pose.mains.map((m, i) => <circle key={i} cx={m[0]} cy={m[1]} r="17" fill={PEAU} stroke={TRAIT} strokeWidth="3" />);
  const torse = `M${epaules[0][0] - 8} ${epaules[0][1] - 14} Q${300 + dx} ${y - 34} ${epaules[1][0] + 8} ${epaules[1][1] - 14}
    Q${362 + dx * 0.7 + s} ${380} 358 478 L242 478 Q${238 + dx * 0.7 - s} ${380} ${epaules[0][0] - 8} ${epaules[0][1] - 14} Z`;
  return (
    <>
      <ChaiseFace />
      <Membre p={[[300 + dx * 1.05, y - 12], [300 + dx * 1.2, (y + tete[1]) / 2 + 6]]} l={30} c={PEAU} />
      <path d={torse} fill={HAUT} stroke={TRAIT} strokeWidth="3" strokeLinejoin="round" />
      <TeteFace c={tete} regard={pose.regard} triste={pose.triste} r={pose.teteR} />
      {surTorse}
      {pose.mainsDerriere && <>{bras}{mains}</>}
      {signe.map((_, i) => {
        const c = chevilles[i];
        const lev = pose.pointes ?? 0;
        return (
          <g key={i}>
            <Membre p={[genoux[i], c]} l={39} c={PANTALON} />
            <path d={`M${c[0] - 21} ${c[1] - 4} H${c[0] + 21} L${c[0] + 25} ${c[1] + 18 - lev * 10} Q${c[0] + 25} ${c[1] + 32} ${c[0] + 14} ${c[1] + 32} H${c[0] - 14} Q${c[0] - 25} ${c[1] + 32} ${c[0] - 25} ${c[1] + 18 - lev * 10} Z`} fill={CHAUSSURE} stroke={TRAIT} strokeWidth="3" />
            <path d={`M${c[0] - 18} ${c[1] + 28 - lev * 14} H${c[0] + 18}`} stroke="#fff" strokeWidth={5 + lev * 8} strokeLinecap="round" />
            <Membre p={[[i ? 330 : 270, 470], genoux[i]]} l={56} c={PANTALON} />
          </g>
        );
      })}
      {surCuisses}
      {bande}
      {!pose.mainsDerriere && bras}
      {poignees}
      {!pose.mainsDerriere && mains}
    </>
  );
}

/** Muscle sollicité : halo + cœur rouge-orangé. `force` (0 à 1) suit l'effort. */
export function Muscle({ d, l = 20, force = 1 }: { d: string; l?: number; force?: number }) {
  const c = { d, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <g className="muscle">
      <path {...c} stroke="#FF6A2B" strokeOpacity={0.2 + 0.25 * force} strokeWidth={l + 14} />
      <path {...c} stroke="#F2420C" strokeWidth={l} />
      <path {...c} stroke="#FFB07A" strokeOpacity={0.5 + 0.5 * force} strokeWidth={l * 0.28} />
    </g>
  );
}

/** Bande bleue ; `mou` fait pendre le brin. */
export function Bande({ p, mou = 0, l = 13 }: { p: P[]; mou?: number; l?: number }) {
  if (useContext(SansElastique)) return null;
  const d = p.length === 2
    ? `M${p[0]} Q${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2 + mou * 2} ${p[1]}`
    : `M${p.map(String).join(' L')}`;
  const c = { d, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <>
      <path {...c} stroke="#0B3C8A" strokeWidth={l + 4} />
      <path {...c} stroke={BLEU} strokeWidth={l} />
      <path {...c} stroke="#7DB2FF" strokeWidth={l * 0.2} />
    </>
  );
}

/** Point où la bande s'accroche à la poignée. */
export function attache(main: P, vers: P, d = 40): P {
  const n = Math.hypot(vers[0] - main[0], vers[1] - main[1]) || 1;
  return [main[0] + ((vers[0] - main[0]) / n) * d, main[1] + ((vers[1] - main[1]) / n) * d];
}

/** Poignée noire : barre tenue en main, sangle en triangle et anneau du côté de la bande. */
export function Poignee({ main, vers }: { main: P; vers: P }) {
  if (useContext(SansElastique)) return null;
  const a = (Math.atan2(vers[1] - main[1], vers[0] - main[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${main[0]} ${main[1]}) rotate(${a})`}>
      <path d="M0 -25 L36 -3 M0 25 L36 3" stroke="#111" strokeWidth="6" strokeLinecap="round" />
      <circle cx="38" cy="0" r="7" fill="#fff" stroke="#111" strokeWidth="5" />
      <rect x="-9" y="-31" width="18" height="62" rx="9" fill="#151515" stroke="#fff" strokeWidth="2" />
    </g>
  );
}

/** Grosse flèche. 2 points = droite, 3 points = courbe. */
export function Fleche({ p, c = VERT, l = 15, toujours = false }: { p: P[]; c?: string; l?: number; toujours?: boolean }) {
  const compact = useContext(Compact);
  if (compact && !toujours) return null;
  const fin = p[p.length - 1];
  const avant = p[p.length - 2];
  const n = Math.hypot(fin[0] - avant[0], fin[1] - avant[1]) || 1;
  const u: P = [(fin[0] - avant[0]) / n, (fin[1] - avant[1]) / n];
  const T = l * 2;
  const base: P = [fin[0] - u[0] * T, fin[1] - u[1] * T];
  const tige = p.length === 2 ? `M${p[0]} L${base}` : `M${p[0]} Q${p[1]} ${base}`;
  const g: P = [base[0] - u[1] * T * 0.75, base[1] + u[0] * T * 0.75];
  const d: P = [base[0] + u[1] * T * 0.75, base[1] - u[0] * T * 0.75];
  const tete = `M${g} L${fin} L${d} Z`;
  return (
    <g className="fleche" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={tige} stroke="#fff" strokeWidth={l + 9} />
      <path d={tete} stroke="#fff" strokeWidth="9" fill="#fff" />
      <path d={tige} stroke={c} strokeWidth={l} />
      <path d={tete} fill={c} stroke={c} strokeWidth="2" />
    </g>
  );
}

const TAILLE = 31;

/** Légende sur fond plein, centrée en (x, y). Reste lisible quand le dessin est retourné. */
export function Legende({ x, y, t, c = VERT }: { x: number; y: number; t: string; c?: string }) {
  const compact = useContext(Compact);
  const miroir = useContext(Miroir);
  if (compact) return null;
  const lignes = t.split('\n');
  const w = Math.max(...lignes.map((s) => s.length)) * TAILLE * 0.655 + 26;
  const h = lignes.length * 36 + 14;
  return (
    <g transform={miroir ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="12" fill={c} stroke="#fff" strokeWidth="4" />
      {lignes.map((s, i) => (
        <text key={s} x={x} y={y - h / 2 + 35 + i * 36} textAnchor="middle" fill="#fff" fontSize={TAILLE} fontWeight="700">{s}</text>
      ))}
    </g>
  );
}

/** Croix rouge posée sur le point fautif. */
export function Croix({ p }: { p: P }) {
  return (
    <g transform={`translate(${p[0]} ${p[1]})`}>
      <circle r="21" fill="#fff" stroke={ROUGE} strokeWidth="6" />
      <path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke={ROUGE} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

export type PropsDessin = {
  /** Avancement du mouvement : 0 = début, 1 = fin. */
  t: number;
  mode: 'faire' | 'erreur';
  compact?: boolean;
  miroir?: boolean;
};
