"use client";

import { useProgresso } from "@/lib/progresso";

/** Marcador discreto ao lado de cada tópico no índice */
export function ProgressoTopico({ slug, total }: { slug: string; total: number }) {
  const p = useProgresso()[slug];
  const feitas = p ? Object.keys(p).length : 0;
  const acertos = p ? Object.values(p).filter(Boolean).length : 0;
  if (feitas === 0) {
    return <span className="rotulo">0/{total}</span>;
  }
  return (
    <span className="rotulo text-ink" title={`${acertos} acertos em ${feitas} respondidas`}>
      <span className={acertos === total ? "grifo" : ""}>
        {acertos}/{total}
      </span>
    </span>
  );
}

/** Resumo geral na capa */
export function ProgressoGeral({ total }: { total: number }) {
  const prog = useProgresso();
  let feitas = 0;
  let acertos = 0;
  for (const slug of Object.keys(prog)) {
    for (const v of Object.values(prog[slug])) {
      feitas++;
      if (v) acertos++;
    }
  }
  return (
    <div>
      <p className="font-display text-4xl leading-none md:text-5xl">
        {acertos}
        <span className="text-ink-3">/{total}</span>
      </p>
      <p className="rotulo mt-2">
        {feitas === 0 ? "questões certas (você ainda não começou)" : `acertos em ${feitas} respondidas`}
      </p>
    </div>
  );
}
