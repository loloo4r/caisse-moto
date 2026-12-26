import { useContext } from 'react';
import { SansElastique, Bande, Croix, Fleche, Legende, Muscle, Poignee, Profil, ROUGE, Scene, attache, lerp, mix, resoudre, type P, type PoseProfil, type PropsDessin } from '../rig';

export function FlexionBiceps({ t, mode, compact }: PropsDessin) {
  const sans = useContext(SansElastique);
  const erreur = mode === 'erreur';
  const x = erreur ? 46 : 0;
  // Coude fixe contre la taille : seule la main tourne autour de lui.
  const coude: P = [224, 380];
  const angle = (lerp(24, -62, t) * Math.PI) / 180;
  const pose: PoseProfil = erreur
    ? { hanche: [266, 452], epaule: [206, 300], tete: [196, 218], teteR: -16, triste: true, main: [330, 268], cheville: [401, 607] }
    : { hanche: [220, 452], epaule: [220, 292], main: [coude[0] + 88 * Math.cos(angle), coude[1] + 88 * Math.sin(angle)], cheville: [355, 607] };
  const r = resoudre(pose);
  const pied: P = [379 + x, 636];
  const a = attache(r.main, pied);
  const b1 = mix(pose.epaule, r.coude, 0.42);
  const b2 = mix(pose.epaule, r.coude, 0.8);
  return (
    <Scene compact={compact} titre={erreur ? 'Flexion biceps, erreur : dos basculé en arrière et coudes avancés' : 'Flexion biceps : plier les avant-bras, coudes fixes contre la taille'}>
      <Profil
        pose={pose}
        bande={<><Bande p={[a, pied]} /><Bande p={[[pied[0] - 12, 640], [pied[0] + 14, 640]]} /></>}
        surBras={!erreur && <Muscle d={`M${b1[0] + 7} ${b1[1]} Q${b1[0] + 9 + t * 6} ${(b1[1] + b2[1]) / 2} ${b2[0] + 7} ${b2[1]}`} l={17 + t * 4} force={t} />}
        poignee={<Poignee main={r.main} vers={pied} />}
      />
      {erreur ? (
        <>
          <Fleche c={ROUGE} p={[[235, 128], [90, 170]]} toujours l={18} />
          <Legende c={ROUGE} x={250} y={75} t={'DOS BASCULÉ\nEN ARRIÈRE'} />
          <Fleche c={ROUGE} p={[[500, 250], [490, 372], [312, 362]]} toujours />
          <Croix p={r.coude} />
          <Legende c={ROUGE} x={466} y={210} t={'COUDES QUI\nAVANCENT'} />
          <Legende c={ROUGE} x={300} y={715} t="RESTEZ BIEN DROIT" />
        </>
      ) : (
        <>
          <Fleche p={[[385, 430], [420, 300], [322, 262]]} l={19} toujours />
          <Legende x={446} y={206} t={'PLIER VERS\nLE HAUT'} />
          <Fleche p={[[60, 85], [50, 380], [196, 386]]} />
          <Legende x={238} y={55} t="COUDES COLLÉS AU CORPS" />
          <Fleche p={[[385, 700], [385, 652]]} />
          <Legende x={350} y={722} t={sans ? 'PIEDS BIEN À PLAT' : 'PIEDS SUR LA BANDE'} />
        </>
      )}
    </Scene>
  );
}
