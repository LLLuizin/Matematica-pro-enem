import type { Topico } from "./types";
import { q, t } from "./helpers";

export const topicoFuncaoConceito: Topico = {
  slug: "funcao-conceito",
  area: "algebra",
  titulo: "O que é uma função: domínio, imagem e gráficos",
  resumo: "A ideia por trás de toda função: uma grandeza que depende de outra. Como ler domínio, imagem, raízes e crescimento num gráfico.",
  incidencia: "alta",
  competencias: [4, 5],
  cotidiano: {
    titulo: "Quanto custa a corrida?",
    texto: t`
Você abre o aplicativo, digita o destino e ele devolve **um** preço. Para uma corrida de 8 km, aparece R$ 25 e não "entre R$ 20 e R$ 30". Dado o quilômetro, existe um único valor a pagar.

Isso é uma **função**: uma regra que, para cada entrada, devolve exatamente uma saída. O preço **depende** da distância. Quase toda questão de matemática aplicada do ENEM, de conta de luz a lançamento de foguete, é uma função disfarçada, e saber ler o que ela diz já resolve boa parte da prova.
`,
  },
  secoes: [
    {
      titulo: "Função é uma regra de dependência",
      corpo: t`
Uma função liga duas grandezas: a que você escolhe (a **variável independente**, chamada de $x$) e a que resulta dela (a **dependente**, $y$ ou $f(x)$). A leitura é "$f$ de $x$": o valor de $f$ quando a entrada é $x$.

Para a corrida de táxi com bandeirada de R$ 5 e R$ 2,50 por quilômetro, $f(x)=5+2{,}5x$. Se $x=8$, então $f(8)=5+2{,}5\cdot 8=25$.

A regra de ouro: **cada valor de $x$ tem um, e apenas um, valor de $y$**. Dois $x$ diferentes podem dar o mesmo $y$ (dois destinos podem custar igual), mas um mesmo $x$ nunca dá dois $y$.
`,
      formula: t`y=f(x)`,
    },
    {
      titulo: "Domínio, contradomínio e imagem",
      corpo: t`
- **Domínio:** os valores de $x$ que fazem sentido. No táxi, distâncias de 0 a, digamos, 10 km. Não existe distância negativa.
- **Contradomínio:** o conjunto onde o resultado "pode" cair (em geral, os números reais).
- **Imagem:** os valores de $y$ que **de fato** aparecem. É a parte do contradomínio que a função atinge.

Num reservatório que esvazia, $V(t)=1000-125t$, com $t$ de 0 a 8 horas, o domínio é $[0,8]$ e a imagem é $[0,1000]$: o volume nunca passa de 1000 nem fica negativo.

Quando o enunciado não diz o domínio, ele é "o maior possível": excluem-se o que quebra a conta (divisão por zero, raiz de número negativo).
`,
    },
    {
      titulo: "Lendo o gráfico",
      corpo: t`
No gráfico, o eixo horizontal traz $x$ e o vertical traz $f(x)$. Para achar $f(a)$, ande até $x=a$ no eixo horizontal, suba (ou desça) até a curva e leia a altura. Para achar **onde** $f(x)$ vale certo número, faça o caminho inverso: parta da altura e veja quais $x$ a curva cruza.

O que o ENEM costuma perguntar:

- **Raiz (ou zero):** o $x$ em que a curva toca o eixo horizontal, ou seja, $f(x)=0$.
- **Sinal:** onde a curva está acima ($f>0$) ou abaixo ($f<0$) do eixo.
- **Crescente / decrescente:** subindo ou descendo conforme $x$ aumenta.
- **Máximo e mínimo:** os pontos mais alto e mais baixo.
- **Ponto de partida:** $f(0)$, onde a curva corta o eixo vertical.
`,
    },
    {
      titulo: "Teste da reta vertical",
      corpo: t`
Como cada $x$ só pode ter um $y$, **nenhuma reta vertical** pode cruzar o gráfico de uma função em mais de um ponto.

A relação $x=y^2$ falha: para $x=4$ temos $y=2$ **e** $y=-2$. Já $y=x^2$ passa, porque para cada $x$ só existe um $y$ (mesmo que $x=2$ e $x=-2$ levem ao mesmo valor).
`,
    },
    {
      titulo: "Função composta",
      corpo: t`
Às vezes o resultado de uma função vira a entrada de outra: o custo depende da produção, e a produção depende das horas trabalhadas. Escreve-se $f(g(x))$ e se resolve **de dentro pra fora**.

Se $f(x)=2x+1$ e $g(x)=x^2$, então $f(g(3))$ começa por $g(3)=9$ e depois $f(9)=19$. Já $g(f(3))$ começa por $f(3)=7$ e dá $g(7)=49$. A ordem **muda** o resultado.
`,
      formula: t`(f\circ g)(x)=f\big(g(x)\big)`,
    },
  ],
  armadilhas: [
    t`**Confundir $f(x)$ com $f\cdot x$.** $f(3)$ é "o valor de $f$ quando $x=3$", nunca uma multiplicação.`,
    t`**Trocar os eixos.** A entrada $x$ fica no horizontal e a saída $f(x)$ no vertical. Ler ao contrário dá respostas absurdas.`,
    t`**Misturar domínio com imagem.** Domínio é o que **entra**, imagem é o que **sai**.`,
    t`**Inverter a ordem na composição.** $f(g(x))$ e $g(f(x))$ quase sempre são diferentes.`,
  ],
  viz: "funcoes",
  vizLegenda: "Escolha uma situação e arraste x. As linhas pontilhadas mostram o caminho de leitura do gráfico: de x até a curva e da curva até f(x).",
  exercicios: [
    q("facil",
      t`O preço de uma corrida de aplicativo é dado por $f(x)=5+2{,}5x$, em reais, em que $x$ é a distância em quilômetros. Quanto custa uma corrida de 8 km?`,
      ["R$ 20,00", "R$ 25,00", "R$ 27,50", "R$ 30,00", "R$ 52,50"], 1,
      t`$f(8)=5+2{,}5\cdot 8=5+20=25$.

Quem deu R$ 20 esqueceu a bandeirada de R$ 5. Quem chegou em R$ 52,50 somou 5 + 2,5 e multiplicou por 8, algo que a fórmula não manda fazer.`),
    q("medio",
      t`Um reservatório tem 1000 litros e é esvaziado por um ralo. O volume restante, em litros, após $t$ horas é $V(t)=1000-125t$. Depois de quantas horas o reservatório estará completamente vazio?`,
      ["6", "7", "8", "9", "10"], 2,
      t`Vazio significa $V(t)=0$:

$1000-125t=0\ \Rightarrow\ 125t=1000\ \Rightarrow\ t=8$.

Essa é a **raiz** da função: o ponto onde o gráfico toca o eixo horizontal.`),
    q("medio",
      t`A altura, em metros, de uma bola lançada para cima é dada por $h(t)=-5t^2+20t$, em que $t$ é o tempo em segundos, de $t=0$ até o instante em que ela volta ao chão. Qual é o conjunto imagem dessa função nesse intervalo?`,
      [t`$[0,\ 20]$`, t`$[0,\ 4]$`, t`$[0,\ 40]$`, t`$[-20,\ 20]$`, t`$[2,\ 20]$`], 0,
      t`A bola começa no chão: $h(0)=0$. Volta ao chão quando $-5t^2+20t=0$, ou seja, $5t(4-t)=0$, em $t=4$. O domínio é $[0,4]$.

A altura máxima fica no meio do trajeto, em $t=2$: $h(2)=-20+40=20$.

A altura vai de 0 a 20 metros, então a imagem é $[0,20]$. O intervalo $[0,4]$ é o **domínio** (o tempo), e não a imagem.`),
    q("dificil",
      t`Sejam $f(x)=2x+1$ e $g(x)=x^2$. Qual é o valor de $f(g(3))-g(f(3))$?`,
      ["-30", "-10", "0", "30", "68"], 0,
      t`$f(g(3))$: primeiro $g(3)=9$, depois $f(9)=2\cdot 9+1=19$.

$g(f(3))$: primeiro $f(3)=7$, depois $g(7)=49$.

$19-49=-30$.`),
    q("dificil",
      t`Qual das relações abaixo **não** define $y$ como função de $x$?`,
      [t`$y=3x-2$`, t`$y=x^2$`, t`$x=y^2$`, t`$y=|x|$`, t`$y=2^x$`], 2,
      t`Em $x=y^2$, tomando $x=4$ obtemos $y=2$ e também $y=-2$. Um mesmo $x$ gera dois valores de $y$, o que viola a definição.

Nas demais, cada $x$ produz um único $y$. Em $y=x^2$ e $y=|x|$, é verdade que $x$ e $-x$ dão o mesmo $y$, mas isso é permitido: a regra proíbe um $x$ com dois $y$, e não o contrário.`),
  ],
};

