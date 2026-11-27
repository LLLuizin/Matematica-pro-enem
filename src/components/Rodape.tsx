import Link from "next/link";

export function Rodape() {
  return (
    <footer className="no-print mt-24 border-t-[1.5px] border-ink bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-xl">
            Caderno <span className="italic text-ink-2">de Matemática</span>
          </p>
          <p className="mt-2 max-w-md text-sm text-ink-2">
            Material de estudo independente, sem ligação com o Inep ou com o MEC. As questões são
            autorais, escritas no estilo da prova, não são cópias de provas antigas.
          </p>
        </div>
        <div className="text-sm text-ink-2">
          <p className="rotulo mb-2">Pra consultar</p>
          <ul className="space-y-1">
            <li>
              <Link className="underline underline-offset-4" href="/edital/">
                O que a matriz do ENEM pede
              </Link>
            </li>
            <li>
              <a
                className="underline underline-offset-4"
                href="https://download.inep.gov.br/download/enem/matriz_referencia.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Matriz de referência oficial (PDF do Inep)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
