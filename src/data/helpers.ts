import type { Exercicio, Nivel } from "./types";

/** Atalho para escrever LaTeX sem duplicar barras: t`\frac{a}{b}` */
export const t = String.raw;

export const q = (
  nivel: Nivel,
  enunciado: string,
  alternativas: Exercicio["alternativas"],
  gabarito: Exercicio["gabarito"],
  resolucao: string,
): Exercicio => ({ nivel, enunciado, alternativas, gabarito, resolucao });
