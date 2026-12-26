import { Bande, Croix, Fleche, Legende, Muscle, Poignee, Profil, ROUGE, Scene, attache, mix, resoudre, semelle, type P, type PoseProfil, type PropsDessin } from '../rig';

const JAMBE = { cheville: [460, 607] as P, piedR: -62 };
const DEBUT: P = [372, 350];
const FIN: P = [250, 388];

export function TirageAssis({ t, mode, compact }: PropsDessin) {
  const erreur = mode === 'erreur';
  const pose: PoseProfil = erreur
    ? { hanche: [214, 452], epaule: [284, 312], dos: 34, tete: [322, 252], teteR: 22, triste: true, main: [352, 400], ...JAMBE }
    : { hanche: [220, 452], epaule: [220, 292], main: mix(DEBUT, FIN, t), ...JAMBE };
  const r = resoudre(pose);
  const pied = semelle(r.cheville, -62);
  const a = attache(r.main, pied);
  return (
    <Scene compact={compact} titre={erreur ? 'Tirage assis, erreur : dos rond et épaules haussées' : 'Tirage assis : tirer les coudes en arrière le long des côtes'}>
      <Profil
        pose={pose}
        surBras={!erreur && <Muscle d="M203 306 Q193 350 200 404" l={24} force={t} />}
        bande={<><Bande p={[[a[0] + 14, a[1] - 8], [pied[0] + 4, pied[1] - 10]]} l={9} /><Bande p={[a, pied]} /><Bande p={[semelle(r.cheville, -62, 14), semelle(r.cheville, -62, 38)]} /></>}
        poignee={<Poignee main={r.main} vers={pied} />}
      />
      {erreur ? (
        <>
          <Fleche c={ROUGE} p={[[70, 210], [70, 340], [172, 366]]} toujours />
          <Croix p={[196, 366]} />
          <Legende c={ROUGE} x={120} y={190} t="DOS ROND" />
          <Fleche c={ROUGE} p={[[238, 105], [264, 272]]} toujours />
          <Legende c={ROUGE} x={330} y={75} t={'ÉPAULES HAUSSÉES'} />
          <Legende c={ROUGE} x={300} y={715} t="NE VOUS PENCHEZ PAS" />
        </>
      ) : (
        <>
          <Fleche p={[[480, 292], [318, 292]]} l={19} toujours />
          <Legende x={446} y={214} t={"TIRER VERS\nL'ARRIÈRE"} />
          <Fleche p={[[100, 85], [120, 210], [186, 262]]} />
          <Legende x={160} y={55} t="ÉPAULES BASSES" />
          <Fleche p={[[482, 700], [482, 650]]} />
          <Legende x={440} y={722} t="TALONS AU SOL" />
          <Fleche p={[[80, 690], [36, 500], [136, 396]]} />
          <Legende x={140} y={704} t={'COUDES PRÈS\nDES CÔTES'} />
        </>
      )}
    </Scene>
  );
}
