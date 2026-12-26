import { App as Natif } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { useEffect, useRef, useState } from 'react';
import { PROGRAMMES, exo, type IdExo, type IdProg } from './data/exercices';
import { Calendrier } from './ecrans/Calendrier';
import { Choix } from './ecrans/Choix';
import { Fiche, Fiches } from './ecrans/Fiches';
import { Reglage } from './ecrans/Reglage';
import { Seance } from './ecrans/Seance';
import { REGLAGES_DEFAUT, SUIVI_VIDE, ecrire, lire, noterSeance, reglagesValides, suiviValide, type Reglages, type Suivi } from './lib/suivi';
import { dire, taire, voixDisponible } from './lib/voix';
import { Bouton } from './ui';

type Ecran =
  | { e: 'accueil' | 'fiches' | 'reglage' | 'calendrier' | 'choix' }
  | { e: 'fiche'; id: IdExo }
  | { e: 'seance'; prog: IdProg; n: number };

const CLE_SUIVI = 'gym-assise:suivi';
const CLE_REGLAGES = 'gym-assise:reglages';

export function App() {
  const [ecran, setEcran] = useState<Ecran>({ e: 'accueil' });
  const [suivi, setSuivi] = useState<Suivi>(() => lire(CLE_SUIVI, SUIVI_VIDE, suiviValide));
  const [reglages, setReglages] = useState<Reglages>(() => lire(CLE_REGLAGES, REGLAGES_DEFAUT, reglagesValides));
  const [quitter, setQuitter] = useState(false);
  const [voixOk, setVoixOk] = useState(true);
  const [sauve, setSauve] = useState(true);

  useEffect(() => { setSauve(ecrire(CLE_SUIVI, suivi)); }, [suivi]);
  useEffect(() => { ecrire(CLE_REGLAGES, reglages); }, [reglages]);
  useEffect(() => { voixDisponible().then(setVoixOk); }, []);

  const aller = (x: Ecran) => { taire(); setQuitter(false); setEcran(x); window.scrollTo(0, 0); };
  const accueil = () => aller({ e: 'accueil' });
  const regler = (r: Partial<Reglages>) => setReglages((x) => ({ ...x, ...r }));

  const retour = () => {
    if (ecran.e === 'accueil') Natif.exitApp();
    else if (ecran.e === 'seance') setQuitter(true);
    else if (ecran.e === 'fiche') aller({ e: 'fiches' });
    else accueil();
  };
  const refRetour = useRef(retour);
  refRetour.current = retour;
  // Bouton « retour » du téléphone Android.
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const abo = Natif.addListener('backButton', () => refRetour.current());
    return () => { abo.then((a) => a.remove()); };
  }, []);

  return (
    <main className="mx-auto max-w-[1180px] px-4 pb-12 pt-5 sm:px-8 sm:pt-8">
      {ecran.e === 'accueil' && (
        <>
          <h1 className="text-[36px] font-bold leading-tight sm:text-[44px]">Ma Gym Assise</h1>
          <p className="mb-7 mt-2 text-[24px]">Bonjour ! Que souhaitez-vous faire ?</p>
          <nav className="grid gap-5 lg:grid-cols-2">
            <Bouton ton="vert" className="min-h-[116px] text-left text-[28px]" onClick={() => aller({ e: 'choix' })}>▶️ Démarrer ma séance guidée</Bouton>
            <Bouton ton="bleu" className="min-h-[116px] text-left text-[28px]" onClick={() => aller({ e: 'fiches' })}>📘 Voir tous les exercices<span className="mt-1 block text-[20px] font-normal">Fiches visuelles : faire / ne pas faire</span></Bouton>
            <Bouton className="min-h-[116px] text-left text-[28px]" onClick={() => aller({ e: 'reglage' })}>🛠️ Régler mon élastique bleu et sécurité</Bouton>
            <Bouton className="min-h-[116px] text-left text-[28px]" onClick={() => aller({ e: 'calendrier' })}>📅 Mon calendrier de suivi<span className="mt-1 block text-[20px] font-normal">4 semaines</span></Bouton>
          </nav>
          <section className="mt-8 rounded-3xl border-2 border-nuit/40 bg-white p-6">
            <h2 className="text-[28px] font-bold">Coach vocal</h2>
            <p className="my-3">{voixOk ? 'Il compte les répétitions et vous rappelle de souffler.' : 'Aucune voix française n’a été trouvée sur cet appareil. Ajoutez-la dans les réglages de l’appareil : « Synthèse vocale » sur Android, « Heure et langue », puis « Voix » sur Windows. L’application fonctionne aussi sans la voix.'}</p>
            <div className="flex flex-wrap gap-4">
              <Bouton aria-pressed={reglages.voix} onClick={() => { taire(); regler({ voix: !reglages.voix }); }}>{reglages.voix ? '🔊 Voix active : la couper' : '🔇 Voix coupée : l’activer'}</Bouton>
              <Bouton onClick={() => dire('Bonjour. Je suis votre coach. Pensez à souffler pendant l’effort.')}>Essayer la voix</Bouton>
            </div>
          </section>
          {!sauve && <p className="mt-6 rounded-3xl border-2 border-non bg-white p-5">Attention : votre suivi ne peut pas être enregistré ici. Il sera perdu à la fermeture.</p>}
        </>
      )}
      {ecran.e === 'fiches' && <Fiches retour={retour} ouvrir={(id) => aller({ e: 'fiche', id })} />}
      {ecran.e === 'fiche' && <Fiche key={ecran.id} e={exo(ecran.id)} retour={retour} aller={(id) => aller({ e: 'fiche', id })} />}
      {ecran.e === 'reglage' && <Reglage retour={retour} />}
      {ecran.e === 'calendrier' && <Calendrier suivi={suivi} setSuivi={setSuivi} prog={reglages.prog} retour={retour} />}
      {ecran.e === 'choix' && <Choix reglages={reglages} regler={regler} suivi={suivi} retour={retour} partir={(prog, n) => { regler({ prog }); aller({ e: 'seance', prog, n }); }} />}
      {ecran.e === 'seance' && (
        <Seance seance={PROGRAMMES[ecran.prog].seances[ecran.n]} reps={reglages.reps} voix={reglages.voix} setVoix={(voix) => regler({ voix })}
          finie={() => setSuivi((s) => noterSeance(s, PROGRAMMES[ecran.prog].seances[ecran.n].titre, ecran.prog))}
          quitter={accueil} calendrier={() => aller({ e: 'calendrier' })} demandeQuitter={quitter} setDemandeQuitter={setQuitter} />
      )}
    </main>
  );
}
