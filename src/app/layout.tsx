import type { Metadata } from "next";
import { Fraunces, Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "@/styles/globals.css";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--nf-display",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const corpo = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--nf-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--nf-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Caderno de Matemática | ENEM",
    template: "%s · Caderno de Matemática",
  },
  description:
    "Todos os assuntos de Matemática do ENEM, tópico por tópico, com explicações simples, figuras interativas e exercícios no estilo da prova.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${corpo.variable} ${mono.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <Cabecalho />
        <main className="flex-1">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
