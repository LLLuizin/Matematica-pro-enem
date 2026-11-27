import type { Exercicio } from "@/data/types";
import { TextoCurto } from "./Texto";

const CORES = ["#cf4128", "#234f94", "#2b6a4d", "#b97b00"];
type DadoVisual = { valor: string; contexto: string };

function extrairDados(texto: string): DadoVisual[] {
  const fracoes = [...texto.matchAll(/\\\\frac\{([^{}]+)\}\{([^{}]+)\}/g)];
  if (fracoes.length > 0) {
    return fracoes.slice(0, 4).map((m, i) => ({
      valor: "$" + "\\\\frac{" + m[1] + "}{" + m[2] + "}" + "$",
      contexto: i === 0 ? "Aluguel" : i === 1 ? "Alimentação" : "Outra parte do salário",
    }));
  }
  const regex = /R\$\s?\d[\d.,]*|\d[\d.,]*(?:\s?(?:%|km\/h|m\/s|km|cm|mm|m²|m³|mL|L|kg|g|min|h|s|anos?|meses?|dias?))?/gi;
  const encontrados = [...texto.matchAll(regex)];
  const unicos = new Set<string>();
  return encontrados.filter((m) => {
    const valor = (m[0] ?? "").trim();
    if (!valor || unicos.has(valor.toLowerCase())) return false;
    unicos.add(valor.toLowerCase());
    return true;
  }).slice(0, 4).map((m) => {
    const inicio = Math.max(0, (m.index ?? 0) - 30);
    const fim = Math.min(texto.length, (m.index ?? 0) + m[0].length + 28);
    return { valor: m[0].trim(), contexto: texto.slice(inicio, fim).replace(/\s+/g, " ").trim() };
  });
}

export function FiguraApoio({ exercicio }: { exercicio: Exercicio }) {
  const dados = extrairDados(exercicio.enunciado);
  const temFracoes = dados.some((d) => d.valor.includes("\\\\frac"));
  return (
    <figure className="mx-auto mt-5 max-w-[38rem] overflow-hidden border border-rule bg-[#fffdf7]">
      <div className="border-b border-rule bg-paper-2/60 px-4 py-3">
        <p className="rotulo">Organize as informações</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-3">
          {temFracoes ? "Veja quanto do salário é destinado a cada gasto." : "Leitura visual dos dados do enunciado."}
        </p>
      </div>
      {temFracoes ? (
        <div className="grid gap-3 p-4 sm:grid-cols-2">
          {dados.map((d, i) => (
            <div key={i} className="min-w-0 border border-rule bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-2">{d.contexto}</p>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center border-2 bg-white text-2xl font-semibold"
                  style={{ borderColor: CORES[i % CORES.length], color: CORES[i % CORES.length] }}
                >
                  <TextoCurto>{d.valor}</TextoCurto>
                </span>
                <p className="min-w-0 text-sm leading-snug text-ink-2">
                  do salário é usado com {d.contexto.toLowerCase()}.
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-2 p-3 sm:grid-cols-2">
          {dados.map((d, i) => (
            <div key={i} className="flex min-w-0 items-center gap-3 border border-rule/80 bg-white px-3 py-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold text-white" style={{ backgroundColor: CORES[i % CORES.length] }}>
                {d.valor.length > 7 ? d.valor.slice(0, 6) + "…" : d.valor}
              </span>
              <span className="min-w-0 flex-1 text-sm leading-snug text-ink-2">
                <TextoCurto>{d.contexto}</TextoCurto>
              </span>
            </div>
          ))}
          {dados.length === 0 && <p className="text-sm text-ink-2">Leia o enunciado e destaque os dados importantes antes de começar a conta.</p>}
        </div>
      )}
      <div className="flex items-start gap-3 border-t border-rule bg-caneta-claro/35 px-4 py-3">
        <svg viewBox="0 0 44 44" className="h-10 w-10 shrink-0" role="img" aria-label="Símbolo de pergunta">
          <circle cx="22" cy="22" r="19" fill="#fffdf7" stroke="#234f94" strokeWidth="2" />
          <text x="22" y="30" textAnchor="middle" fontSize="25" fill="#234f94" fontWeight="700">?</text>
        </svg>
        <p className="pt-1 text-sm leading-snug text-ink">
          <strong>Agora pense:</strong> qual parte do salário foi gasta ao todo? E qual parte ainda sobrou?
        </p>
      </div>
    </figure>
  );
}
