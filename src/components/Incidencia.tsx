import type { Topico } from "@/data/types";

const TEXTO = {
  alta: "cai quase todo ano",
  media: "aparece com frequência",
  baixa: "aparece de vez em quando",
} as const;

export function Incidencia({ nivel, mostrarTexto = false }: { nivel: Topico["incidencia"]; mostrarTexto?: boolean }) {
  const cheios = nivel === "alta" ? 3 : nivel === "media" ? 2 : 1;
  return (
    <span className="inline-flex items-center gap-2" title={`Peso na prova: ${TEXTO[nivel]} (estimativa editorial)`}>
      <span aria-hidden className="flex gap-0.5">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-2.5 w-2.5 border border-ink ${n <= cheios ? "bg-ink" : ""}`} />
        ))}
      </span>
      {mostrarTexto ? (
        <span className="rotulo">{TEXTO[nivel]}</span>
      ) : (
        <span className="sr-only">{TEXTO[nivel]}</span>
      )}
    </span>
  );
}
