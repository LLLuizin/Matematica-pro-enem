"use client";

import { useState } from "react";
import type { Exercicio, Nivel } from "@/data/types";
import { Texto, TextoCurto } from "./Texto";
import { FIGURAS } from "./figuras";
import type { Fig } from "./figuras/base";
import { limpar, registrar, useProgresso } from "@/lib/progresso";
import { cn } from "@/lib/utils";
import { FiguraApoio } from "./FiguraApoio";

const LETRAS = ["A", "B", "C", "D", "E"] as const;

const NIVEL: Record<Nivel, { nome: string; pontos: number }> = {
  facil: { nome: "Aquecimento", pontos: 1 },
  medio: { nome: "Nível ENEM", pontos: 2 },
  dificil: { nome: "Desafio", pontos: 3 },
};

export function Exercicios({
  slug,
  lista,
}: {
  slug: string;
  lista: Exercicio[];
}) {
  const progresso = useProgresso();
  const feitos = progresso[slug] ?? {};
  const respondidas = Object.keys(feitos).length;
  const acertos = Object.values(feitos).filter(Boolean).length;
  const [rodada, setRodada] = useState(0);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
        <p className="text-sm text-ink-2">
          {respondidas === 0
            ? `${lista.length} questões. Tente resolver no papel antes de olhar as alternativas.`
            : `Você acertou ${acertos} de ${respondidas} respondidas (${lista.length} no total).`}
        </p>
        {respondidas > 0 && (
          <button
            type="button"
            onClick={() => {
              limpar(slug);
              setRodada((r) => r + 1);
            }}
            className="rotulo underline underline-offset-4 hover:text-ink"
          >
            Recomeçar este tópico
          </button>
        )}
      </div>

      <ol className="space-y-8">
        {lista.map((ex, i) => (
          <li key={`${rodada}-${i}`}>
            <Questao
              ex={ex}
              numero={i + 1}
              figura={FIGURAS[slug]?.[i] ?? null}
              jaRespondida={feitos[i] !== undefined}
              aoConferir={(acertou) => {
                if (feitos[i] === undefined) registrar(slug, i, acertou);
              }}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

function Questao({
  ex,
  numero,
  figura,
  jaRespondida,
  aoConferir,
}: {
  ex: Exercicio;
  numero: number;
  figura: Fig | null;
  jaRespondida: boolean;
  aoConferir: (acertou: boolean) => void;
}) {
  const [escolha, setEscolha] = useState<number | null>(null);
  const [conferida, setConferida] = useState(false);
  const nivel = NIVEL[ex.nivel];
  const acertou = conferida && escolha === ex.gabarito;

  return (
    <article className="folha p-5 md:p-7">
      <header className="mb-4 flex items-center justify-between gap-3">
        <p className="rotulo flex items-center gap-3">
          <span className="font-display text-2xl normal-case tracking-normal text-ink">
            {String(numero).padStart(2, "0")}
          </span>
          <span>{nivel.nome}</span>
          <span aria-hidden className="flex gap-0.5">
            {[1, 2, 3].map((p) => (
              <span
                key={p}
                className={cn(
                  "h-2 w-2 border border-ink",
                  p <= nivel.pontos ? "bg-ink" : "bg-transparent",
                )}
              />
            ))}
          </span>
        </p>
        {conferida && (
          <span
            className={cn(
              "rotulo px-2 py-0.5",
              acertou ? "bg-folha-claro text-folha" : "bg-tomate-claro text-tomate",
            )}
          >
            {acertou ? "Acertou" : "Errou"}
          </span>
        )}
      </header>

      <Texto className="prosa text-[1.04rem]">{ex.enunciado}</Texto>

      {figura ? <div className="mt-5">{figura(conferida)}</div> : <FiguraApoio exercicio={ex} />}

      <div role="radiogroup" aria-label={`Alternativas da questão ${numero}`} className="mt-5 space-y-2">
        {ex.alternativas.map((alt, k) => {
          const marcada = escolha === k;
          const certa = conferida && k === ex.gabarito;
          const errada = conferida && marcada && k !== ex.gabarito;
          return (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={marcada}
              disabled={conferida}
              onClick={() => setEscolha(k)}
              className={cn(
                "flex w-full items-start gap-3 border px-3 py-2.5 text-left transition-colors",
                "border-rule bg-paper/60 enabled:hover:border-ink",
                marcada && !conferida && "border-ink bg-mostarda-claro/60",
                certa && "border-folha bg-folha-claro",
                errada && "border-tomate bg-tomate-claro",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 grid h-6 w-6 shrink-0 place-items-center border border-ink font-mono text-xs",
                  marcada && !conferida && "bg-ink text-paper",
                  certa && "bg-folha text-white border-folha",
                  errada && "bg-tomate text-white border-tomate",
                )}
              >
                {LETRAS[k]}
              </span>
              <span className="leading-snug">
                <TextoCurto>{alt}</TextoCurto>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!conferida ? (
          <button
            type="button"
            disabled={escolha === null}
            onClick={() => {
              setConferida(true);
              aoConferir(escolha === ex.gabarito);
            }}
            className="bg-ink px-4 py-2 text-sm font-medium text-paper transition-opacity disabled:opacity-35"
          >
            Conferir resposta
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setConferida(false);
              setEscolha(null);
            }}
            className="border border-ink px-4 py-2 text-sm font-medium hover:bg-paper-2"
          >
            Tentar de novo
          </button>
        )}
        {conferida && jaRespondida && (
          <span className="text-xs text-ink-3">A primeira tentativa é a que conta no seu placar.</span>
        )}
      </div>

      {conferida && (
        <div className="mt-5 border-l-[3px] border-caneta bg-caneta-claro/50 px-4 py-3">
          <p className="rotulo mb-2 text-caneta">
            Resposta: letra {LETRAS[ex.gabarito]}. Como chegar nela
          </p>
          <Texto className="prosa text-[0.98rem]">{ex.resolucao}</Texto>
        </div>
      )}
    </article>
  );
}
