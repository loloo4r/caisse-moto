// Encart anatomique : silhouette de face et de dos avec la zone travaillée en rouge-orangé.
export type Zone = 'dos' | 'pectoraux' | 'triceps' | 'biceps' | 'epaules' | 'hautDos' | 'quadriceps' | 'fessiers' | 'hanches';

const FACE: Partial<Record<Zone, string>> = {
  pectoraux: 'M37 49 Q46 56 49 49 M63 49 Q54 56 51 49',
  biceps: 'M24 54 L21 66 M76 54 L79 66',
  epaules: 'M29 40 L27 45 M71 40 L73 45',
  quadriceps: 'M42 98 L41 118 M58 98 L59 118',
  hanches: 'M34 88 L33 98 M66 88 L67 98',
};
const DOS: Partial<Record<Zone, string>> = {
  dos: 'M42 50 L45 68 M58 50 L55 68',
  triceps: 'M24 52 L21 66 M76 52 L79 66',
  epaules: 'M29 40 L27 45 M71 40 L73 45',
  hautDos: 'M38 41 L48 36 M62 41 L52 36',
  fessiers: 'M41 88 L42 91 M59 88 L58 91',
};

function Corps({ x, zones, nom }: { x: number; zones: string[]; nom: string }) {
  return (
    <g transform={`translate(${x} 0)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[['#22304F', 3], ['#F2DCCB', 0]].map(([c, b]) => (
        <g key={c} stroke={c as string}>
          <path d="M50 26 V36" strokeWidth={10 + +b} />
          <path d="M29 43 L22 68 L19 90 M71 43 L78 68 L81 90" strokeWidth={11 + +b} />
          <path d="M42 92 L41 122 L42 156 M58 92 L59 122 L58 156" strokeWidth={15 + +b} />
          <path d="M34 44 H66 L62 70 L64 88 H36 L38 70 Z" fill={c as string} strokeWidth={9 + +b} />
          <circle cx="50" cy="16" r="10" fill={c as string} strokeWidth={b} />
        </g>
      ))}
      {zones.map((d) => <g key={d}><path d={d} stroke="#FF6A2B" strokeOpacity=".35" strokeWidth="15" /><path d={d} stroke="#F2420C" strokeWidth="9" /></g>)}
      <text x="50" y="186" textAnchor="middle" fontSize="19" fontWeight="700" fill="#14213D">{nom}</text>
    </g>
  );
}

export function Anatomie({ zones }: { zones: Zone[] }) {
  const garder = (t: Partial<Record<Zone, string>>) => zones.map((z) => t[z]).filter((d): d is string => !!d);
  return (
    <svg viewBox="0 0 200 194" className="h-52 w-auto shrink-0" role="img" aria-label="Zone du corps travaillée">
      <Corps x={0} zones={garder(FACE)} nom="Devant" />
      <Corps x={100} zones={garder(DOS)} nom="Derrière" />
    </svg>
  );
}
