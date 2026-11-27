import type { Fig } from "./base";
import { FIG_NUMEROS } from "./numeros";
import { FIG_ALGEBRA } from "./algebra";
import { FIG_ALGEBRA_EXTRA } from "./algebra-extra";
import { FIG_GEOMETRIA } from "./geometria";
import { FIG_ESTATISTICA } from "./estatistica";

/**
 * Figuras dos exercícios, por tópico (slug).
 * Cada lista segue a ordem dos exercícios do tópico; `null` = esse exercício não tem figura.
 */
export const FIGURAS: Record<string, (Fig | null)[]> = {
  ...FIG_NUMEROS,
  ...FIG_ALGEBRA,
  ...FIG_ALGEBRA_EXTRA,
  ...FIG_GEOMETRIA,
  ...FIG_ESTATISTICA,
};
