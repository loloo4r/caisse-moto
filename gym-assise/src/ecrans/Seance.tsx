import { useEffect, useMemo, useState } from 'react';
import { adapter, EFFORT_S, REPOS, RETOUR_S, consignes, exo, type Mouvement, type Seance as TypeSeance } from '../data/exercices';
import { Doux, INSPIRE, souffle } from '../figures/Doux';
import { SansElastique } from '../figures/rig';
import type { Reglages, Ressenti } from '../lib/suivi';
import { derouler, type Etape } from '../lib/etapes';
import { doux, useChrono, useEcranAllume, useUneFois } from '../lib/hooks';
import { bip, dire, taire } from '../lib/voix';
import { Bouton, Liste, Question } from '../ui';
import { Demo } from './Demo';
import { Ecouter, Muscles } from './Fiches';

const PREPARATION = 10;
const CHANGER = 20;

type Commun = { voix: boolean; pause: boolean; setPause: (p: boolean) => void; suite: () => void; sans: boolean; voixOk: boolean };

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Dit `texte` à l'arrivée sur l'étape si le coach vocal est actif. */
function useAnnonce(voix: boolean, texte: string) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (voix) dire(texte); return taire; }, []);
}

const DUO = 'grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8';
const DESSIN = 'dessin-seance w-full rounded-3xl border-[6px] border-ok bg-white p-1 [aspect-ratio:600/505]';

function Jauge({ part, c }: { part: number; c: string }) {
  return (
    <div className="h-7 overflow-hidden rounded-full border-2 border-nuit bg-white">
      <div className="h-full origin-left" style={{ background: c, transform: `scaleX(${part})` }} />
    </div>
  );
}

function BoutonPause({ pause, setPause }: Commun) {
  return <Bouton ton="bleu" onClick={() => setPause(!pause)}>{pause ? '▶ Reprendre' : '⏸ Pause'}</Bouton>;
}

function Verif({ suite, voix, sans }: Commun) {
  useAnnonce(voix, 'Bonjour. Avant de commencer, vérifiez votre installation. Quand tout est prêt, appuyez sur le bouton vert.');
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-[34px] font-bold leading-tight">Avant de commencer</h1>
      <Liste type="oui" items={[
        'Je me sens bien aujourd’hui.',
        'Ma chaise est stable et calée contre un mur.',
        'Je porte des chaussures fermées qui ne glissent pas.',
        ...(sans ? [] : ['Ma bande est en bon état et réglée douce (un seul brin, avec du mou).']),
        'J’ai un verre d’eau et mon téléphone à portée de main.',
      ]} />
      <Bouton ton="vert" className="mt-8 w-full text-[26px]" onClick={suite}>Tout est prêt, je commence</Bouton>
    </div>
  );
}

function EtapeDouce({ phase, n, sur, m, ...c }: Commun & { phase: string; n: number; sur: number; m: Mouvement }) {
  const [s] = useChrono(!c.pause);
  useAnnonce(c.voix, `${n === 1 ? `${phase}. ` : ''}${m.nom}. ${m.texte}`);
  useUneFois(s >= m.duree, c.suite);
  const inspire = s % 10 < INSPIRE;
  return (
    <div className={DUO}>
      <div className={DESSIN}><Doux id={m.id} s={s} /></div>
      <div className="space-y-5">
        <p className="font-bold">{phase} : mouvement {n} sur {sur}</p>
        <h1 className="text-[32px] font-bold leading-tight">{m.nom}</h1>
        <p className="text-[24px]">{m.texte}</p>
        {m.respiration && (
          <div className="flex items-center gap-5">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center">
              <div className={`h-28 w-28 rounded-full ${inspire ? 'bg-action' : 'bg-ok'}`} style={{ transform: `scale(${0.4 + 0.6 * souffle(s)})` }} />
            </div>
            <p className={`text-[32px] font-bold ${inspire ? 'text-action' : 'text-ok'}`}>{inspire ? 'Inspirez' : 'Soufflez'}</p>
          </div>
        )}
        <Jauge part={Math.min(1, s / m.duree)} c="#0F4FB5" />
        <p className="text-[24px]">Encore <strong>{Math.max(0, Math.ceil(m.duree - s))} secondes</strong></p>
        <div className="grid gap-4 sm:grid-cols-2"><BoutonPause {...c} /><Bouton onClick={c.suite}>Continuer <span aria-hidden>→</span></Bouton></div>
      </div>
    </div>
  );
}

