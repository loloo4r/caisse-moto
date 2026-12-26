import { BLEU, Bande, Fleche, Legende, Poignee, ROUGE, VERT, type P } from '../figures/rig';
import { Liste, Page } from '../ui';
import { Ecouter } from './Fiches';

const G: P = [90, 120];
const D: P = [510, 120];

function Montage({ un }: { un: boolean }) {
  return (
    <svg viewBox="0 0 600 330" role="img" className="block w-full" aria-label={un ? 'Un seul brin tendu entre les poignées, l’autre brin pend librement' : 'Les deux brins tendus ensemble entre les poignées'}>
      {un ? (
        <>
          <path d="M128 122 C130 320 470 320 472 122" fill="none" stroke="#0B3C8A" strokeWidth="17" />
          <path d="M128 122 C130 320 470 320 472 122" fill="none" stroke={BLEU} strokeWidth="13" />
          <Bande p={[[130, 120], [470, 120]]} l={15} />
          <Legende x={300} y={45} t="1 BRIN TRAVAILLE" />
          <Fleche p={[[300, 72], [300, 106]]} l={9} />
          <Legende x={300} y={205} t="CE BRIN PEND" c="#22304F" />
        </>
      ) : (
        <>
          <Bande p={[[132, 112], [468, 112]]} l={15} />
          <Bande p={[[132, 136], [468, 136]]} l={15} />
          <Legende x={300} y={45} t="2 BRINS TENDUS" c={ROUGE} />
          <Legende x={300} y={215} t="TROP DUR" c={ROUGE} />
        </>
      )}
      <Poignee main={G} vers={D} />
      <Poignee main={D} vers={G} />
    </svg>
  );
}

function Mou({ ok }: { ok: boolean }) {
  const g: P = ok ? [130, 90] : [60, 90];
  const d: P = [600 - g[0], 90];
  const c = ok ? VERT : ROUGE;
  return (
    <svg viewBox="0 0 600 250" role="img" className="block w-full" aria-label={ok ? 'Bande avec du mou au départ' : 'Bande déjà très tendue au départ'}>
      <Bande p={[[g[0] + 40, 90], [d[0] - 40, 90]]} mou={ok ? 42 : 0} l={ok ? 16 : 8} />
      <Poignee main={g} vers={d} /><Poignee main={d} vers={g} />
      <Legende x={300} y={210} t={ok ? 'DU MOU AU DÉPART' : 'DÉJÀ TRÈS TENDUE'} c={c} />
    </svg>
  );
}

function Cadre({ ok, titre, children, texte }: { ok: boolean; titre: string; children: React.ReactNode; texte: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl border-[6px] bg-white ${ok ? 'border-ok' : 'border-non'}`}>
      <p className={`px-4 py-2 text-center text-[24px] font-bold text-white ${ok ? 'bg-ok' : 'bg-non'}`}>{titre}</p>
      <div className="mx-auto max-w-[540px]">{children}</div>
      <p className="px-5 pb-5">{texte}</p>
    </div>
  );
}

const MONTAGE = [
  'Posez la boucle bleue à plat sur une table.',
  'Fixez les deux poignées sur le même brin, un peu plus rapprochées que les deux bouts de la boucle.',
  'L’autre brin est alors plus long : il pend et ne travaille pas.',
  'Tirez doucement sur chaque poignée pour vérifier qu’elle tient bien.',
];
const TEST = [
  'Faites 3 mouvements lents.',
  'Vous devez pouvoir parler normalement pendant l’effort.',
  'Si vous forcez, tremblez ou bloquez votre souffle : laissez plus de mou.',
  'Toujours trop dur ? Faites le mouvement sans élastique, ou prenez une bande plus souple (par exemple 5 kg).',
];
const VERIFS = [
  'La chaise est stable, sans roulettes ni accoudoirs gênants, et calée contre un mur.',
  'La bande n’a ni fissure, ni entaille, ni zone blanchie. Au moindre doute, on la change.',
  'Vous portez des chaussures fermées à semelle antidérapante, jamais de chaussettes seules.',
  'La bande passe sous le milieu du pied, jamais sous les orteils.',
  'Le visage reste hors de la ligne de la bande. On ne lâche jamais une poignée sous tension.',
];
const STOP = 'Arrêtez-vous tout de suite en cas de douleur, de vertige ou d’essoufflement inhabituel. Douleur dans la poitrine, malaise ou grande difficulté à respirer : appelez le 15 ou le 112.';

export function Reglage({ retour }: { retour: () => void }) {
  return (
    <Page titre="Régler mon élastique bleu" retour={retour}>
      <p className="mb-6 max-w-3xl text-[24px]">Votre bande bleue résiste jusqu’à <strong>15 kg</strong> quand elle est tirée à fond. C’est trop pour ces exercices. Voici comment la rendre douce.</p>
      <Ecouter className="mb-8 w-full sm:w-auto" texte={`Votre bande bleue est trop forte si on la tire à fond. Voici comment la rendre douce. ${MONTAGE.join(' ')} Au départ du mouvement, la bande doit avoir du mou. Ensuite, faites le test. ${TEST.join(' ')} Avant chaque séance, vérifiez. ${VERIFS.join(' ')} ${STOP}`} />

      <h2 className="mb-4 text-[30px] font-bold">1. Travailler sur un seul brin</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <Cadre ok titre="DOUX ✅" texte="Un seul brin est tendu : la bande tire environ deux fois moins fort."><Montage un /></Cadre>
        <Cadre ok={false} titre="TROP FORT ❌" texte="Les deux brins sont tendus ensemble : toute la force de la bande s’applique."><Montage un={false} /></Cadre>
      </div>
      <div className="mt-6 max-w-3xl"><Liste type="num" items={MONTAGE} /></div>
      <p className="mt-5 max-w-3xl">Si l’autre brin commence à se tendre, vous tirez trop loin. Sur les dessins des exercices, seul le brin qui travaille est montré.</p>

      <h2 className="mb-4 mt-10 text-[30px] font-bold">2. Laisser du mou</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <Cadre ok titre="CONFORTABLE ✅" texte="Au départ, la bande ne tire pas. Elle se tend petit à petit pendant le mouvement."><Mou ok /></Cadre>
        <Cadre ok={false} titre="RISQUÉ POUR LES ARTICULATIONS ❌" texte="La bande est déjà tendue avant de commencer : la fin du mouvement sera trop dure."><Mou ok={false} /></Cadre>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-[30px] font-bold">3. Faire le test</h2>
          <Liste type="num" items={TEST} />
        </div>
        <div>
          <h2 className="mb-4 text-[30px] font-bold">Avant chaque séance</h2>
          <Liste type="oui" items={VERIFS} />
        </div>
      </div>
      <p className="mt-6 max-w-3xl"><strong>Pour l’ouverture des genoux :</strong> si la boucle est trop grande, faites un second tour autour des cuisses. Elle devient alors plus forte : gardez-la lâche et ouvrez peu les genoux.</p>
      <div className="mt-8 rounded-3xl border-[4px] border-non bg-white p-6">
        <h2 className="mb-2 text-[28px] font-bold text-non">Quand s’arrêter ?</h2>
        <p>{STOP}</p>
        <p className="mt-4">Avant de commencer le programme, demandez l’avis de votre médecin ou de votre kinésithérapeute, surtout en cas de problème cardiaque, de tension élevée, d’ostéoporose, de prothèse ou d’opération récente.</p>
      </div>
    </Page>
  );
}
