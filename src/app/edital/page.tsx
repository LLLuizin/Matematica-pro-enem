import type { Metadata } from "next";
import Link from "next/link";
import { competencias, topicos } from "@/data";
import { AREA_ESTILO } from "@/lib/areas";

export const metadata: Metadata = {
  title: "O que a matriz do ENEM pede",
  description: "As 7 competências da matriz de Matemática do ENEM e em quais tópicos do caderno cada uma aparece.",
};

export default function Edital() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-10 pt-12">
      <p className="rotulo">Matriz de referência · Matemática e suas Tecnologias</p>
      <h1 className="mt-3 text-4xl md:text-6xl">O que a prova realmente cobra</h1>
      <p className="mt-5 max-w-2xl text-lg text-ink-2">
        O Inep não publica uma lista de “matérias”. Ele publica uma matriz com 7 competências e 30 habilidades,
        e dentro delas os objetos de conhecimento: conhecimentos numéricos, geométricos, de estatística e
        probabilidade, algébricos e algébricos-geométricos. Aqui está cada competência ligada aos tópicos do
        caderno que a treinam.
      </p>

      <div className="folha mt-8 grid gap-4 p-5 md:grid-cols-3">
        <div>
          <p className="rotulo">Edição 2026</p>
          <p className="mt-1 text-sm text-ink-2">As provas foram em 8 e 15 de novembro. Se você vai prestar em 2027, é pra essa edição que o caderno serve.</p>
        </div>
        <div>
          <p className="rotulo">2026 e 2027</p>
          <p className="mt-1 text-sm text-ink-2">A matriz atual segue valendo. O edital de 2026 mexeu em inscrição e acessibilidade, não no conteúdo de Matemática.</p>
        </div>
        <div>
          <p className="rotulo">A partir de 2028</p>
          <p className="mt-1 text-sm text-ink-2">O Inep discute uma nova matriz alinhada à BNCC. Quando sair a versão final, o caderno é atualizado.</p>
        </div>
      </div>

      <ol className="mt-12 space-y-10">
        {competencias.map((c) => {
          const ligados = topicos.filter((t) => t.competencias.includes(c.n));
          return (
            <li key={c.n} className="grid gap-4 border-t-[1.5px] border-ink pt-5 md:grid-cols-[5rem_1fr]">
              <div>
                <p className="font-display text-5xl italic leading-none text-tomate">C{c.n}</p>
                <p className="rotulo mt-2">{c.habilidades}</p>
              </div>
              <div>
                <p className="font-display text-xl leading-snug">{c.titulo}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ligados.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/topicos/${t.slug}/`}
                        className={`inline-block border px-2.5 py-1 text-sm hover:bg-paper-2 ${AREA_ESTILO[t.area].borda}`}
                      >
                        {t.titulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-14 border-l-[5px] border-mostarda bg-mostarda-claro/40 px-5 py-4">
        <p className="font-display text-lg">Sobre o “peso na prova”</p>
        <p className="mt-1 text-ink-2">
          Os quadradinhos no índice são uma estimativa editorial, feita a partir de como os assuntos costumam
          se repetir nas edições recentes. Servem pra você priorizar, não são uma promessa. Pra conferir a
          matriz na fonte, use o{" "}
          <a className="underline underline-offset-4" href="https://download.inep.gov.br/download/enem/matriz_referencia.pdf" target="_blank" rel="noreferrer">
            PDF oficial do Inep
          </a>
          .
        </p>
      </div>
    </div>
  );
}
