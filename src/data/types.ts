export type AreaId = "numeros" | "algebra" | "geometria" | "estatistica";

export type Nivel = "facil" | "medio" | "dificil";

export interface Secao {
  titulo: string;
  /** Texto com **negrito**, *itálico*, $latex$ inline e listas com "- " */
  corpo: string;
  /** Fórmula em destaque (LaTeX, modo display) */
  formula?: string;
}

export interface Exercicio {
  nivel: Nivel;
  enunciado: string;
  alternativas: [string, string, string, string, string];
  /** índice da alternativa correta (0 = A) */
  gabarito: 0 | 1 | 2 | 3 | 4;
  resolucao: string;
}

export interface Topico {
  slug: string;
  area: AreaId;
  titulo: string;
  resumo: string;
  /** Quanto o assunto aparece nas provas recentes */
  incidencia: "alta" | "media" | "baixa";
  /** Competências de área da matriz do ENEM (1 a 7) */
  competencias: number[];
  cotidiano: { titulo: string; texto: string };
  secoes: Secao[];
  armadilhas: string[];
  /** chave do componente interativo em components/viz */
  viz: string;
  vizLegenda: string;
  exercicios: Exercicio[];
}

export interface Area {
  id: AreaId;
  nome: string;
  descricao: string;
}
