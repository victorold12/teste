import { cx } from "@/lib/utils";

type Node = { label: string; accent: string; ring: 0 | 1 };

/** Os produtos que orbitam o plano. Nomes curtos: o painel é uma leitura rápida. */
const NODES: Node[] = [
  { label: "Gemini", accent: "var(--color-mark-blue)", ring: 0 },
  { label: "Flow", accent: "var(--color-mark-red)", ring: 1 },
  { label: "Deep Research", accent: "var(--color-mark-green)", ring: 0 },
  { label: "Notebook", accent: "var(--color-mark-yellow)", ring: 1 },
  { label: "Imagem 4K", accent: "var(--color-mark-yellow)", ring: 0 },
  { label: "Antigravity", accent: "var(--color-mark-blue)", ring: 1 },
  { label: "Workspace", accent: "var(--color-mark-green)", ring: 0 },
  { label: "5 TB", accent: "var(--color-mark-red)", ring: 1 },
];

const RADIUS = [33, 20];
const START = -90;
const STEP = 360 / NODES.length;

/**
 * Painel orbital do hero. Só geometria: SVG para as réguas e HTML para os
 * rótulos, para que o texto continue nítido, selecionável e legível por leitor
 * de tela. A varredura é decorativa e para em prefers-reduced-motion.
 */
export function OrbitPanel({ className }: { className?: string }) {
  const placed = NODES.map((node, i) => {
    const angle = ((START + i * STEP) * Math.PI) / 180;
    const r = RADIUS[node.ring];
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    const side = Math.cos(angle) > 0.25 ? "right" : Math.cos(angle) < -0.25 ? "left" : "center";
    return { ...node, x, y, side };
  });

  return (
    <div className={cx("relative aspect-square w-full", className)} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <radialGradient id="orb-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.11" />
            <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orb-sweep" x1="50%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--color-signal-soft)" stopOpacity="0.13" />
            <stop offset="100%" stopColor="var(--color-signal-soft)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx="50" cy="50" r="40" fill="url(#orb-core)" />

        {/* Réguas concêntricas */}
        {[33, 20, 9.5].map((r) => (
          <circle
            key={r}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeOpacity={r === 9.5 ? 0.28 : 0.16}
            strokeWidth="0.22"
          />
        ))}

        {/* Marcações do anel externo, a cada 7,5° */}
        {Array.from({ length: 48 }, (_, i) => {
          const a = (i * 7.5 * Math.PI) / 180;
          const long = i % 4 === 0;
          const r1 = long ? 37.6 : 38.4;
          return (
            <line
              key={i}
              x1={50 + r1 * Math.cos(a)}
              y1={50 + r1 * Math.sin(a)}
              x2={50 + 39.6 * Math.cos(a)}
              y2={50 + 39.6 * Math.sin(a)}
              stroke="currentColor"
              strokeOpacity={long ? 0.36 : 0.16}
              strokeWidth="0.22"
            />
          );
        })}

        {/* Varredura */}
        <g className="orbit-sweep">
          <path d="M50 50 L90 50 A40 40 0 0 0 78 24 Z" fill="url(#orb-sweep)" />
          <line x1="50" y1="50" x2="90" y2="50" stroke="var(--color-signal-soft)" strokeOpacity="0.28" strokeWidth="0.18" />
        </g>

        {/* Ligações do centro até cada produto */}
        {placed.map((n) => (
          <line
            key={`l-${n.label}`}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke="currentColor"
            strokeOpacity="0.13"
            strokeWidth="0.22"
          />
        ))}

        {placed.map((n, i) => (
          <circle
            key={`d-${n.label}`}
            cx={n.x}
            cy={n.y}
            r="1.05"
            fill={n.accent}
            className="pulse-dot"
            style={{ animationDelay: `${i * 320}ms` }}
          />
        ))}
      </svg>

      {/* Núcleo */}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <div className="grid grid-cols-2 gap-[3px]">
          {["var(--color-mark-blue)", "var(--color-mark-red)", "var(--color-mark-yellow)", "var(--color-mark-green)"].map(
            (c) => (
              <span key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
            ),
          )}
        </div>
        <p className="t-label whitespace-nowrap text-[9px] opacity-70 sm:text-[10px]">
          Google AI Pro
        </p>
      </div>

      {/* Rótulos */}
      {placed.map((n) => (
        <span
          key={n.label}
          className={cx(
            "t-label absolute whitespace-nowrap text-[9px] opacity-75 sm:text-[10px]",
            n.side === "right" && "translate-x-3 -translate-y-1/2",
            n.side === "left" && "-translate-x-[calc(100%+0.75rem)] -translate-y-1/2",
            n.side === "center" && "-translate-x-1/2 -translate-y-[calc(50%+1.1rem)]",
          )}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          {n.label}
        </span>
      ))}
    </div>
  );
}
