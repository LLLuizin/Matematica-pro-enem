import Link from "next/link";

export function Cabecalho() {
  return (
    <header className="no-print sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-baseline gap-2" aria-label="Caderno de Matemática, página inicial">
          <span className="grid h-7 w-7 place-items-center bg-ink font-display text-lg italic leading-none text-paper">
            π
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Caderno <span className="italic font-normal text-ink-2">de Matemática</span>
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-[0.95rem]">
          <Link href="/#topicos" className="hover:underline decoration-tomate decoration-2 underline-offset-4">
            Tópicos
          </Link>
          <Link href="/edital/" className="hover:underline decoration-tomate decoration-2 underline-offset-4">
            Matriz do ENEM
          </Link>
        </nav>
      </div>
    </header>
  );
}
