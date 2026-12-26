import { ECHAUFFEMENT, RETOUR_CALME, SERIES, exo, type IdExo, type Mouvement } from '../data/exercices';

export type Etape =
  | { k: 'verif' }
  | { k: 'doux'; phase: 'Échauffement' | 'Retour au calme'; n: number; sur: number; m: Mouvement }
  | { k: 'presenter'; exo: IdExo; n: number; sur: number }
  | { k: 'serie'; exo: IdExo; n: number; sur: number; serie: number; cote?: 'droite' | 'gauche' }
  | { k: 'changer'; exo: IdExo; n: number; sur: number }
  | { k: 'repos'; exo: IdExo; n: number; sur: number }
  | { k: 'fin' };

/** Déroulé complet d'une séance : échauffement, exercices (2 séries, repos entre les deux), retour au calme. */
export function derouler(exos: IdExo[]): Etape[] {
  const e: Etape[] = [{ k: 'verif' }];
  ECHAUFFEMENT.forEach((m, i) => e.push({ k: 'doux', phase: 'Échauffement', n: i + 1, sur: ECHAUFFEMENT.length, m }));
  exos.forEach((id, i) => {
    const b = { exo: id, n: i + 1, sur: exos.length };
    e.push({ k: 'presenter', ...b });
    for (let s = 1; s <= SERIES; s++) {
      if (exo(id).parCote) {
        e.push({ k: 'serie', ...b, serie: s, cote: 'droite' }, { k: 'changer', ...b }, { k: 'serie', ...b, serie: s, cote: 'gauche' });
      } else e.push({ k: 'serie', ...b, serie: s });
      if (s < SERIES) e.push({ k: 'repos', ...b });
    }
  });
  RETOUR_CALME.forEach((m, i) => e.push({ k: 'doux', phase: 'Retour au calme', n: i + 1, sur: RETOUR_CALME.length, m }));
  e.push({ k: 'fin' });
  return e;
}
