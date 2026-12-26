import type { ButtonHTMLAttributes, ReactNode } from 'react';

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

/** Question posée dans la page, par-dessus l'écran. */
export function Question({ titre, texte, oui, non, onOui, onNon }: { titre: string; texte: string; oui: string; non: string; onOui: () => void; onNon: () => void }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={titre} className="fixed inset-0 z-20 flex items-center justify-center overflow-auto bg-nuit/70 p-4">
      <div className="w-full max-w-xl rounded-3xl bg-white p-7">
        <h2 className="text-[30px] font-bold leading-tight">{titre}</h2>
        <p className="my-5">{texte}</p>
        <div className="grid gap-4">
          <Bouton ton="bleu" autoFocus onClick={onNon}>{non}</Bouton>
          <Bouton onClick={onOui}>{oui}</Bouton>
        </div>
      </div>
    </div>
  );
}
