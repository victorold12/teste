import Image from "next/image";
import type { ShowcaseItem } from "@/config/showcases";
import { cx } from "@/lib/utils";
import { VideoFrame } from "./VideoFrame";

const RATIO: Record<NonNullable<ShowcaseItem["ratio"]>, string> = {
  "21/9": "aspect-[16/9] sm:aspect-[21/9]",
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "9/16": "aspect-[9/16]",
  "3/2": "aspect-[3/2]",
};

type Props = {
  item?: ShowcaseItem;
  /** Aparece no placeholder. Ex.: "Demonstração do Flow". */
  label: string;
  /** Pasta onde os arquivos devem ser colocados. Ex.: "/showcase/flow". */
  dropPath: string;
  ratio?: NonNullable<ShowcaseItem["ratio"]>;
  className?: string;
  /** Prioriza o carregamento (use apenas acima da dobra). */
  priority?: boolean;
  sizes?: string;
};

/**
 * Ponto único onde a mídia entra na página.
 * Sem arquivo, renderiza um quadro que faz parte da direção de arte.
 * Com arquivo, o mesmo quadro passa a exibir a mídia — o layout não muda.
 */
export function MediaSlot({
  item,
  label,
  dropPath,
  ratio = "16/9",
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 60vw",
}: Props) {
  const frame = cx("relative overflow-hidden", RATIO[item?.ratio ?? ratio], className);

  if (item?.type === "video") {
    return <VideoFrame item={item} className={frame} />;
  }

  if (item?.type === "image") {
    return (
      <figure className={cx(frame, "bg-ink-2")}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover"
        />
        {item.caption ? (
          <figcaption className="t-label absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-bone-text">
            {item.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return <Placeholder label={label} dropPath={dropPath} className={frame} />;
}

/* ── Placeholder ──────────────────────────────────────────────────────────
   Quadro de enquadramento com marcas de câmera e uma linha de varredura.
   Legível nos dois fundos porque só usa `currentColor`.
   ─────────────────────────────────────────────────────────────────────── */
function Placeholder({
  label,
  dropPath,
  className,
}: {
  label: string;
  dropPath: string;
  className?: string;
}) {
  return (
    <div className={cx("slot", className)} role="img" aria-label={`${label} — em breve`}>
      <span className="slot-corner left-2.5 top-2.5 border-b-0 border-r-0" aria-hidden />
      <span className="slot-corner right-2.5 top-2.5 border-b-0 border-l-0" aria-hidden />
      <span className="slot-corner bottom-2.5 left-2.5 border-r-0 border-t-0" aria-hidden />
      <span className="slot-corner bottom-2.5 right-2.5 border-l-0 border-t-0" aria-hidden />

      <span
        aria-hidden
        className="scan absolute inset-x-0 top-1/2 h-px bg-current opacity-25"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          className="opacity-65"
        >
          <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" stroke="currentColor" />
          <circle cx="12" cy="12" r="3.25" stroke="currentColor" />
          <path d="M12 8.75V6M12 18v-2.75M15.25 12H18M6 12h2.75" stroke="currentColor" />
        </svg>
        <p className="t-label opacity-70">{label}</p>
        {/* Referência para quem edita o projeto — some quando a mídia entra. */}
        <p className="font-mono text-[10px] tracking-tight opacity-65">{dropPath}</p>
      </div>
    </div>
  );
}