export const topicoSistemas: Topico = {
  slug: "sistemas-matrizes",
  area: "algebra",
  titulo: "Sistemas lineares e matrizes",
  resumo: "Duas informações, duas incógnitas. Como resolver, quando há uma solução, nenhuma ou infinitas, e para que servem as matrizes.",
  incidencia: "media",
  competencias: [5],
  cotidiano: {
    titulo: "Quanto custa cada coisa?",
    texto: t`
Na padaria, você pagou R$ 9 por **2 pães e 1 suco**. Sua amiga pagou R$ 12 por **1 pão e 2 sucos**. Nenhuma das duas viu o preço individual. Dá para descobrir?

Dá, porque você tem duas informações e duas incógnitas. Isso é um **sistema linear**. Os preços saem: pão R$ 2 e suco R$ 5. É assim que se descobre o preço de cada item, a idade de duas pessoas, as quantidades de uma mistura.
`,
  },
  secoes: [
    {
      titulo: "Montando o sistema",
      corpo: t`
Dê uma letra para cada coisa que você não sabe e traduza cada frase do enunciado em uma equação. Com $x$ para o preço do pão e $y$ para o do suco:

$$\begin{cases}2x+y=9\\x+2y=12\end{cases}$$

Resolver é achar o par $(x,y)$ que faz **as duas** equações serem verdadeiras ao mesmo tempo.
`,
    },
    {
      titulo: "Método da substituição",
      corpo: t`
Isole uma incógnita em uma equação e substitua na outra.

Da primeira, $y=9-2x$. Na segunda: $x+2(9-2x)=12$, então $x+18-4x=12$, logo $-3x=-6$ e $x=2$. Voltando: $y=9-2\cdot2=5$.

Funciona sempre, e é o melhor quando alguma incógnita já aparece "sozinha" (coeficiente 1).
`,
    },
    {
      titulo: "Método da adição",
      corpo: t`
Some (ou subtraia) as equações de modo que uma incógnita desapareça. Se os coeficientes não se cancelam, multiplique uma equação inteira por um número antes.

No exemplo, somando as duas equações: $3x+3y=21$, então $x+y=7$. Esse atalho já responde "quanto custa um pão mais um suco?" sem calcular cada preço.
`,
    },
    {
      titulo: "Quantas soluções existem?",
      corpo: t`
Cada equação $ax+by=c$ é uma **reta** no plano, e resolver o sistema é achar onde as retas se cruzam. Há três situações:

- **Possível e determinado (SPD):** as retas se cruzam em **um** ponto. Uma única solução.
- **Possível e indeterminado (SPI):** as retas são a mesma, e há **infinitas** soluções.
- **Impossível (SI):** as retas são paralelas e **nunca** se encontram. Nenhuma solução.

Num sistema 2×2, o **determinante** dos coeficientes decide: se for diferente de zero, é SPD. Se for zero, ou é SPI ou é SI, e você olha o termo independente para saber qual.
`,
      formula: t`D=a_1b_2-a_2b_1\qquad D\neq 0\Rightarrow\text{ solução única}`,
    },
    {
      titulo: "Matrizes: tabelas que fazem conta",
      corpo: t`
Uma **matriz** é uma tabela de números organizada em linhas e colunas. Uma matriz com $m$ linhas e $n$ colunas é do tipo $m\times n$.

Somar duas matrizes do mesmo tipo é somar posição por posição. Multiplicar por um número é multiplicar cada posição.

A **multiplicação de matrizes** é a mais cobrada. Cada posição do resultado é a soma dos produtos de uma **linha** da primeira por uma **coluna** da segunda. Só dá para multiplicar se o número de colunas da primeira for igual ao número de linhas da segunda.

Se a matriz das quantidades vendidas em cada dia multiplica a matriz dos preços, o resultado é o faturamento de cada dia.
`,
      formula: t`\begin{pmatrix}3&2\\1&4\end{pmatrix}\begin{pmatrix}20\\15\end{pmatrix}=\begin{pmatrix}3\cdot20+2\cdot15\\1\cdot20+4\cdot15\end{pmatrix}=\begin{pmatrix}90\\80\end{pmatrix}`,
    },
    {
      titulo: "Determinante 2×2",
      corpo: t`
Para uma matriz $2\times 2$, o determinante é o produto da diagonal principal menos o produto da diagonal secundária. Ele mostra se o sistema formado pelos coeficientes tem solução única (determinante diferente de zero).
`,
      formula: t`\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc`,
    },
  ],
  armadilhas: [
    t`**Resolver só uma equação.** A solução precisa satisfazer **todas** as equações do sistema.`,
    t`**Errar o sinal ao subtrair equações.** Subtrair uma equação inteira inverte o sinal de **todos** os termos dela, inclusive o termo independente.`,
    t`**Multiplicar matrizes posição por posição.** Não é assim. É linha por coluna, e a ordem importa: $AB$ costuma ser diferente de $BA$.`,
    t`**Responder x quando pediam outra coisa.** Se a pergunta é "$x+y$" ou "o preço de 3 sucos", termine a conta.`,
  ],
  viz: "sistemas",
  vizLegenda: "Cada equação é uma reta. Mexa nos coeficientes e veja o ponto de encontro se mover. Quando o determinante chega a zero, as retas ficam paralelas ou coincidem.",
  exercicios: [
    q("facil",
      t`Dois números somam 10 e a diferença entre eles é 2. Qual é o maior desses números?`,
      ["4", "5", "6", "7", "8"], 2,
      t`Sejam $x$ o maior e $y$ o menor: $x+y=10$ e $x-y=2$.

Somando as equações: $2x=12$, então $x=6$ (e $y=4$).`),
    q("medio",
      t`Na padaria, 2 pães e 1 suco custam R$ 9,00. Já 1 pão e 2 sucos custam R$ 12,00. Quanto custam, juntos, 1 pão e 1 suco?`,
      ["R$ 6,00", "R$ 7,00", "R$ 8,00", "R$ 9,00", "R$ 10,00"], 1,
      t`Somando as duas compras: 3 pães e 3 sucos custam $9+12=21$.

Dividindo por 3: 1 pão e 1 suco custam **R$ 7,00**.

Conferindo pelos preços individuais: pão R$ 2 e suco R$ 5, e de fato $2+5=7$.`),
    q("medio",
      t`Uma loja vendeu, na segunda, 3 camisetas e 2 bonés e, na terça, 1 camiseta e 4 bonés. A camiseta custa R$ 20 e o boné R$ 15. Quais foram os faturamentos de segunda e terça, nessa ordem?`,
      ["R$ 90 e R$ 80", "R$ 80 e R$ 90", "R$ 85 e R$ 95", "R$ 95 e R$ 85", "R$ 100 e R$ 100"], 0,
      t`É o produto linha por coluna:

Segunda: $3\cdot20+2\cdot15=60+30=90$.

Terça: $1\cdot20+4\cdot15=20+60=80$.

As alternativas "R$ 85 e R$ 95" e "R$ 95 e R$ 85" aparecem quando se troca o preço da camiseta pelo do boné.`),
    q("dificil",
      t`Considere o sistema $\begin{cases}2x+3y=6\\4x+6y=k\end{cases}$. Para qual valor de $k$ o sistema é possível e indeterminado?`,
      ["6", "10", "12", "18", "24"], 2,
      t`Os coeficientes da segunda equação são o dobro dos da primeira: $4=2\cdot2$ e $6=2\cdot3$. Para as retas coincidirem, o termo independente também precisa ser o dobro: $k=2\cdot6=12$.

Para qualquer outro $k$, as retas seriam paralelas e o sistema, impossível. Com $k=12$, as duas equações dizem a mesma coisa e há infinitas soluções.`),
    q("dificil",
      t`O sistema $\begin{cases}mx+2y=4\\3x+y=5\end{cases}$ tem solução única (é possível e determinado) quando:`,
      [t`$m=6$`, t`$m\neq 6$`, t`$m=3$`, t`$m\neq 3$`, t`$m>6$`], 1,
      t`O determinante dos coeficientes é $D=m\cdot1-2\cdot3=m-6$.

Solução única exige $D\neq0$, ou seja, $m\neq6$.

Com $m=6$, as retas teriam o mesmo coeficiente angular e deixariam de se cruzar em um ponto.`),
  ],
};
