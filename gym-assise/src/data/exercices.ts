import type { ComponentType } from 'react';
import type { PropsDessin } from '../figures/rig';
import type { Zone } from '../figures/Anatomie';
import type { IdDoux } from '../figures/Doux';
import { TirageAssis } from '../figures/exercices/TirageAssis';
import { PousseeAvant } from '../figures/exercices/PousseeAvant';
import { FlexionBiceps } from '../figures/exercices/FlexionBiceps';
import { OuvertureEpaules } from '../figures/exercices/OuvertureEpaules';
import { PresseJambe } from '../figures/exercices/PresseJambe';
import { OuvertureGenoux } from '../figures/exercices/OuvertureGenoux';

export type IdExo = 'tirage' | 'poussee' | 'biceps' | 'epaules' | 'jambe' | 'genoux';

export type Exercice = {
  id: IdExo;
  numero: number;
  zone: string;
  nom: string;
  muscle: string;
  zones: Zone[];
  Dessin: ComponentType<PropsDessin>;
  installation: string[];
  /** Installation et erreurs quand on travaille sans élastique. */
  installationSans: string[];
  eviterSans: string[];
  faire: string[];
  eviter: string[];
  /** Verbe court affiché et dit pendant l'effort. */
  effort: string;
  retour: string;
  /** Un exercice « par côté » se fait une jambe après l'autre. */
  parCote?: boolean;
  poignees: boolean;
};

