import { PROGRAMMES, exo, type IdProg } from '../data/exercices';
import { conseilRepos, prochaine, type Reglages, type Suivi } from '../lib/suivi';
import { Bouton, Options, Page } from '../ui';

export function Choix({ reglages, regler, suivi, partir, retour }: {
  reglages: Reglages; regler: (r: Partial<Reglages>) => void; suivi: Suivi; partir: (p: IdProg, seance: number) => void; retour: () => void;
}) {
  const repos = conseilRepos(suivi, reglages.prog);
  return (
    <Page titre="Choisir ma séance" retour={retour}>
      {repos && <p className="mb-6 rounded-3xl border-[3px] border-action bg-white p-5">{repos}</p>}
      <div className="mb-8 flex flex-wrap gap-x-12 gap-y-6">
        <Options titre="Mon matériel" valeur={reglages.sans} choisir={(sans) => regler({ sans })} options={[[false, 'Avec élastique'], [true, 'Sans élastique']]} />
        <Options titre="Répétitions par série" valeur={reglages.reps} choisir={(reps) => regler({ reps })} options={[[8, '8 (pour débuter)'], [10, '10']]} />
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
