// Mouvements sans élastique : échauffement et retour au calme.
import { CHEVILLES, Face, Fleche, GENOUX, Profil, Scene, lerp, mix, type P } from './rig';

export type IdDoux = 'respirer' | 'epaules' | 'marche' | 'chevilles' | 'tete' | 'bras' | 'dos' | 'relacher';

const m = (p: P): P => [600 - p[0], p[1]];
const CUISSES: [P, P] = [[258, 470], [342, 470]];
const REPOS: [P, P] = [[206, 386], [394, 386]];
const VERS: Record<IdDoux, string> = {
  respirer: 'Respirer calmement, mains sur le ventre', epaules: 'Rouler les épaules vers l’arrière',
  marche: 'Marcher assis en levant les genoux', chevilles: 'Lever les talons puis les pointes de pied',
  tete: 'Tourner la tête à droite puis à gauche', bras: 'Ouvrir puis refermer les bras',
  dos: 'Se grandir, bras vers le haut', relacher: 'Relâcher les épaules',
};

/** `s` : temps écoulé en secondes. */
export function Doux({ id, s }: { id: IdDoux; s: number }) {
  const onde = (periode: number) => 0.5 - 0.5 * Math.cos((s / periode) * 2 * Math.PI);
  let corps;
  switch (id) {
    case 'respirer': {
      const t = souffle(s);
      corps = <><Face pose={{ souffle: t * 1.6, epauleY: 296 - t * 4, coudes: [[196 - t * 4, 386], [404 + t * 4, 386]], mains: [[272 - t * 5, 414], [328 + t * 5, 414]] }} />
        <Fleche toujours p={[[lerp(180, 150, t), 440], [lerp(150, 90, t), 440]]} l={12} /><Fleche toujours p={[[lerp(420, 450, t), 440], [lerp(450, 510, t), 440]]} l={12} /></>;
      break;
    }
    case 'epaules': {
      const a = (s / 4) * 2 * Math.PI;
      const y = 296 - 16 * Math.max(0, Math.sin(a)) + 3;
      corps = <><Face pose={{ epauleY: y, coudes: REPOS, mains: CUISSES }} />
        <Fleche toujours p={[[150, 330], [120, 230], [196, 236]]} /><Fleche toujours p={[[450, 330], [480, 230], [404, 236]]} /></>;
      break;
    }
    case 'marche': {
      const g = Math.max(0, Math.sin((s / 4) * 2 * Math.PI)) * 34;
      const d = Math.max(0, -Math.sin((s / 4) * 2 * Math.PI)) * 34;
      const leve = (p: P, h: number): P => [p[0], p[1] - h];
      corps = <><Face pose={{ mainsDerriere: true, coudes: [[204, 388], [396, 388]], mains: [[190, 468], [410, 468]], genoux: [leve(GENOUX[0], g), leve(GENOUX[1], d)], chevilles: [leve(CHEVILLES[0], g), leve(CHEVILLES[1], d)] }} />
        <Fleche toujours p={[[140, 610], [140, 520]]} /><Fleche toujours p={[[460, 610], [460, 520]]} /></>;
      break;
    }
    case 'chevilles': {
      const v = Math.sin((s / 5) * 2 * Math.PI);
      const pied = v > 0 ? { r: -24 * v, a: [360, 607 - 3 * v] as P } : { r: -26 * v, a: [368, 607 + 24 * v] as P };
      corps = <><Profil pose={{ hanche: [220, 452], epaule: [220, 292], main: [318, 414], cheville: pied.a, piedR: pied.r, chevilleLoin: [pied.a[0] + 16, pied.a[1]] }} />
        <Fleche toujours p={[[470, 625], [470, 535]]} /></>;
      break;
    }
    case 'tete': {
      const v = Math.sin((s / 8) * 2 * Math.PI);
      corps = <><Face pose={{ regard: v, coudes: REPOS, mains: CUISSES }} />
        <Fleche toujours p={[[232, 185], [150, 185]]} /><Fleche toujours p={[[368, 185], [450, 185]]} /></>;
      break;
    }
    case 'bras': {
      const t = onde(6);
      const main = mix([262, 372], [92, 356], t);
      const coude = mix([192, 380], [164, 352], t);
      corps = <><Face pose={{ coudes: [coude, m(coude)], mains: [main, m(main)] }} />
        <Fleche toujours p={[[170, 440], [50, 440]]} /><Fleche toujours p={[[430, 440], [550, 440]]} /></>;
      break;
    }
    case 'dos': {
      const t = onde(8);
      const main = mix([258, 470], [196, 206], t);
      const coude = mix([206, 386], [186, 286], t);
      corps = <><Face pose={{ coudes: [coude, m(coude)], mains: [main, m(main)] }} />
        <Fleche toujours p={[[110, 400], [110, 250]]} /><Fleche toujours p={[[490, 400], [490, 250]]} /></>;
      break;
    }
    case 'relacher': {
      const t = onde(6);
      corps = <><Face pose={{ epauleY: 298 - 24 * t, coudes: REPOS, mains: CUISSES }} />
        <Fleche toujours p={[[130, 230], [130, 330]]} /><Fleche toujours p={[[470, 230], [470, 330]]} /></>;
      break;
    }
  }
  return <Scene compact titre={VERS[id]}>{corps}</Scene>;
}

export const INSPIRE = 4;
export const EXPIRE = 6;
/** Volume d'air (0 à 1) : 4 s d'inspiration, 6 s d'expiration. */
export function souffle(s: number) {
  const x = s % (INSPIRE + EXPIRE);
  const k = x < INSPIRE ? x / INSPIRE : 1 - (x - INSPIRE) / EXPIRE;
  return 0.5 - 0.5 * Math.cos(k * Math.PI);
}