export const EXERCICES: Exercice[] = [
  {
    id: 'tirage', numero: 1, zone: 'Dos et posture', nom: 'Tirage assis', muscle: 'Milieu du dos', zones: ['dos'],
    Dessin: TirageAssis, poignees: true,
    installation: [
      'Asseyez-vous au fond de la chaise, le dos droit.',
      'Tendez les jambes devant vous, sans bloquer les genoux. Les talons sont posés au sol.',
      'Passez la bande sous le milieu de vos deux chaussures. Vérifiez qu’elle ne peut pas glisser.',
      'Prenez une poignée dans chaque main, bras allongés devant vous.',
    ],
    faire: [
      'Tirez les coudes vers l’arrière, le long des côtes.',
      'Gardez les épaules basses et le dos droit.',
      'Revenez lentement, sans vous laisser emporter par la bande.',
    ],
    eviter: ['Arrondir le dos.', 'Hausser les épaules vers les oreilles.', 'Relâcher la bande d’un coup.'],
    installationSans: ['Asseyez-vous au fond de la chaise, le dos droit.', 'Tendez les jambes devant vous, sans bloquer les genoux. Les talons sont posés au sol.', 'Allongez les bras devant vous, poings fermés.'],
    eviterSans: ['Arrondir le dos.', 'Hausser les épaules vers les oreilles.'],
    effort: 'Tirez', retour: 'Revenez',
  },
  {
    id: 'poussee', numero: 2, zone: 'Poitrine et bras', nom: 'Poussée avant', muscle: 'Poitrine et arrière des bras', zones: ['pectoraux', 'triceps'],
    Dessin: PousseeAvant, poignees: true,
    installation: [
      'Passez la bande dans le milieu du dos, sous les aisselles.',
      'Appuyez votre dos contre le dossier. Les pieds sont à plat.',
      'Prenez une poignée dans chaque main, à hauteur de poitrine, coudes pliés.',
    ],
    faire: [
      'Poussez les poignées droit devant vous.',
      'Gardez le dos contre le dossier.',
      'Arrêtez avant que les coudes soient complètement tendus.',
    ],
    eviter: ['Décoller le dos et pencher le buste en avant.', 'Laisser la bande remonter vers le cou.', 'Bloquer les coudes tendus.'],
    installationSans: ['Appuyez votre dos contre le dossier. Les pieds sont à plat.', 'Placez les poings à hauteur de poitrine, coudes pliés.'],
    eviterSans: ['Décoller le dos et pencher le buste en avant.', 'Bloquer les coudes tendus.'],
    effort: 'Poussez', retour: 'Revenez',
  },
  {
    id: 'biceps', numero: 3, zone: 'Avant des bras', nom: 'Flexion des bras', muscle: 'Avant des bras (biceps)', zones: ['biceps'],
    Dessin: FlexionBiceps, poignees: true,
    installation: [
      'Asseyez-vous bien droit, au fond de la chaise.',
      'Posez les deux pieds à plat sur la bande.',
      'Prenez une poignée dans chaque main, coudes contre la taille.',
    ],
    faire: [
      'Pliez les avant-bras vers le haut.',
      'Gardez les coudes fixes, collés contre la taille.',
      'Redescendez lentement.',
    ],
    eviter: ['Basculer le dos en arrière.', 'Avancer les coudes.', 'Soulever les pieds : la bande pourrait s’échapper.'],
    installationSans: ['Asseyez-vous bien droit, les pieds à plat.', 'Fermez les poings, coudes contre la taille.'],
    eviterSans: ['Basculer le dos en arrière.', 'Avancer les coudes.'],
    effort: 'Pliez', retour: 'Descendez',
  },
  {
    id: 'epaules', numero: 4, zone: 'Épaules et haut du dos', nom: 'Ouverture devant soi', muscle: 'Épaules et haut du dos', zones: ['epaules', 'hautDos'],
    Dessin: OuvertureEpaules, poignees: true,
    installation: [
      'Asseyez-vous bien droit, les pieds à plat.',
      'Tenez la bande devant la poitrine, une poignée dans chaque main.',
      'Laissez du mou : au départ, la bande ne doit pas tirer.',
    ],
    faire: [
      'Écartez les mains sur les côtés, à hauteur de poitrine.',
      'Gardez les épaules basses et le cou détendu.',
      'Un petit écart suffit. Revenez lentement.',
    ],
    eviter: ['Monter les épaules vers les oreilles.', 'Crisper la nuque.', 'Lever les mains à hauteur du visage.'],
    installationSans: ['Asseyez-vous bien droit, les pieds à plat.', 'Placez les poings devant la poitrine, coudes pliés.'],
    eviterSans: ['Monter les épaules vers les oreilles.', 'Crisper la nuque.'],
    effort: 'Écartez', retour: 'Revenez',
  },
  {
    id: 'jambe', numero: 5, zone: 'Cuisses et genoux', nom: 'Presse de jambe', muscle: 'Devant des cuisses', zones: ['quadriceps'],
    Dessin: PresseJambe, poignees: true, parCote: true,
    installation: [
      'Asseyez-vous tout au fond de la chaise, le dos droit.',
      'Passez la bande sous le milieu d’un seul pied, puis levez un peu ce genou.',
      'Bloquez les poignées contre vos hanches. L’autre pied reste à plat au sol.',
    ],
    faire: [
      'Tendez la jambe en poussant par le talon.',
      'Gardez les mains fixes contre les hanches.',
      'Gardez le genou un peu souple à la fin, puis pliez lentement.',
    ],
    eviter: ['Glisser vers le bord de la chaise.', 'Laisser les mains avancer.', 'Tendre le genou brutalement jusqu’au blocage.'],
    installationSans: ['Asseyez-vous tout au fond de la chaise, le dos droit.', 'Posez les mains sur les hanches. Un pied reste à plat au sol.', 'Levez un peu l’autre genou.'],
    eviterSans: ['Glisser vers le bord de la chaise.', 'Tendre le genou brutalement jusqu’au blocage.'],
    effort: 'Poussez', retour: 'Pliez',
  },
  {
    id: 'genoux', numero: 6, zone: 'Hanches et équilibre', nom: 'Ouverture des genoux', muscle: 'Hanches et fessiers', zones: ['hanches', 'fessiers'],
    Dessin: OuvertureGenoux, poignees: false,
    installation: [
      'Retirez les poignées : elles ne servent pas ici.',
      'Placez la bande en boucle autour des cuisses, juste au-dessus des genoux.',
      'Au départ, la bande doit juste toucher les cuisses, sans serrer.',
      'Posez les pieds à plat et tenez l’assise de la chaise.',
    ],
    faire: [
      'Écartez les deux genoux vers l’extérieur.',
      'Gardez les pieds bien à plat et le dos droit.',
      'Rapprochez les genoux lentement.',
    ],
    eviter: ['Pencher le buste sur le côté.', 'Décoller les pieds du sol.', 'Laisser les genoux revenir d’un coup.'],
    installationSans: ['Posez les pieds à plat et tenez l’assise de la chaise.', 'Au départ, les genoux sont écartés de la largeur des hanches.'],
    eviterSans: ['Pencher le buste sur le côté.', 'Décoller les pieds du sol.'],
    effort: 'Écartez', retour: 'Revenez',
  },
];

