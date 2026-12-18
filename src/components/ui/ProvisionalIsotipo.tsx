import { brandAssets } from "../../config/site.ts";

type ProvisionalIsotipoProps = {
  className?: string;
};

/**
 * El isotipo oficial no está en este entorno.
 * Esta marca geométrica solo ocupa el lugar hasta sustituirla por el SVG original
 * (círculo rojo, S blanca). No es el logotipo de Surtidulces.
 */
export function ProvisionalIsotipo({ className }: ProvisionalIsotipoProps) {
  if (brandAssets.isotipoSrc) {
    return (
      <img
        className={className}
        src={brandAssets.isotipoSrc}
        alt=""
        width={64}
        height={64}
      />
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      data-provisional="isotipo"
    >
      <circle cx="32" cy="32" r="32" fill="#eb5048" />
      <path
        d="M43.2 23.8c-1.5-5.2-7.2-8.2-12.6-7.1-6.6 1.3-10 6.6-8.1 11.1 1.5 3.6 5.2 5.1 9.8 6.4 5.6 1.6 8.8 3.5 8.1 7.5-.8 4.8-6.2 6.9-11.8 6-4.8-.8-8.5-3.6-9.6-7.2"
        fill="none"
        stroke="#fff"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
