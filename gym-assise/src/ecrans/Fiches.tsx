import { useEffect, useState } from 'react';
import { EXERCICES, consignes, type Exercice, type IdExo } from '../data/exercices';
import { Anatomie } from '../figures/Anatomie';
import { dire, taire } from '../lib/voix';
import { Bouton, Liste, Page } from '../ui';
import { Demo } from './Demo';

export function Ecouter({ texte, className }: { texte: string; className?: string }) {
  const [lit, setLit] = useState(false);
  useEffect(() => taire, []);
  return (
    <Bouton ton="bleu" className={className} onClick={() => {
      if (lit) { taire(); setLit(false); return; }
      setLit(true);
      dire(texte).then(() => setLit(false));
    }}>{lit ? '⏹ Arrêter la lecture' : '🔊 Écouter les consignes'}</Bouton>
  );
}

export function Muscles({ e }: { e: Exercice }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5 rounded-3xl border-2 border-[#F2420C] bg-[#FFF1EA] p-5">
      <Anatomie zones={e.zones} />
      <p className="max-w-[260px]">Muscles travaillés<strong className="mt-1 block text-[28px] leading-tight text-[#A82A00]">{e.muscle}</strong></p>
    </div>
  );
}

export function Fiches({ ouvrir, retour }: { ouvrir: (id: IdExo) => void; retour: () => void }) {
  return (
    <Page titre="Tous les exercices" retour={retour}>
      <p className="mb-6">Touchez un exercice pour voir le mouvement.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {EXERCICES.map((e) => (
          <button key={e.id} type="button" onClick={() => ouvrir(e.id)} className="overflow-hidden rounded-3xl border-2 border-nuit/50 bg-white text-left hover:border-action hover:bg-[#EAF1FC]">
            <div className="bg-white px-6 pt-4 [aspect-ratio:600/470]"><e.Dessin t={0.75} mode="faire" compact /></div>
            <div className="p-5">
              <p>{e.zone}</p>
              <h2 className="text-[28px] font-bold leading-tight text-action">{e.numero}. {e.nom}</h2>
            </div>
          </button>
        ))}
      </div>
    </Page>
  );
}

export function Fiche({ e, aller, retour }: { e: Exercice; aller: (id: IdExo) => void; retour: () => void }) {
  const suivant = EXERCICES[(EXERCICES.indexOf(e) + 1) % EXERCICES.length];
  return (
    <Page titre={`${e.numero}. ${e.nom}`} retour={retour}>
      <Ecouter texte={consignes(e)} className="mb-6 w-full sm:w-auto" />
      <Demo e={e} />
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-[28px] font-bold">Pour s’installer</h2>
          <Liste type="num" items={e.installation} />
        </div>
        <div>
          <h2 className="mb-4 text-[28px] font-bold">Le mouvement</h2>
          <Liste type="oui" items={[...e.faire, 'Soufflez pendant l’effort, inspirez au retour.']} />
        </div>
        <Muscles e={e} />
        <p className="rounded-3xl border-2 border-nuit/40 bg-white p-6"><strong>Trop difficile ?</strong> Laissez plus de mou, ou faites le même mouvement sans élastique. C’est déjà un bon exercice.</p>
      </div>
      <Bouton className="mt-8 w-full sm:w-auto" onClick={() => aller(suivant.id)}>Exercice suivant : {suivant.nom} <span aria-hidden>→</span></Bouton>
    </Page>
  );
}