export const exo = (id: IdExo) => EXERCICES.find((e) => e.id === id)!;

/** Le même exercice, avec les consignes sans élastique. */
export function adapter(e: Exercice, sans: boolean): Exercice {
  if (!sans) return e;
  return {
    ...e, poignees: false, installation: e.installationSans, eviter: e.eviterSans,
    faire: e.faire.map((x) => (x.includes('bande') ? 'Revenez lentement, en contrôlant le mouvement.' : x)),
  };
}

export function consignes(e: Exercice) {
  return [
    `${e.nom}.`, `Cet exercice fait travailler : ${e.muscle.toLowerCase().replace(/[()]/g, '')}.`,
    'Installation.', ...e.installation, 'Le mouvement.', ...e.faire,
    'Soufflez pendant l’effort. Inspirez au retour.', 'À ne pas faire.', ...e.eviter,
  ].join(' ');
}

export type Mouvement = { id: IdDoux; nom: string; texte: string; duree: number; respiration?: boolean };

export const ECHAUFFEMENT: Mouvement[] = [
  { id: 'respirer', duree: 30, respiration: true, nom: 'Respiration tranquille', texte: 'Posez les mains sur le ventre. Inspirez par le nez, soufflez doucement par la bouche.' },
  { id: 'epaules', duree: 30, nom: 'Rouler les épaules', texte: 'Faites de grands cercles avec les épaules, vers l’arrière. Lentement.' },
  { id: 'tete', duree: 30, nom: 'Tourner la tête', texte: 'Regardez doucement d’un côté, puis de l’autre. Sans forcer.' },
  { id: 'bras', duree: 30, nom: 'Ouvrir les bras', texte: 'Ouvrez les bras sur les côtés, puis ramenez les mains devant vous.' },
  { id: 'marche', duree: 30, nom: 'Marcher assis', texte: 'Tenez la chaise. Levez un genou, puis l’autre, comme si vous marchiez.' },
  { id: 'chevilles', duree: 30, nom: 'Talons et pointes', texte: 'Levez les talons, puis les pointes de pied. Alternez tranquillement.' },
];

export const RETOUR_CALME: Mouvement[] = [
  { id: 'dos', duree: 30, nom: 'Se grandir', texte: 'Levez doucement les bras, sans dépasser ce qui est confortable, puis redescendez.' },
  { id: 'relacher', duree: 30, nom: 'Relâcher les épaules', texte: 'Montez un peu les épaules en inspirant. Laissez-les tomber en soufflant.' },
  { id: 'respirer', duree: 60, respiration: true, nom: 'Respiration profonde', texte: 'Mains sur le ventre. Inspirez par le nez, puis soufflez longuement par la bouche.' },
];

export type IdProg = 'A' | 'B';
export type Seance = { titre: string; exos: IdExo[] };
export type Programme = { id: IdProg; nom: string; rythme: string; duree: string; parSemaine: number; resume: string; seances: Seance[] };

export const PROGRAMMES: Record<IdProg, Programme> = {
  A: {
    id: 'A', nom: 'Tonus et posture', rythme: '2 fois par semaine', duree: '15 à 20 minutes', parSemaine: 2,
    resume: 'Tout le corps à chaque séance. Laissez au moins un jour de repos entre deux séances.',
    seances: [{ titre: 'Corps complet', exos: ['tirage', 'poussee', 'biceps', 'jambe'] }],
  },
  B: {
    id: 'B', nom: 'Douceur et équilibre', rythme: '3 fois par semaine', duree: 'environ 12 minutes', parSemaine: 3,
    resume: 'Des séances courtes, avec un thème différent à chaque fois.',
    seances: [
      { titre: 'Dos et poitrine', exos: ['tirage', 'poussee'] },
      { titre: 'Bras et épaules', exos: ['biceps', 'epaules'] },
      { titre: 'Cuisses et hanches', exos: ['jambe', 'genoux'] },
    ],
  },
};

export const SERIES = 2;
export const REPOS = 60;
export const EFFORT_S = 3;
export const RETOUR_S = 3;
