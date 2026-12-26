import { Component, useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

const TONS = {
  bleu: 'border-action bg-action text-white hover:bg-[#0C3F92]',
  vert: 'border-ok bg-ok text-white hover:bg-[#0F5F29]',
  rouge: 'border-non bg-non text-white hover:bg-[#9E1F1F]',
  clair: 'bg-white text-nuit border-nuit/60 hover:bg-[#EAF1FC]',
} as const;

export function Bouton({ ton = 'clair', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { ton?: keyof typeof TONS }) {
  return (
    <button
      type="button"
      {...p}
      className={`min-h-[68px] rounded-2xl border-2 px-6 py-3 text-[22px] font-bold leading-tight transition-colors disabled:opacity-60 ${TONS[ton]} ${className}`}
    />
  );
}

export function Page({ titre, retour, children }: { titre: string; retour: () => void; children: ReactNode }) {
  return (
    <>
      <header className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Bouton onClick={retour}><span aria-hidden>←</span> Retour</Bouton>
        <h1 className="text-[30px] font-bold leading-tight sm:text-[36px]">{titre}</h1>
      </header>
      {children}
    </>
  );
}

export function Liste({ items, type }: { items: string[]; type: 'oui' | 'non' | 'num' }) {
  return (
    <ul className="space-y-3">
      {items.map((x, i) => (
        <li key={x} className="flex gap-3">
          <span aria-hidden className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[20px] font-bold leading-none text-white ${type === 'non' ? 'bg-non' : type === 'oui' ? 'bg-ok' : 'bg-nuit'}`}>
            {type === 'num' ? i + 1 : type === 'oui' ? '✓' : '✕'}
          </span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** Question posée dans une vraie boîte de dialogue : le clavier reste dedans, Échap équivaut à « non ». */
export function Question({ titre, texte, oui, non, onOui, onNon }: { titre: string; texte: string; oui: string; non: string; onOui: () => void; onNon: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={titre} onCancel={(e) => { e.preventDefault(); onNon(); }}
      className="w-[calc(100%-2rem)] max-w-xl rounded-3xl bg-white p-7 text-nuit backdrop:bg-nuit/70">
      <h2 className="text-[30px] font-bold leading-tight">{titre}</h2>
      <p className="my-5">{texte}</p>
      <div className="grid gap-4">
        <Bouton ton="bleu" autoFocus onClick={onNon}>{non}</Bouton>
        <Bouton onClick={onOui}>{oui}</Bouton>
      </div>
    </dialog>
  );
}

/** Choix entre deux ou trois gros boutons. */
export function Options<T extends string | number | boolean>({ titre, valeur, options, choisir }: { titre: string; valeur: T; options: [T, string][]; choisir: (v: T) => void }) {
  return (
    <div role="group" aria-label={titre}>
      <p className="mb-2 text-[24px] font-bold">{titre}</p>
      <div className="flex flex-wrap gap-3">
        {options.map(([v, nom]) => (
          <Bouton key={nom} ton={v === valeur ? 'bleu' : 'clair'} aria-pressed={v === valeur} onClick={() => choisir(v)}>{v === valeur && <span aria-hidden>✓ </span>}{nom}</Bouton>
        ))}
      </div>
    </div>
  );
}

/** Si un écran plante, un gros bouton pour relancer plutôt qu'une page blanche. */
export class Secours extends Component<{ children: ReactNode }, { panne: boolean }> {
  state = { panne: false };
  static getDerivedStateFromError() { return { panne: true }; }
  render() {
    if (!this.state.panne) return this.props.children;
    return (
      <main className="mx-auto max-w-xl p-8">
        <h1 className="mb-4 text-[34px] font-bold leading-tight">Un petit problème est survenu</h1>
        <p className="mb-6">Relâchez la bande, puis relancez l’application. Votre suivi est conservé.</p>
        <Bouton ton="vert" className="w-full" onClick={() => location.reload()}>Relancer l’application</Bouton>
      </main>
    );
  }
}
