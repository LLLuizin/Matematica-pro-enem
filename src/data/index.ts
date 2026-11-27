import type { Area, Topico } from "./types";
import { topicosNumeros } from "./numeros";
import { topicosAlgebra } from "./algebra";
import { topicoFuncaoConceito, topicoSistemas } from "./algebra-extra";
import { topicosGeometria } from "./geometria";
import { topicosEstatistica } from "./estatistica";

export const areas: Area[] = [
  {
    id: "numeros",
    nome: "Números e operações",
    descricao:
      "A base de quase toda questão: frações, porcentagem, proporção, juros e unidades de medida.",
  },
  {
    id: "algebra",
    nome: "Álgebra e funções",
    descricao:
      "Equações, funções, logaritmos e progressões. É aqui que mora a maior parte das questões “difíceis”.",
  },
  {
    id: "geometria",
    nome: "Geometria e trigonometria",
    descricao:
      "Áreas, volumes, semelhança, seno e cosseno, e a geometria no plano cartesiano.",
  },
  {
    id: "estatistica",
    nome: "Estatística, contagem e probabilidade",
    descricao:
      "Ler gráficos, interpretar médias, contar possibilidades e calcular chances.",
  },
];

const topicosAlgebraCompleta: Topico[] = topicosAlgebra.flatMap((t) => {
  if (t.slug === "equacoes-1grau") return [t, topicoSistemas];
  if (t.slug === "funcao-afim") return [topicoFuncaoConceito, t];
  return [t];
});

export const topicos: Topico[] = [
  ...topicosNumeros,
  ...topicosAlgebraCompleta,
  ...topicosGeometria,
  ...topicosEstatistica,
];

export function topicoPorSlug(slug: string): Topico | undefined {
  return topicos.find((t) => t.slug === slug);
}

export function posicao(slug: string): number {
  return topicos.findIndex((t) => t.slug === slug);
}

export function vizinhos(slug: string): { anterior?: Topico; proximo?: Topico } {
  const i = posicao(slug);
  return { anterior: topicos[i - 1], proximo: topicos[i + 1] };
}

export const totalExercicios = topicos.reduce(
  (soma, t) => soma + t.exercicios.length,
  0,
);

export const competencias: { n: number; titulo: string; habilidades: string }[] = [
  {
    n: 1,
    titulo:
      "Construir significados para os números naturais, inteiros, racionais e reais.",
    habilidades: "H1 a H5",
  },
  {
    n: 2,
    titulo:
      "Utilizar o conhecimento geométrico para realizar a leitura e a representação da realidade e agir sobre ela.",
    habilidades: "H6 a H9",
  },
  {
    n: 3,
    titulo:
      "Construir noções de grandezas e medidas para a compreensão da realidade e a solução de problemas do cotidiano.",
    habilidades: "H10 a H14",
  },
  {
    n: 4,
    titulo:
      "Construir noções de variação de grandezas para a compreensão da realidade e a solução de problemas do cotidiano.",
    habilidades: "H15 a H18",
  },
  {
    n: 5,
    titulo:
      "Modelar e resolver problemas que envolvem variáveis socioeconômicas ou técnico-científicas, usando representações algébricas.",
    habilidades: "H19 a H23",
  },
  {
    n: 6,
    titulo:
      "Interpretar informações de natureza científica e social obtidas da leitura de gráficos e tabelas, realizando previsão de tendência, extrapolação, interpolação e interpretação.",
    habilidades: "H24 a H26",
  },
  {
    n: 7,
    titulo:
      "Compreender o caráter aleatório e não determinístico dos fenômenos naturais e sociais e utilizar instrumentos adequados para medidas, determinação de amostras e cálculos de probabilidade.",
    habilidades: "H27 a H30",
  },
];
