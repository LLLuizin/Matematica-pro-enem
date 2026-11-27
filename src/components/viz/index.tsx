"use client";

import type { ComponentType } from "react";
import { VizFracoes, VizProporcao, VizPorcentagem, VizJuros, VizPotencias, VizMMC, VizUnidades } from "./numeros";
import { VizBalanca, VizBhaskara, VizAfim, VizQuadratica, VizExponencial, VizLogaritmo, VizProgressoes } from "./algebra";
import { VizFuncoes, VizSistemas } from "./algebra-extra";
import { VizTriangulos, VizSemelhanca, VizAreas, VizCirculo, VizSolidos, VizTrigTriangulo, VizTrigCiclo, VizAnalitica } from "./geometria";
import { VizGraficos, VizMedidas, VizDispersao, VizCombinatoria, VizProbabilidade } from "./estatistica";

export const VIZ: Record<string, ComponentType> = {
  fracoes: VizFracoes,
  proporcao: VizProporcao,
  porcentagem: VizPorcentagem,
  juros: VizJuros,
  potencias: VizPotencias,
  mmc: VizMMC,
  unidades: VizUnidades,
  balanca: VizBalanca,
  funcoes: VizFuncoes,
  sistemas: VizSistemas,
  bhaskara: VizBhaskara,
  afim: VizAfim,
  quadratica: VizQuadratica,
  exponencial: VizExponencial,
  logaritmo: VizLogaritmo,
  progressoes: VizProgressoes,
  triangulos: VizTriangulos,
  semelhanca: VizSemelhanca,
  areas: VizAreas,
  circulo: VizCirculo,
  solidos: VizSolidos,
  trigTriangulo: VizTrigTriangulo,
  trigCiclo: VizTrigCiclo,
  analitica: VizAnalitica,
  graficos: VizGraficos,
  medidas: VizMedidas,
  dispersao: VizDispersao,
  combinatoria: VizCombinatoria,
  probabilidade: VizProbabilidade,
};

export function Viz({ nome }: { nome: string }) {
  const Componente = VIZ[nome];
  if (!Componente) return null;
  return <Componente />;
}
