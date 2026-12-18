import type { CSSProperties } from "react";
import { pinataModel, pointsAttr } from "./pinataGeometry.ts";
import styles from "./motion.module.css";

const SWEET_COLORS = ["#f5c84b", "#fafaf7", "#3f89c8", "#eb5048"];

export function Pinata() {
  const model = pinataModel;

  return (
    <svg
      className={styles.svg}
      data-pinata
      viewBox={`0 0 ${model.width} ${model.height}`}
      role="img"
      aria-label="Piñata de estrella de siete picos con el isotipo de Surtidulces"
    >
      <path
        d={`M${model.cx} 6 C${model.cx + 8} 52 ${model.cx - 10} 104 ${model.cx} 150`}
        fill="none"
        stroke="#f5c84b"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d={`M${model.cx - 7} 6 C${model.cx - 16} 60 ${model.cx + 10} 112 ${model.cx - 5} 148`}
        fill="none"
        stroke="#fafaf7"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {model.uppers.map((cone) => (
        <g key={cone.id}>
          <polygon points={pointsAttr(cone.body)} fill="#eb5048" />
          {cone.facet ? <polygon points={pointsAttr(cone.facet)} fill={cone.facetColor} /> : null}
          <polyline
            points={pointsAttr(cone.outline)}
            fill="none"
            stroke="#0d174f"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      ))}

      {model.flaps.map((flap) => (
        <g key={`${flap.id}-lip`}>
          <polygon points={pointsAttr(flap.lip)} fill="#eb5048" />
          {flap.lipOutline.map((line, lineIndex) => (
            <polyline
              key={`${flap.id}-lip-line-${lineIndex}`}
              points={pointsAttr(line)}
              fill="none"
              stroke="#0d174f"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}

      <circle cx={model.cx} cy={model.cy} r={model.bodyRadius} fill="#eb5048" />
      {model.flaps.map((flap) => (
        <polygon key={`${flap.id}-mouth`} points={pointsAttr(flap.mouth)} fill="#160f28" />
      ))}
      {model.flaps.map((flap, index) => (
        <circle
          key={`${flap.id}-sweet`}
          data-sweet
          cx={flap.sweet.x}
          cy={flap.sweet.y}
          r={index > 1 ? 6 : 5}
          fill={SWEET_COLORS[index % SWEET_COLORS.length]}
        />
      ))}
      <circle
        cx={model.cx}
        cy={model.cy}
        r="50"
        fill="none"
        stroke="#0d174f"
        strokeWidth="5"
      />
      <circle cx={model.cx} cy={model.cy} r="46" fill="none" stroke="#fafaf7" strokeWidth="2" />

      {model.flaps.map((flap) => (
        <g
          key={flap.id}
          className={styles.flap}
          data-flap
          data-spin={flap.spin}
          data-hx={flap.hinge.x.toFixed(1)}
          data-hy={flap.hinge.y.toFixed(1)}
          style={
            {
              "--hx": `${flap.hinge.x.toFixed(1)}px`,
              "--hy": `${flap.hinge.y.toFixed(1)}px`,
              "--spin": `${flap.spin}deg`,
            } as CSSProperties
          }
        >
          <polygon points={pointsAttr(flap.body)} fill="#eb5048" />
          {flap.facet ? <polygon points={pointsAttr(flap.facet)} fill={flap.facetColor} /> : null}
          <polyline
            points={pointsAttr(flap.outline)}
            fill="none"
            stroke="#0d174f"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {flap.strips.map((strip, stripIndex) => (
            <polygon
              key={`${flap.id}-strip-${stripIndex}`}
              className={styles.strip}
              points={pointsAttr(strip.points)}
              fill={strip.color}
              style={{ animationDelay: `${strip.delay * -0.18}s` }}
            />
          ))}
        </g>
      ))}

      {model.uppers.map((cone) =>
        cone.strips.map((strip, stripIndex) => (
          <polygon
            key={`${cone.id}-strip-${stripIndex}`}
            className={styles.strip}
            points={pointsAttr(strip.points)}
            fill={strip.color}
            style={{ animationDelay: `${strip.delay * -0.18}s` }}
          />
        )),
      )}
    </svg>
  );
}
