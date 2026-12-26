import { expect, test } from 'vitest';
import { PROGRAMMES } from '../data/exercices';
import { derouler } from './etapes';
import { SUIVI_VIDE, basculer, cases, moisTermine, noterSeance, prochaine, semaineEnCours, total } from './suivi';

test('une séance terminée se note dans la bonne semaine', () => {
  let s = noterSeance(SUIVI_VIDE, 'Dos et poitrine', 'B', '2026-03-23');
  expect(s.debut).toBe('2026-03-23');
  s = noterSeance(s, 'Bras et épaules', 'B', '2026-03-30'); // passage à l'heure d'été entre les deux
  expect(s.semaines.map((l) => l.length)).toEqual([1, 2, 0, 0]);
  expect(semaineEnCours(s, '2026-05-30')).toBe(3);
  expect(moisTermine(s, '2026-04-19')).toBe(false);
  expect(moisTermine(s, '2026-04-20')).toBe(true);
  expect(SUIVI_VIDE.semaines.flat()).toEqual([]);
});

test('cocher, décocher et séances en supplément', () => {
  let s = basculer(SUIVI_VIDE, 1, 2, 'x', '2026-01-01');
  expect(cases(s, 1, 'B').map(Boolean)).toEqual([false, false, true]);
  expect(cases(s, 1, 'A')).toHaveLength(3); // une case cochée ne disparaît pas en changeant de programme
  s = basculer(s, 1, 2, 'x');
  expect(total(s)).toBe(0);
  for (let i = 0; i < 4; i++) s = noterSeance(s, 'y', 'A', '2026-01-02');
  expect(cases(s, 0, 'B')).toHaveLength(4);
});

test('une séance coche la case de son propre thème', () => {
  let s = noterSeance(SUIVI_VIDE, 'Cuisses et hanches', 'B', '2026-01-01');
  expect(cases(s, 0, 'B').map((c) => c?.titre)).toEqual([undefined, undefined, 'Cuisses et hanches']);
  s = noterSeance(s, 'Cuisses et hanches', 'B', '2026-01-02');
  expect(cases(s, 0, 'B')).toHaveLength(4);
});

test('le thème conseillé suit les séances faites', () => {
  expect(prochaine(SUIVI_VIDE, 'B')).toBe(0);
  expect(prochaine(noterSeance(SUIVI_VIDE, 'Dos et poitrine', 'B'), 'B')).toBe(1);
});

test('déroulé : échauffement 3 min, 2 séries, retour au calme 2 min', () => {
  const e = derouler(PROGRAMMES.A.seances[0].exos);
  const duree = (p: string) => e.reduce((n, x) => n + (x.k === 'doux' && x.phase === p ? x.m.duree : 0), 0);
  expect(duree('Échauffement')).toBe(180);
  expect(duree('Retour au calme')).toBe(120);
  expect(e.filter((x) => x.k === 'serie')).toHaveLength(3 * 2 + 4); // la presse se fait jambe par jambe
  expect(e.filter((x) => x.k === 'repos')).toHaveLength(4);
  expect(e.at(-1)!.k).toBe('fin');
});
