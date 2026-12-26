// Voix française. Android : plugin natif (la WebView n'a pas speechSynthesis). PC et navigateur : speechSynthesis.
import { useSyncExternalStore } from 'react';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

const natif = Capacitor.isNativePlatform();
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
let jeton = 0;
let lente = false;
let enLecture = false;
const abonnes = new Set<() => void>();
function lecture(x: boolean) { enLecture = x; abonnes.forEach((f) => f()); }

export const voixLente = (x: boolean) => { lente = x; };
/** Vrai pendant qu'un texte est lu. */
export const useLecture = () => useSyncExternalStore((f) => { abonnes.add(f); return () => { abonnes.delete(f); }; }, () => enLecture);

let audio: AudioContext | undefined;
/** Petit son doux, utilisé quand l'appareil n'a pas de voix française. */
export function bip(frequence: number) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const o = audio.createOscillator();
    const g = audio.createGain();
    const t = audio.currentTime;
    o.frequency.value = frequence;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.25, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.5);
  } catch { /* son indisponible */ }
}

function voixFr() {
  const fr = (synth?.getVoices() ?? []).filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('fr'));
  // Une voix installée sur l'appareil fonctionne sans internet.
  return fr.find((v) => v.localService && v.lang.endsWith('FR')) ?? fr.find((v) => v.localService) ?? fr[0];
}
synth?.getVoices(); // déclenche le chargement de la liste

export async function voixDisponible(): Promise<boolean> {
  if (natif) {
    try { return (await TextToSpeech.isLanguageSupported({ lang: 'fr-FR' })).supported; } catch { return false; }
  }
  if (!synth) return false;
  for (let i = 0; i < 10; i++) {
    if (voixFr()) return true;
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}

/** Lit un texte en coupant la lecture précédente. Se termine à la fin de la lecture ou à l'interruption. */
export async function dire(texte: string, vitesse = 0.9): Promise<void> {
  const moi = ++jeton;
  lecture(true);
  await lireTexte(texte, vitesse * (lente ? 0.8 : 1), moi);
  if (moi === jeton) lecture(false);
}

async function lireTexte(texte: string, vitesse: number, moi: number) {
  if (natif) {
    try {
      await TextToSpeech.stop();
      if (moi === jeton) await TextToSpeech.speak({ text: texte, lang: 'fr-FR', rate: vitesse });
    } catch { /* interruption ou moteur vocal absent */ }
    return;
  }
  if (!synth) return;
  if (synth.speaking || synth.pending) {
    synth.cancel();
    await new Promise((r) => setTimeout(r, 60)); // Chrome ignore parfois une lecture lancée juste après cancel()
  }
  // Phrase par phrase : certains moteurs coupent les textes longs.
  for (const phrase of texte.match(/[^.!?]+[.!?]*/g) ?? []) {
    if (moi !== jeton) return;
    await new Promise<void>((fin) => {
      const u = new SpeechSynthesisUtterance(phrase.trim());
      u.lang = 'fr-FR';
      u.rate = vitesse;
      const v = voixFr();
      if (v) u.voice = v;
      u.onend = u.onerror = () => fin();
      synth.speak(u);
    });
  }
}

export function taire() {
  jeton++;
  lecture(false);
  if (natif) TextToSpeech.stop().catch(() => {});
  else synth?.cancel();
}
