import { PROGRAMMES, exo, type IdProg } from '../data/exercices';
import { prochaine, type Reglages, type Suivi } from '../lib/suivi';
import { Bouton, Page } from '../ui';

export function Choix({ reglages, regler, suivi, partir, retour }: {
  reglages: Reglages; regler: (r: Partial<Reglages>) => void; suivi: Suivi; partir: (p: IdProg, seance: number) => void; retour: () => void;
}) {
  return (
    <Page titre="Choisir ma séance" retour={retour}>
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <p className="text-[24px] font-bold">Répétitions par série :</p>
        {([8, 10] as const).map((n) => (
          <Bouton key={n} ton={reglages.reps === n ? 'bleu' : 'clair'} aria-pressed={reglages.reps === n} onClick={() => regler({ reps: n })}>{n}{n === 8 ? ' (pour débuter)' : ''}</Bouton>
        ))}
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        {Object.values(PROGRAMMES).map((p) => {
          const conseil = prochaine(suivi, p.id);
          return (
            <section key={p.id} className="rounded-3xl border-[3px] border-nuit/40 bg-white p-6">
              <h2 className="text-[30px] font-bold leading-tight">Programme {p.id} : {p.nom}</h2>
              <p className="mt-2 text-[24px] font-bold text-action">{p.rythme}, {p.duree}</p>
              <p className="mb-5 mt-3">{p.resume}</p>
              <div className="grid gap-4">
                {p.seances.map((s, i) => (
                  <Bouton key={s.titre} ton={i === conseil ? 'vert' : 'clair'} className="py-4 text-left" onClick={() => partir(p.id, i)}>
                    <span className="block text-[24px]">▶ {p.seances.length > 1 ? `Séance ${i + 1} : ${s.titre}` : 'Démarrer la séance complète'}</span>
                    <span className="mt-1 block text-[20px] font-normal">{s.exos.map((x) => exo(x).nom).join(', ')}{i === conseil && p.seances.length > 1 ? '. Conseillée maintenant.' : ''}</span>
                  </Bouton>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Page>
  );
}
