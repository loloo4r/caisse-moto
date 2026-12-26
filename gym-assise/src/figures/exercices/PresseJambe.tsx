import { Bande, Croix, Fleche, Legende, Muscle, Poignee, Profil, ROUGE, Scene, attache, lerp, mix, resoudre, semelle, type P, type PoseProfil, type PropsDessin } from '../rig';

export function PresseJambe({ t, mode, compact, miroir }: PropsDessin) {
  const erreur = mode === 'erreur';
  const pose: PoseProfil = erreur
    ? { hanche: [250, 458], epaule: [190, 306], dos: 18, tete: [212, 224], teteR: 10, triste: true, main: [336, 384], cheville: [536, 500], piedR: -80, chevilleLoin: [380, 607], piedLoinR: 0 }
    : { hanche: [210, 452], epaule: [210, 292], main: [236, 424], mainLoin: [262, 418], cheville: mix([362, 534], [476, 508], t), piedR: lerp(-14, -74, t), chevilleLoin: [330, 607], piedLoinR: 0 };
  const r = resoudre(pose);
  const pied = semelle(r.cheville, pose.piedR!);
  const a = attache(r.main, pied);
  const n: P = [r.genou[1] - pose.hanche[1], -(r.genou[0] - pose.hanche[0])];
  const k = 10 / Math.hypot(...n);
  const q = (f: number) => { const p = mix(pose.hanche, r.genou, f); return `${p[0] + n[0] * k} ${p[1] + n[1] * k}`; };
  return (
    <Scene compact={compact} miroir={miroir} titre={erreur ? 'Presse de jambe, erreur : fesses qui glissent, mains qui avancent, genou verrouillé' : 'Presse de jambe : tendre la jambe en poussant par le talon'}>
      <Profil
        pose={pose}
        chaiseX={erreur ? -14 : -10}
        surCuisse={!erreur && <Muscle d={`M${q(0.36)} L${q(0.9)}`} l={22} force={t} />}
        bande={<><Bande p={[a, pied]} mou={erreur ? 0 : 6 * (1 - t)} /><Bande p={[semelle(r.cheville, pose.piedR!, 14), semelle(r.cheville, pose.piedR!, 36)]} /></>}
        poignee={<Poignee main={r.main} vers={pied} />}
      />
      {erreur ? (
        <>
          <Fleche c={ROUGE} p={[[160, 590], [290, 590]]} toujours l={18} />
          <Legende c={ROUGE} x={210} y={708} t={'FESSES QUI\nGLISSENT'} />
          <Fleche c={ROUGE} p={[[400, 215], [350, 352]]} toujours />
          <Croix p={r.main} />
          <Legende c={ROUGE} x={430} y={175} t={'MAINS QUI\nAVANCENT'} />
          <Fleche c={ROUGE} p={[[470, 690], [420, 520]]} toujours />
          <Croix p={r.genou} />
          <Legende c={ROUGE} x={460} y={708} t={'GENOU\nBLOQUÉ RAIDE'} />
        </>
      ) : (
        <>
          <Fleche p={[[395, 400], [555, 400]]} l={19} toujours />
          <Legende x={446} y={296} t={'POUSSER PAR\nLE TALON'} />
          <Fleche p={[[330, 85], [330, 240], [262, 396]]} />
          <Legende x={310} y={55} t="MAINS FIXES AUX HANCHES" />
          <Fleche p={[[100, 690], [60, 540], [168, 470]]} />
          <Legende x={175} y={704} t={'FESSES BIEN\nAU FOND'} />
          <Legende x={465} y={704} t={'GENOU\nSOUPLE'} />
          <Fleche p={[[524, 654], [540, 560], [r.genou[0] + 40, r.genou[1] + 48]]} />
        </>
      )}
    </Scene>
  );
}
