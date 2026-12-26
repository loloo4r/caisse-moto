import { Bande, Croix, Face, Fleche, Legende, Muscle, ROUGE, Scene, mix, type P, type PropsDessin } from '../rig';

const m = (p: P): P => [600 - p[0], p[1]];

export function OuvertureGenoux({ t, mode, compact }: PropsDessin) {
  const erreur = mode === 'erreur';
  const g: P = erreur ? [222, 520] : mix([264, 522], [208, 516], t);
  const d: P = erreur ? [392, 494] : m(g);
  const cheville: P = [246, 608];
  const chD: P = erreur ? [388, 574] : m(cheville);
  const cg: P = mix([270, 470], g, 0.62);
  const cd: P = mix([330, 470], d, 0.62);
  return (
    <Scene compact={compact} titre={erreur ? 'Ouverture des genoux, erreur : buste penché et pied décollé' : 'Ouverture des genoux : écarter les deux genoux, pieds à plat'}>
      <Face
        pose={{
          penche: erreur ? -46 : 0, triste: erreur, teteR: erreur ? -14 : 0, mainsDerriere: true,
          coudes: erreur ? [[150, 392], [366, 384]] : [[204, 388], [396, 388]],
          mains: erreur ? [[182, 470], [400, 466]] : [[190, 468], [410, 468]],
          genoux: [g, d], chevilles: [cheville, chD],
        }}
        surCuisses={!erreur && <>
          <Muscle d={`M246 462 L${mix([246, 462], [g[0] - 20, g[1] - 8], 0.55)}`} l={18} force={t} />
          <Muscle d={`M354 462 L${mix([354, 462], [d[0] + 20, d[1] - 8], 0.55)}`} l={18} force={t} />
        </>}
        bande={<><Bande p={[[cg[0] - 29, cg[1] + 6], [cd[0] + 29, cd[1] + 6]]} l={20} mou={erreur ? 0 : 7 * (1 - t)} /></>}
      />
      {erreur ? (
        <>
          <Fleche c={ROUGE} p={[[330, 140], [150, 170]]} toujours l={18} />
          <Legende c={ROUGE} x={300} y={65} t={'BUSTE PENCHÉ\nSUR LE CÔTÉ'} />
          <Fleche c={ROUGE} p={[[480, 640], [480, 540]]} toujours l={18} />
          <Croix p={[388, 622]} />
          <Legende c={ROUGE} x={420} y={715} t="PIED DÉCOLLÉ" />
        </>
      ) : (
        <>
          <Fleche p={[[160, 548], [30, 548]]} l={19} toujours />
          <Fleche p={[[440, 548], [570, 548]]} l={19} toujours />
          <Legende x={90} y={608} t="ÉCARTER" />
          <Legende x={510} y={608} t="ÉCARTER" />
          <Fleche p={[[100, 85], [70, 330], [162, 452]]} />
          <Fleche p={[[500, 85], [530, 330], [438, 452]]} />
          <Legende x={300} y={55} t="MAINS SUR LA CHAISE" />
          <Fleche p={[[246, 700], [246, 650]]} />
          <Fleche p={[[354, 700], [354, 650]]} />
          <Legende x={300} y={722} t="PIEDS BIEN À PLAT" />
        </>
      )}
    </Scene>
  );
}