function Presenter({ e, ...c }: Commun & { e: Extract<Etape, { k: 'presenter' }> }) {
  const x = adapter(exo(e.exo), c.sans);
  useAnnonce(c.voix, `Exercice ${e.n} sur ${e.sur}. ${consignes(x)} Quand vous êtes prêt, appuyez sur le bouton vert.`);
  return (
    <>
      <p className="font-bold">Exercice {e.n} sur {e.sur}</p>
      <h1 className="mb-5 text-[34px] font-bold leading-tight">{x.nom}</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Bouton ton="vert" className="text-[24px]" onClick={c.suite}>Je suis en place, on y va</Bouton>
        <Ecouter texte={consignes(x)} />
      </div>
      <div className="mb-8 max-w-3xl"><h2 className="mb-4 text-[28px] font-bold">Pour s’installer</h2><Liste type="num" items={x.installation} /></div>
      <Demo e={x} />
      <div className="my-8 grid gap-8 lg:grid-cols-2">
        <Liste type="oui" items={x.faire} />
        <Muscles e={x} />
      </div>
      <Bouton ton="vert" className="w-full text-[24px]" onClick={c.suite}>Je suis en place, on y va</Bouton>
    </>
  );
}

function Serie({ e, reps, ...c }: Commun & { e: Extract<Etape, { k: 'serie' }>; reps: number }) {
  const x = adapter(exo(e.exo), c.sans);
  const [s] = useChrono(!c.pause);
  const T = EFFORT_S + RETOUR_S;
  const u = s - PREPARATION;
  const enPlace = u < 0;
  const phase = enPlace ? -1 : Math.min(reps * 2, Math.floor(u / T) * 2 + (u % T < EFFORT_S ? 0 : 1));
  const rep = Math.min(reps, Math.floor(Math.max(0, phase) / 2) + 1);
  const effort = phase % 2 === 0;
  const local = u % T;
  const t = enPlace || phase >= reps * 2 ? 0 : effort ? doux(local / EFFORT_S) : 1 - doux((local - EFFORT_S) / RETOUR_S);
  const cote = e.cote ? `, jambe ${e.cote}` : '';
  useAnnonce(c.voix, `Série ${e.serie}${cote}. ${x.poignees ? 'Prenez les poignées' : e.exo === 'genoux' ? 'Tenez la chaise' : 'Mettez-vous en place'}.`);
  const decompte = enPlace && u > -3 ? Math.ceil(-u) : 0;
  useEffect(() => {
    if (!c.voix || !decompte) return;
    if (c.voixOk) dire(String(decompte), 1); else bip(440);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decompte]);
  useEffect(() => {
    if (!c.voix || phase < 0 || phase >= reps * 2) return;
    if (!c.voixOk) { bip(effort ? 660 : 330); return; }
    if (effort) dire(phase === 0 ? `Un, ${x.effort.toLowerCase()}, soufflez` : `${rep === reps ? 'Dernière' : rep}, soufflez`, 1);
    else dire('Inspirez', 0.9);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);
  useUneFois(phase >= reps * 2, c.suite);
  const couleur = effort ? '#157A35' : '#0F4FB5';
  return (
    <div className={DUO}>
      <div className={DESSIN}><x.Dessin t={t} mode="faire" compact miroir={e.cote === 'gauche'} /></div>
      <div className="space-y-4">
        <p className="font-bold">{x.nom} : série {e.serie} sur 2{cote}</p>
        {enPlace ? (
          <div className="rounded-3xl border-[4px] border-nuit bg-white p-5">
            <p className="text-[32px] font-bold leading-tight">Mettez-vous en place</p>
            <p className="mt-2 text-[24px]">Départ dans <strong>{Math.ceil(-u)}</strong></p>
          </div>
        ) : (
          <div className="rounded-3xl p-5 text-white" style={{ background: couleur }}>
            <div className="flex flex-wrap items-center justify-between gap-x-3">
              <p className="text-[36px] font-bold leading-none">{effort ? 'Soufflez' : 'Inspirez'}</p>
              <p className="whitespace-nowrap text-[24px]"><strong className="text-[44px] leading-none">{rep}</strong> sur {reps}</p>
            </div>
            <p className="mb-3 mt-1 text-[24px]">{effort ? x.effort : x.retour} lentement</p>
            <Jauge part={t} c={effort ? '#7BD494' : '#8DB8F5'} />
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2"><BoutonPause {...c} /><Bouton onClick={c.suite}>Série terminée <span aria-hidden>→</span></Bouton></div>
        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          <div><p className="mb-2 font-bold text-ok">À faire</p><Liste type="oui" items={x.faire.slice(0, 2)} /></div>
          <div><p className="mb-2 font-bold text-non">À ne pas faire</p><Liste type="non" items={x.eviter.slice(0, 2)} /></div>
        </div>
      </div>
    </div>
  );
}

function Repos({ court, titre, texte, ...c }: Commun & { court: boolean; titre: string; texte: string }) {
  const [s, setS] = useChrono(!c.pause);
  const duree = court ? CHANGER : REPOS;
  useAnnonce(c.voix, `${titre}. ${texte}`);
  useUneFois(s >= duree, c.suite);
  const reste = Math.max(0, Math.ceil(duree - s));
  useUneFois(!court && reste === 10, () => { if (c.voix) dire('Encore dix secondes. Préparez-vous.'); });
  return (
    <div className="mx-auto max-w-2xl space-y-6 text-center">
      <h1 className="text-[36px] font-bold leading-tight">{titre}</h1>
      <p className="text-[24px]">{texte}</p>
      <p className="text-[110px] font-bold leading-none text-action" role="timer">{mmss(reste)}</p>
      <Jauge part={Math.min(1, Math.max(0, s / duree))} c="#0F4FB5" />
      <Bouton ton="vert" className="w-full text-[26px]" onClick={c.suite}>Passer / Continuer <span aria-hidden>→</span></Bouton>
      <div className="grid gap-4 sm:grid-cols-2"><BoutonPause {...c} /><Bouton onClick={() => setS((x) => x - 30)}>+ 30 secondes de repos</Bouton></div>
    </div>
  );
}

const CONSEILS: Record<Ressenti, string> = {
  facile: 'Très bien ! Gardez la même douceur et ralentissez encore le retour du mouvement.',
  bien: 'Parfait, gardez exactement ces réglages la prochaine fois.',
  dur: 'La prochaine séance se fera avec 8 répétitions. Laissez aussi plus de mou ou travaillez sans élastique.',
  mal: 'Ne refaites pas le mouvement qui a fait mal. Si la douleur persiste, parlez-en à votre médecin ou à votre kinésithérapeute.',
};

function Fin({ voix, reps, regler, ressentir, terminer, calendrier }: {
  voix: boolean; reps: number; regler: (r: Partial<Reglages>) => void; ressentir: (r: Ressenti) => void; terminer: () => void; calendrier: () => void;
}) {
  const [r, setR] = useState<Ressenti>();
  useAnnonce(voix, 'Bravo, votre séance est terminée. Elle est notée dans votre calendrier. Comment était-ce ?');
  const choisir = (x: Ressenti) => {
    setR(x);
    ressentir(x);
    if (x === 'dur') regler({ reps: 8 });
    if (voix) dire(CONSEILS[x]);
  };
  return (
    <div className="mx-auto max-w-2xl space-y-6 text-center">
      <h1 className="text-[42px] font-bold leading-tight">Bravo, séance terminée !</h1>
      <p className="text-[24px]">Elle est notée dans votre calendrier. Buvez un peu d’eau et restez assis une minute avant de vous lever.</p>
      <section className="rounded-3xl border-[3px] border-nuit/40 bg-white p-5">
        <h2 className="mb-4 text-[28px] font-bold">Comment était-ce ?</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {([['facile', 'Facile'], ['bien', 'Bien'], ['dur', 'Trop dur'], ['mal', 'J’ai eu mal']] as const).map(([k, nom]) => (
            <Bouton key={k} ton={r === k ? 'bleu' : 'clair'} aria-pressed={r === k} onClick={() => choisir(k)}>{nom}</Bouton>
          ))}
        </div>
        {r && <p className="mt-5 text-[24px]" role="status">{CONSEILS[r]}</p>}
        {r === 'facile' && (reps === 8
          ? <Bouton className="mt-4 w-full" onClick={() => regler({ reps: 10 })}>Passer à 10 répétitions</Bouton>
          : <p className="mt-3 font-bold">Prochaine séance : 10 répétitions.</p>)}
      </section>
      <Bouton ton="vert" className="w-full" onClick={calendrier}>📅 Voir mon calendrier</Bouton>
      <Bouton className="w-full" onClick={terminer}>Retour à l’accueil</Bouton>
    </div>
  );
}

export function Seance({ seance, depart, avancer, reglages, regler, voixOk, ressentir, finie, quitter, calendrier, demandeQuitter, setDemandeQuitter }: {
  seance: TypeSeance; depart: number; avancer: (etape: number) => void; reglages: Reglages; regler: (r: Partial<Reglages>) => void;
  voixOk: boolean; ressentir: (r: Ressenti) => void; finie: () => void; quitter: () => void; calendrier: () => void;
  demandeQuitter: boolean; setDemandeQuitter: (d: boolean) => void;
}) {
  const etapes = useMemo(() => derouler(seance.exos), [seance]);
  const { voix, reps, sans } = reglages;
  const [i, setI] = useState(() => Math.min(depart, etapes.length - 2));
  // Une séance reprise attend un appui avant de repartir.
  const [enPause, setPause] = useState(depart > 0);
  const e = etapes[i];
  const pause = enPause || demandeQuitter;
  useEcranAllume();
  useUneFois(e.k === 'fin', finie);
  useEffect(() => { window.scrollTo(0, 0); if (e.k !== 'fin') avancer(i); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (pause) taire(); }, [pause]);
  useEffect(() => {
    const cacher = () => { if (document.hidden) { setPause(true); taire(); } };
    document.addEventListener('visibilitychange', cacher);
    return () => document.removeEventListener('visibilitychange', cacher);
  }, []);
  const minutee = e.k === 'doux' || e.k === 'serie' || e.k === 'repos' || e.k === 'changer';
  // Barre d'espace : pause ou reprise (sauf si un bouton est sélectionné au clavier).
  useEffect(() => {
    const touche = (k: KeyboardEvent) => {
      if (k.code !== 'Space' || k.repeat || !minutee || demandeQuitter || (k.target as HTMLElement).closest?.('button')) return;
      k.preventDefault();
      setPause((p) => !p);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [minutee, demandeQuitter]);
  const suite = () => { setPause(false); setI((x) => (x === i ? x + 1 : x)); };
  const c = { voix, pause, setPause, suite, sans, voixOk };
  const suivante = etapes[i + 1];
  return (
    <SansElastique.Provider value={sans}>
      {e.k !== 'fin' && (
        <header className="mb-5">
          <div className="mb-4 grid grid-cols-2 gap-3 sm:flex">
            <Bouton className="px-2 sm:px-6" onClick={() => setDemandeQuitter(true)}>⏹ Arrêter</Bouton>
            <Bouton className="px-2 sm:px-6" aria-pressed={voix} aria-label="Coach vocal" onClick={() => { if (voix) taire(); regler({ voix: !voix }); }}>{voix ? '🔊 Voix' : '🔇 Muet'}</Bouton>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-nuit/15" role="progressbar" aria-label="Avancement de la séance" aria-valuenow={i} aria-valuemin={0} aria-valuemax={etapes.length - 1}>
            <div className="h-full bg-nuit" style={{ width: `${(i / (etapes.length - 1)) * 100}%` }} />
          </div>
        </header>
      )}
      <div key={i}>
        {e.k === 'verif' && <Verif {...c} />}
        {e.k === 'doux' && <EtapeDouce {...c} {...e} />}
        {e.k === 'presenter' && <Presenter {...c} e={e} />}
        {e.k === 'serie' && <Serie {...c} e={e} reps={reps} />}
        {e.k === 'changer' && <Repos {...c} court titre="Changez de jambe" texte={sans ? 'Levez un peu le genou gauche. L’autre pied reste à plat au sol.' : 'Passez la bande sous le pied gauche. L’autre pied reste à plat au sol.'} />}
        {e.k === 'repos' && <Repos {...c} court={false} titre="Repos" texte={`Relâchez les bras et respirez tranquillement. Ensuite : ${exo(e.exo).nom.toLowerCase()}, série 2${suivante?.k === 'serie' && suivante.cote ? ', jambe droite' : ''}.`} />}
        {e.k === 'fin' && <Fin voix={voix} reps={reps} regler={regler} ressentir={ressentir} terminer={quitter} calendrier={calendrier} />}
      </div>
      {i > 0 && e.k !== 'fin' && (
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Bouton className="w-full sm:w-auto" onClick={() => { setPause(false); setI(i - 1); }}><span aria-hidden>←</span> Étape précédente</Bouton>
          {minutee && <p className="hidden lg:block">Au clavier, la barre d’espace met en pause.</p>}
        </div>
      )}
      {demandeQuitter && e.k !== 'fin' && <Question titre="Arrêter la séance ?" texte="Relâchez doucement. Vous pourrez reprendre plus tard dans la journée. En cas de douleur dans la poitrine, de malaise ou de grande difficulté à respirer, appelez le 15 ou le 112."
        oui="Oui, arrêter et revenir à l’accueil" non="Non, reprendre la séance" onNon={() => setDemandeQuitter(false)} onOui={quitter} />}
    </SansElastique.Provider>
  );
}
