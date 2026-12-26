import { useState } from 'react';
import type { Exercice } from '../data/exercices';
import { EFFORT_S, RETOUR_S } from '../data/exercices';
import { doux, useChrono } from '../lib/hooks';
import { Bouton } from '../ui';

const PAUSE = 1;
const CYCLE = EFFORT_S + PAUSE + RETOUR_S + PAUSE;
const position = (s: number) => {
  const x = s % CYCLE;
  return x < EFFORT_S + PAUSE ? doux(x / EFFORT_S) : 1 - doux((x - EFFORT_S - PAUSE) / RETOUR_S);
};
const reduit = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Le dessin d'un exercice : À faire (animé, avec commandes) et À ne pas faire. */
export function Demo({ e }: { e: Exercice }) {
  const [joue, setJoue] = useState(!reduit);
  const [vue, setVue] = useState<'faire' | 'erreur'>('faire');
  const [s, setS] = useChrono(joue);
  const t = position(s);
  const aller = (x: number) => { setVue('faire'); setJoue(false); setS(x); };
  const etat = t < 0.02 ? 'Position 1 : DÉBUT' : t > 0.98 ? 'Position 2 : FIN' : 'Mouvement en cours';
  const cadre = 'flex-col overflow-hidden rounded-3xl border-[6px] bg-white';
  const dessin = 'mx-auto w-full max-w-[540px] px-1 [aspect-ratio:600/760]';
  return (
    <section>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:hidden">
        <Bouton ton={vue === 'faire' ? 'vert' : 'clair'} aria-pressed={vue === 'faire'} className="px-2" onClick={() => setVue('faire')}>À faire ✅</Bouton>
        <Bouton ton={vue === 'erreur' ? 'rouge' : 'clair'} aria-pressed={vue === 'erreur'} className="px-2" onClick={() => setVue('erreur')}>À ne pas faire ❌</Bouton>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className={`${cadre} border-ok ${vue === 'faire' ? 'flex' : 'hidden lg:flex'}`}>
          <p className="bg-ok px-4 py-2 text-center text-[24px] font-bold text-white">À FAIRE ✅</p>
          <p className="pt-3 text-center text-[22px] font-bold">{etat}</p>
          <div className={dessin}><e.Dessin t={t} mode="faire" /></div>
          <div className="grid grid-cols-2 gap-3 p-4">
            <Bouton ton="bleu" className="col-span-2" onClick={() => setJoue(!joue)}>{joue ? '⏸ Pause' : '▶ Lecture'}</Bouton>
            <Bouton className="px-2" onClick={() => aller(0)}>Voir Début</Bouton>
            <Bouton className="px-2" onClick={() => aller(EFFORT_S + PAUSE / 2)}>Voir Fin</Bouton>
          </div>
        </div>
        <div className={`${cadre} border-non ${vue === 'erreur' ? 'flex' : 'hidden lg:flex'}`}>
          <p className="bg-non px-4 py-2 text-center text-[24px] font-bold text-white">À NE PAS FAIRE ❌</p>
          <p className="pt-3 text-center text-[22px] font-bold">La mauvaise posture</p>
          <div className={dessin}><e.Dessin t={1} mode="erreur" /></div>
          <div className="p-4 pt-2"><Liste2 items={e.eviter} /></div>
        </div>
      </div>
    </section>
  );
}

function Liste2({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-2 pl-7">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}
