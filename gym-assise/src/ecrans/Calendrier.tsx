import { useState } from 'react';
import { PROGRAMMES, type IdProg } from '../data/exercices';
import { SUIVI_VIDE, basculer, cases, dateLisible, datesSemaine, moisTermine, semaineEnCours, total, type Suivi } from '../lib/suivi';
import { Bouton, Page, Question } from '../ui';

const RESSENTIS = { facile: 'C’était facile', bien: 'C’était bien', dur: 'C’était dur', mal: 'J’ai eu mal' };

export function Calendrier({ suivi, setSuivi, prog, retour }: { suivi: Suivi; setSuivi: (s: Suivi) => void; prog: IdProg; retour: () => void }) {
  const [demande, setDemande] = useState(false);
  const p = PROGRAMMES[prog];
  const n = total(suivi);
  const courante = semaineEnCours(suivi);
  return (
    <Page titre="Mon suivi sur 4 semaines" retour={retour}>
      <p className="mb-2 text-[26px] font-bold">{n === 0 ? 'Aucune séance notée pour le moment.' : n === 1 ? '1 séance réalisée. Beau début !' : `${n} séances réalisées. Bravo !`}</p>
      <p className="mb-6">Programme {p.id}, {p.rythme}. Une semaine manquée ? Ce n’est pas grave, reprenez quand vous voulez. Touchez une case pour la cocher ou la décocher.</p>
      {moisTermine(suivi) && <p className="mb-6 rounded-3xl border-[4px] border-ok bg-white p-5"><strong>Vos 4 semaines sont terminées.</strong> Vous pouvez commencer un nouveau mois avec le bouton en bas.</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        {suivi.semaines.map((_, w) => (
          <section key={w} className={`rounded-3xl border-[3px] bg-white p-5 ${w === courante ? 'border-action' : 'border-nuit/30'}`}>
            <h2 className="mb-4 text-[28px] font-bold">Semaine {w + 1}{w === courante && <span className="ml-3 inline-block rounded-full bg-action px-4 py-1 text-[20px] text-white">En cours</span>}</h2>
            {datesSemaine(suivi, w) && <p className="-mt-3 mb-4">{datesSemaine(suivi, w)}</p>}
            <div className="grid gap-3">
              {cases(suivi, w, prog).map((c, i) => {
                const theme = p.seances.length > 1 ? p.seances[i]?.titre : undefined;
                const titre = theme ?? p.seances[0].titre;
                return (
                  <button key={i} type="button" role="checkbox" aria-checked={!!c} onClick={() => setSuivi(basculer(suivi, w, i, titre))}
                    className={`flex min-h-[80px] items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left ${c ? 'border-ok bg-[#E3F4E7]' : 'border-nuit/50 bg-creme hover:bg-[#EAF1FC]'}`}>
                    <span aria-hidden className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[3px] text-[30px] font-bold leading-none ${c ? 'border-ok bg-ok text-white' : 'border-nuit bg-white'}`}>{c ? '✓' : ''}</span>
                    <span><strong className="block">Séance {i + 1}{c ? ` : ${c.titre}` : theme ? ` : ${theme}` : ''}</strong>{c ? `Faite le ${dateLisible(c.date)}${c.ressenti ? `. ${RESSENTIS[c.ressenti]}` : ''}` : 'À faire'}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <Bouton className="mt-8 w-full sm:w-auto" onClick={() => setDemande(true)}>Réinitialiser le mois</Bouton>
      {demande && <Question titre="Recommencer un nouveau mois ?" texte="Toutes les séances cochées seront effacées." oui="Oui, tout effacer" non="Non, garder mon suivi"
        onNon={() => setDemande(false)} onOui={() => { setSuivi(SUIVI_VIDE); setDemande(false); }} />}
    </Page>
  );
}
