import { Capacitor } from '@capacitor/core';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { useEffect, useRef, useState } from 'react';

/** Chronomètre en secondes, à l'arrêt quand `actif` est faux. */
export function useChrono(actif: boolean, depart = 0) {
  const [s, setS] = useState(depart);
  useEffect(() => {
    if (!actif) return;
    let avant = performance.now();
    let id = requestAnimationFrame(function image(t) {
      // Un saut (application en arrière-plan) ne doit pas faire avancer la séance.
      // Calculé avant setS : React peut exécuter la fonction plus tard, quand `avant` a déjà changé.
      const dt = Math.min(0.25, Math.max(0, (t - avant) / 1000));
      avant = t;
      setS((x) => x + dt);
      id = requestAnimationFrame(image);
    });
    return () => cancelAnimationFrame(id);
  }, [actif]);
  return [s, setS] as const;
}

/** Garde l'écran allumé pendant la séance. */
export function useEcranAllume() {
  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      KeepAwake.keepAwake().catch(() => {});
      return () => { KeepAwake.allowSleep().catch(() => {}); };
    }
    let verrou: WakeLockSentinel | undefined;
    let fini = false;
    const demander = () => {
      if (document.visibilityState !== 'visible') return;
      navigator.wakeLock?.request('screen').then((v) => { if (fini) v.release(); else verrou = v; }).catch(() => {});
    };
    demander();
    document.addEventListener('visibilitychange', demander);
    return () => { fini = true; document.removeEventListener('visibilitychange', demander); verrou?.release().catch(() => {}); };
  }, []);
}

/** Appelle `f` une seule fois, quand `ok` devient vrai. */
export function useUneFois(ok: boolean, f: () => void) {
  const fait = useRef(false);
  useEffect(() => { if (ok && !fait.current) { fait.current = true; f(); } });
}

/** Position du mouvement : 3 s d'effort puis 3 s de retour, départs et arrivées en douceur. */
export const doux = (x: number) => 0.5 - 0.5 * Math.cos(Math.min(1, Math.max(0, x)) * Math.PI);
