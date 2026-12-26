import { Bande, Croix, Fleche, Legende, Muscle, Poignee, Profil, ROUGE, Scene, attache, lerp, mix, resoudre, type P, type PoseProfil, type PropsDessin } from '../rig';

export function PousseeAvant({ t, mode, compact }: PropsDessin) {
  const erreur = mode === 'erreur';
  const pose: PoseProfil = erreur
    ? { hanche: [214, 452], epaule: [300, 322], dos: 10, tete: [340, 254], teteR: 14, triste: true, main: [466, 350], cheville: [355, 607] }
    : { hanche: [220, 452], epaule: [220, 292], main: mix([302, 340], [393, 306], t), cheville: [355, 607] };
  const r = resoudre(pose);
  const dosP: P = erreur ? [250, 344] : [186, 340];
  const a = attache(r.main, dosP);
  const e = pose.epaule;
  const tri = mix(e, r.coude, 0.42);
  const tri2 = mix(e, r.coude, 0.86);
  return (
    <Scene compact={compact} titre={erreur ? 'Poussée avant, erreur : buste penché en avant' : 'Poussée avant : pousser les poignées droit devant'}>
      <Profil
        pose={pose}
        surTorse={!erreur && <Muscle d="M238 306 Q246 328 238 352" l={26} force={t} />}
        bande={<><Bande p={[a, dosP]} /><Bande p={[[dosP[0], dosP[1] - 8], [dosP[0] - 1, dosP[1] + 10]]} /></>}
        surBras={!erreur && <Muscle d={`M${tri[0] - 5} ${tri[1] + 5} L${tri2[0] - 5} ${tri2[1] + lerp(3, 6, t)}`} l={14} force={t} />}
        poignee={<Poignee main={r.main} vers={dosP} />}
      />
      {erreur ? (
        <>
          <Fleche c={ROUGE} p={[[330, 170], [440, 250]]} toujours l={18} />
          <Legende c={ROUGE} x={345} y={95} t={'BUSTE PENCHÉ\nEN AVANT'} />
          <Fleche c={ROUGE} p={[[90, 230], [100, 370], [186, 392]]} toujours />
          <Croix p={[208, 392]} />
          <Legende c={ROUGE} x={130} y={215} t="DOS DÉCOLLÉ" />
          <Legende c={ROUGE} x={300} y={715} t="NE VOUS PENCHEZ PAS" />
        </>
      ) : (
        <>
          <Fleche p={[[318, 246], [540, 246]]} l={19} toujours />
          <Legende x={440} y={168} t={'POUSSER DROIT\nDEVANT'} />
          <Fleche p={[[80, 85], [70, 330], [152, 372]]} />
          <Legende x={232} y={55} t="DOS CONTRE LE DOSSIER" />
          <Fleche p={[[385, 700], [385, 650]]} />
          <Legende x={385} y={722} t="PIEDS BIEN À PLAT" />
        </>
      )}
    </Scene>
  );
}
