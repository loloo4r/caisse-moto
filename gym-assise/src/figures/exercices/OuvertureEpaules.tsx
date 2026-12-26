import { Bande, Croix, Face, Fleche, Legende, Muscle, Poignee, ROUGE, Scene, attache, mix, type P, type PropsDessin } from '../rig';

const m = (p: P): P => [600 - p[0], p[1]];

export function OuvertureEpaules({ t, mode, compact }: PropsDessin) {
  const erreur = mode === 'erreur';
  const main = erreur ? ([140, 318] as P) : mix([244, 366], [100, 344], t);
  const coude = erreur ? ([182, 322] as P) : mix([196, 384], [168, 352], t);
  const y = erreur ? 256 : 296;
  const g = attache(main, m(main), 38);
  const mou = erreur ? 0 : 26 * (1 - t) ** 2;
  return (
    <Scene compact={compact} titre={erreur ? 'Ouverture, erreur : épaules haussées et nuque crispée' : 'Ouverture devant soi : écarter les mains, épaules basses'}>
      <Face
        pose={{ epauleY: y, coudes: [coude, m(coude)], mains: [main, m(main)], tete: erreur ? [300, 212] : undefined, triste: erreur }}
        surTorse={!erreur && <><Muscle d="M258 284 L284 272" l={16} force={t} /><Muscle d="M342 284 L316 272" l={16} force={t} /></>}
        poignees={<>
          {!erreur && <><Muscle d="M232 296 L220 318" l={24} force={t} /><Muscle d="M368 296 L380 318" l={24} force={t} /></>}
          <Bande p={[g, m(g)]} mou={mou} />
          <Poignee main={main} vers={m(main)} /><Poignee main={m(main)} vers={main} />
        </>}
      />
      {erreur ? (
        <>
          <Fleche c={ROUGE} p={[[150, 278], [150, 168]]} toujours l={18} />
          <Fleche c={ROUGE} p={[[450, 278], [450, 168]]} toujours l={18} />
          <Croix p={[240, 246]} /><Croix p={[360, 246]} />
          <Legende c={ROUGE} x={300} y={65} t={'ÉPAULES HAUSSÉES\nVERS LES OREILLES'} />
          <Legende c={ROUGE} x={300} y={715} t="NUQUE CRISPÉE" />
        </>
      ) : (
        <>
          <Fleche p={[[170, 86], [206, 262]]} />
          <Fleche p={[[430, 86], [394, 262]]} />
          <Legende x={300} y={55} t="ÉPAULES BASSES" />
          <Fleche p={[[180, 424], [34, 424]]} l={19} toujours />
          <Fleche p={[[420, 424], [566, 424]]} l={19} toujours />
          <Legende x={98} y={482} t={'ÉCARTER'} />
          <Legende x={502} y={482} t={'ÉCARTER'} />
          <Fleche p={[[258, 700], [258, 650]]} />
          <Fleche p={[[342, 700], [342, 650]]} />
          <Legende x={300} y={722} t="PIEDS BIEN À PLAT" />
        </>
      )}
    </Scene>
  );
}
