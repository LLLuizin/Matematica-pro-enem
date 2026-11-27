"use client";

import { useSyncExternalStore } from "react";

const CHAVE = "caderno-enem-progresso-v1";

/** { [slug]: { [indiceDoExercicio]: acertou } } */
export type Progresso = Record<string, Record<number, boolean>>;

const VAZIO: Progresso = {};
const ouvintes = new Set<() => void>();
let cache: { bruto: string | null; valor: Progresso } = { bruto: null, valor: VAZIO };

function ler(): Progresso {
  if (typeof window === "undefined") return VAZIO;
  let bruto: string | null = null;
  try {
    bruto = window.localStorage.getItem(CHAVE);
  } catch {
    return cache.valor;
  }
  if (bruto === cache.bruto) return cache.valor;
  let valor: Progresso = VAZIO;
  if (bruto) {
    try {
      valor = JSON.parse(bruto) as Progresso;
    } catch {
      valor = VAZIO;
    }
  }
  cache = { bruto, valor };
  return valor;
}

function assinar(fn: () => void) {
  ouvintes.add(fn);
  const aoMudarEmOutraAba = (e: StorageEvent) => {
    if (e.key === CHAVE) fn();
  };
  window.addEventListener("storage", aoMudarEmOutraAba);
  return () => {
    ouvintes.delete(fn);
    window.removeEventListener("storage", aoMudarEmOutraAba);
  };
}

export function registrar(slug: string, indice: number, acertou: boolean) {
  const atual = ler();
  const novo: Progresso = {
    ...atual,
    [slug]: { ...(atual[slug] ?? {}), [indice]: acertou },
  };
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(novo));
  } catch {
    /* navegador sem armazenamento: segue sem salvar */
  }
  ouvintes.forEach((fn) => fn());
}

export function limpar(slug?: string) {
  const atual = ler();
  let novo: Progresso = {};
  if (slug) {
    novo = { ...atual };
    delete novo[slug];
  }
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(novo));
  } catch {
    /* ignora */
  }
  ouvintes.forEach((fn) => fn());
}

export function useProgresso(): Progresso {
  return useSyncExternalStore(assinar, ler, () => VAZIO);
}
