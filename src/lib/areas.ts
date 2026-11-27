import type { AreaId } from "@/data/types";

export interface AreaEstilo {
  hex: string;
  texto: string;
  fundo: string;
  borda: string;
  grifo: string;
  numeral: string;
}

export const AREA_ESTILO: Record<AreaId, AreaEstilo> = {
  numeros: {
    hex: "#cf4128",
    texto: "text-tomate",
    fundo: "bg-tomate-claro",
    borda: "border-tomate",
    grifo: "var(--color-tomate-claro)",
    numeral: "I",
  },
  algebra: {
    hex: "#234f94",
    texto: "text-caneta",
    fundo: "bg-caneta-claro",
    borda: "border-caneta",
    grifo: "var(--color-caneta-claro)",
    numeral: "II",
  },
  geometria: {
    hex: "#2b6a4d",
    texto: "text-folha",
    fundo: "bg-folha-claro",
    borda: "border-folha",
    grifo: "var(--color-folha-claro)",
    numeral: "III",
  },
  estatistica: {
    hex: "#b97b00",
    texto: "text-mostarda",
    fundo: "bg-mostarda-claro",
    borda: "border-mostarda",
    grifo: "var(--color-mostarda-claro)",
    numeral: "IV",
  },
};
