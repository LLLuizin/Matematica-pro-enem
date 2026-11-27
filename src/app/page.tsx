import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { areas, topicos, totalExercicios } from "@/data";
import { AREA_ESTILO } from "@/lib/areas";
import { FiguraCapa } from "@/components/FiguraCapa";
import { Incidencia } from "@/components/Incidencia";
import { ProgressoGeral, ProgressoTopico } from "@/components/Progresso";

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-12 md:grid-cols-[1.2fr_1fr] md:pt-20">
        <div>
          <p className="rotulo">Matemática e suas Tecnologias · matriz vigente em 2026 e 2027</p>
          <h1 className="mt-4 text-[2.7rem] leading-[1.04] md:text-[4.2rem]">
            Toda a matemática do ENEM, <span className="grifo">num caderno só.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-2">
            Cada assunto tem explicação em linguagem de conversa, um exemplo do dia a dia, uma figura que você
            mexe pra ver a conta acontecendo e questões no estilo da prova. Vai do básico (porcentagem, regra de
            três) até o que assusta: logaritmo, trigonometria, geometria analítica.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/topicos/${topicos[0].slug}/`}
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-medium text-paper hover:bg-tomate transition-colors"
            >
              Começar pelo primeiro tópico <ArrowRight size={18} />
            </Link>
            <Link href="#topicos" className="inline-flex items-center border-[1.5px] border-ink px-5 py-3 font-medium hover:bg-paper-2">
              Ver o índice
            </Link>
          </div>
        </div>
        <FiguraCapa />
      </section>

      <section aria-label="Números do caderno" className="border-y-[1.5px] border-ink bg-paper-2/70">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-6 md:grid-cols-4">
          <div>
            <dt className="rotulo">tópicos</dt>
            <dd className="font-display text-4xl leading-none md:text-5xl">{topicos.length}</dd>
          </div>
          <div>
            <dt className="rotulo">figuras interativas</dt>
            <dd className="font-display text-4xl leading-none md:text-5xl">{topicos.length}</dd>
          </div>
          <div>
            <dt className="rotulo">questões com resolução</dt>
            <dd className="font-display text-4xl leading-none md:text-5xl">{totalExercicios}</dd>
          </div>
          <div>
            <dt className="rotulo">seu placar neste navegador</dt>
            <dd>
              <ProgressoGeral total={totalExercicios} />
            </dd>
          </div>
        </dl>
      </section>

      <section id="topicos" className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="text-3xl md:text-4xl">Índice</h2>
        <p className="mt-2 max-w-2xl text-ink-2">
          A ordem foi pensada pra uma coisa puxar a outra, mas você pode pular pra onde quiser. Os quadradinhos
          mostram o peso do assunto na prova.
        </p>

        <div className="mt-10 space-y-14">
          {areas.map((area) => {
            const estilo = AREA_ESTILO[area.id];
            const lista = topicos.filter((t) => t.area === area.id);
            return (
              <div key={area.id} className="grid gap-4 md:grid-cols-[15rem_1fr] md:gap-10">
                <div className="md:sticky md:top-20 md:self-start">
                  <p className={`font-display text-6xl italic leading-none ${estilo.texto}`}>{estilo.numeral}</p>
                  <h3 className="mt-3 text-2xl">{area.nome}</h3>
                  <p className="mt-2 text-sm text-ink-2">{area.descricao}</p>
                </div>
                <ol className="border-t-[1.5px] border-ink">
                  {lista.map((t) => {
                    const numero = topicos.indexOf(t) + 1;
                    return (
                      <li key={t.slug} className="border-b border-rule">
                        <Link
                          href={`/topicos/${t.slug}/`}
                          className="group grid grid-cols-[2.6rem_1fr_auto] items-baseline gap-x-3 px-1 py-4 transition-colors hover:bg-paper-2/80 md:grid-cols-[3rem_1fr_auto_4rem]"
                        >
                          <span className={`font-mono text-sm ${estilo.texto}`}>{String(numero).padStart(2, "0")}</span>
                          <span>
                            <span className="block font-display text-xl leading-tight group-hover:underline decoration-2 underline-offset-4" style={{ textDecorationColor: estilo.hex }}>
                              {t.titulo}
                            </span>
                            <span className="mt-1 block text-[0.95rem] leading-snug text-ink-2">{t.resumo}</span>
                          </span>
                          <span className="hidden md:block">
                            <Incidencia nivel={t.incidencia} />
                          </span>
                          <span className="justify-self-end">
                            <ProgressoTopico slug={t.slug} total={t.exercicios.length} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-3xl md:text-4xl">Um jeito de estudar que funciona</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {[
            ["Leia com um lápis na mão.", "Quando o texto fizer uma conta, refaça no papel. Matemática entra pelo punho, não só pelos olhos."],
            ["Brinque com a figura antes de ler a fórmula.", "Mexa nos controles até você conseguir prever o que vai acontecer. Depois a fórmula só dá nome pro que você já viu."],
            ["Resolva antes de espiar as alternativas.", "No ENEM as alternativas são feitas pra te enganar com erros comuns. Chegar no resultado sozinho te protege."],
            ["Errou? Leia a resolução e refaça no dia seguinte.", "O erro que você entende hoje vira ponto na prova. Se for refazendo, o placar sobe sozinho."],
          ].map(([titulo, texto], i) => (
            <li key={titulo} className="grid grid-cols-[2.5rem_1fr] gap-3">
              <span className="font-display text-3xl italic leading-none text-tomate">{i + 1}</span>
              <div>
                <p className="font-display text-xl">{titulo}</p>
                <p className="mt-1 text-ink-2">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
