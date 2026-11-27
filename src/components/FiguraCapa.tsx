/** Ilustração da capa: um pedaço de caderno com uma parábola e uma senoide. */
export function FiguraCapa() {
  const parabola: string[] = [];
  for (let x = 40; x <= 440; x += 8) {
    const v = 200 - ((x - 240) ** 2) / 200;
    parabola.push(`${x === 40 ? "M" : "L"}${x},${(300 - v).toFixed(1)}`);
  }
  const onda: string[] = [];
  for (let x = 40; x <= 440; x += 6) {
    const y = 205 - 48 * Math.sin((x - 40) / 38);
    onda.push(`${x === 40 ? "M" : "L"}${x},${y.toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label="Desenho de um gráfico com uma parábola, uma onda de seno e anotações à mão"
      className="w-full"
    >
      <rect x="6" y="6" width="468" height="348" fill="#fffdf7" stroke="#1c2230" strokeWidth="1.5" />
      {/* pauta */}
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1="6" x2="474" y1={44 + i * 28} y2={44 + i * 28} stroke="#234f94" strokeOpacity="0.12" />
      ))}
      <line x1="46" x2="46" y1="6" y2="354" stroke="#cf4128" strokeOpacity="0.45" />

      {/* eixos */}
      <g stroke="#1c2230" strokeWidth="1.6" strokeLinecap="round">
        <line x1="30" y1="300" x2="456" y2="300" />
        <line x1="240" y1="316" x2="240" y2="40" />
      </g>
      <path d="M456,300 l-8,-4 m8,4 l-8,4" stroke="#1c2230" strokeWidth="1.6" fill="none" />
      <path d="M240,40 l-4,8 m4,-8 l4,8" stroke="#1c2230" strokeWidth="1.6" fill="none" />

      <path d={onda.join(" ")} fill="none" stroke="#2b6a4d" strokeWidth="2.2" strokeLinecap="round" />
      <path d={parabola.join(" ")} fill="none" stroke="#cf4128" strokeWidth="2.6" strokeLinecap="round" />

      {/* vértice */}
      <line x1="240" y1="100" x2="240" y2="300" stroke="#cf4128" strokeDasharray="4 5" />
      <circle cx="240" cy="100" r="5" fill="#fffdf7" stroke="#1c2230" strokeWidth="2" />
      <text x="254" y="92" fontSize="13" fill="#1c2230">vértice</text>

      {/* raízes */}
      <circle cx="40" cy="300" r="5" fill="#1c2230" />
      <circle cx="440" cy="300" r="5" fill="#1c2230" />
      <text x="52" y="324" fontSize="13" fill="#1c2230">raiz</text>
      <text x="404" y="324" fontSize="13" fill="#1c2230">raiz</text>

      {/* anotação à mão */}
      <path d="M338,150 C 360,128 380,126 396,134" fill="none" stroke="#234f94" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M396,134 l-9,-1 m9,1 l-4,8" fill="none" stroke="#234f94" strokeWidth="1.6" strokeLinecap="round" />
      <text x="300" y="168" fontSize="12.5" fill="#234f94">e se eu mexer aqui?</text>

      <text x="62" y="62" fontSize="12.5" fill="#2b6a4d">seno: sobe, desce, repete</text>
    </svg>
  );
}
