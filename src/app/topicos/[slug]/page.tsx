import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { areas, posicao, topicoPorSlug, topicos, vizinhos } from "@/data";
import { explicacaoSimples } from "@/data/explicacoes-simples";
import { AREA_ESTILO } from "@/lib/areas";
import { Texto, Tex } from "@/components/Texto";
import { Incidencia } from "@/components/Incidencia";
import { Exercicios } from "@/components/Exercicios";
import { Viz } from "@/components/viz";

export const dynamicParams = false;

export function generateStaticParams() {
  return topicos.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = topicoPorSlug(slug);
  return t ? { title: t.titulo, description: t.resumo } : {};
}

export default async function PaginaTopico({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = topicoPorSlug(slug);
  if (!t) notFound();

  const area = areas.find((a) => a.id === t.area)!;
  const estilo = AREA_ESTILO[t.area];
  const numero = posicao(t.slug) + 1;
  const { anterior, proximo } = vizinhos(t.slug);

  const indice = [
    { id: "dia-a-dia", nome: "No dia a dia" },
    { id: "figura", nome: "Veja funcionando" },
    ...t.secoes.map((s, i) => ({ id: `parte-${i + 1}`, nome: s.titulo })),
    { id: "cuidado", nome: "Onde todo mundo erra" },
    { id: "exercicios", nome: "Exercícios" },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-10 pt-8">
      <nav aria-label="Você está em" className="rotulo flex flex-wrap gap-2">
        <Link href="/#topicos" className="hover:text-ink">Índice</Link>
        <span aria-hidden>/</span>
        <span className={estilo.texto}>{area.nome}</span>
      </nav>

      <header className="mt-6 border-b-[1.5px] border-ink pb-8">
        <div className="flex items-end gap-5">
          <span className={`font-display text-7xl italic leading-[0.8] md:text-8xl ${estilo.texto}`}>
            {String(numero).padStart(2, "0")}
          </span>
          <h1 className="text-4xl md:text-6xl">{t.titulo}</h1>
        </div>
        <p className="mt-5 max-w-2xl text-lg text-ink-2">{t.resumo}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2">
          <span className="flex items-center gap-2">
            <span className="rotulo">Peso na prova</span>
            <Incidencia nivel={t.incidencia} mostrarTexto />
          </span>
          <span className="rotulo">
            Competências da matriz: {t.competencias.map((c) => `C${c}`).join(" · ")}
          </span>
        </div>
      </header>

      <section aria-label="Explicação em palavras simples" className="mt-6 border-l-4 border-folha bg-folha-claro/45 px-5 py-4">
        <p className="rotulo mb-1 text-folha">A ideia sem complicar</p>
        <p className="max-w-4xl leading-relaxed text-ink">{explicacaoSimples(t)}</p>
      </section>

      <div className="mt-10 grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="no-print hidden lg:block">
          <nav aria-label="Neste tópico" className="sticky top-20">
            <p className="rotulo mb-3">Neste tópico</p>
            <ol className="space-y-1.5 border-l border-rule text-[0.92rem] leading-snug">
              {indice.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} className="-ml-px block border-l-2 border-transparent py-0.5 pl-3 text-ink-2 hover:border-ink hover:text-ink">
                    {i.nome}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <section id="dia-a-dia" aria-labelledby="h-dia">
            <div className="border-l-[5px] bg-paper-2/70 px-6 py-5" style={{ borderColor: estilo.hex }}>
              <p id="h-dia" className="rotulo">No dia a dia</p>
              <h2 className="mt-1 text-2xl">{t.cotidiano.titulo}</h2>
              <Texto className="prosa mt-3">{t.cotidiano.texto}</Texto>
            </div>
          </section>

          <section id="figura" aria-labelledby="h-figura">
            <h2 id="h-figura" className="text-2xl md:text-3xl">Veja funcionando</h2>
            <p className="mt-1 text-ink-2">Mexa nos controles. Não tem como estragar nada.</p>
            <div className="mt-5">
              <Viz nome={t.viz} />
            </div>
            <p className="mt-3 text-sm text-ink-2">{t.vizLegenda}</p>
          </section>

          {t.secoes.map((s, i) => (
            <section key={s.titulo} id={`parte-${i + 1}`} aria-labelledby={`h-parte-${i + 1}`}>
              <p className="rotulo">Parte {i + 1}</p>
              <h2 id={`h-parte-${i + 1}`} className="mt-1 text-2xl md:text-3xl">{s.titulo}</h2>
              <Texto className="prosa mt-4">{s.corpo}</Texto>
              {s.formula && (
                <div className="folha-suave mt-5 px-4 py-3 text-center">
                  <Tex f={s.formula} bloco />
                </div>
              )}
            </section>
          ))}

          <section id="cuidado" aria-labelledby="h-cuidado">
            <h2 id="h-cuidado" className="text-2xl md:text-3xl">Onde todo mundo erra</h2>
            <ul className="mt-4 space-y-3">
              {t.armadilhas.map((a) => (
                <li key={a} className="flex gap-3 border border-rule bg-mostarda-claro/40 px-4 py-3">
                  <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-mostarda" />
                  <Texto className="prosa">{a}</Texto>
                </li>
              ))}
            </ul>
          </section>

          <section id="exercicios" aria-labelledby="h-ex">
            <h2 id="h-ex" className="text-2xl md:text-3xl">Exercícios</h2>
            <p className="mb-6 mt-1 text-ink-2">Das mais tranquilas até as que pedem raciocínio de prova.</p>
            <Exercicios slug={t.slug} lista={t.exercicios} />
          </section>

          <nav aria-label="Outros tópicos" className="no-print grid gap-4 border-t-[1.5px] border-ink pt-6 sm:grid-cols-2">
            {anterior ? (
              <Link href={`/topicos/${anterior.slug}/`} className="group flex items-start gap-3 py-2 hover:bg-paper-2/70">
                <ArrowLeft className="mt-1 shrink-0" size={18} />
                <span>
                  <span className="rotulo block">Anterior</span>
                  <span className="font-display text-lg group-hover:underline">{anterior.titulo}</span>
                </span>
              </Link>
            ) : <span />}
            {proximo && (
              <Link href={`/topicos/${proximo.slug}/`} className="group flex items-start justify-end gap-3 py-2 text-right hover:bg-paper-2/70">
                <span>
                  <span className="rotulo block">Próximo</span>
                  <span className="font-display text-lg group-hover:underline">{proximo.titulo}</span>
                </span>
                <ArrowRight className="mt-1 shrink-0" size={18} />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
