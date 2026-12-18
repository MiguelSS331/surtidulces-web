import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { brands } from "../../config/brands.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import styles from "./BrandCarousel.module.css";

const AUTOPLAY_MS = 4800;

type Pose = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  z: number;
};

function offsetOf(index: number, active: number, count: number) {
  let delta = index - active;
  const half = count / 2;
  if (delta > half) delta -= count;
  if (delta < -half) delta += count;
  return delta;
}

function place(slot: number, wide: boolean, height: number, width: number): Pose {
  const ratio = wide ? 0.74 : 0.76;
  const edgeSlot = wide ? 2 : 1;
  const stage = Math.max(width, 320);
  const edgeAt = stage / 2;
  const factor = Array.from({ length: edgeSlot }, (_, index) => {
    const step = index + 1;
    return 0.5 * Math.pow(ratio, step - 1) + 0.5 * Math.pow(ratio, step);
  }).reduce((sum, part) => sum + part, 0);
  const minGap = wide ? 36 : 14;
  const maxCenter = Math.min(height * (wide ? 0.4 : 0.32), wide ? 280 : 168);
  let center = Math.min(maxCenter, (edgeAt - edgeSlot * minGap) / factor);
  center = Math.max(wide ? 200 : 120, center);
  const sizeAt = (step: number) => center * Math.pow(ratio, Math.abs(step));
  let chain = 0;
  for (let step = 1; step <= edgeSlot; step += 1) {
    chain += sizeAt(step - 1) / 2 + sizeAt(step) / 2;
  }
  const gap = Math.max(minGap, (edgeAt - chain) / edgeSlot);
  let reach = 0;
  const steps = Math.max(0, Math.round(Math.abs(slot)));
  for (let step = 1; step <= steps; step += 1) {
    reach += sizeAt(step - 1) / 2 + gap + sizeAt(step) / 2;
  }
  const arch = Math.max(0, 1 - (slot / (edgeSlot + 0.2)) ** 2);
  return {
    x: 50 + (Math.sign(slot) * reach / stage) * 100,
    y: (wide ? 92 : 90) - arch * (wide ? 16 : 10),
    size: sizeAt(slot),
    opacity: Math.abs(slot) > edgeSlot + 0.35 ? 0 : 1,
    z: 30 - Math.round(Math.abs(slot) * 6),
  };
}

function pastel(hex: string) {
  const raw = hex.replace("#", "");
  const channels = [0, 2, 4].map((start) => parseInt(raw.slice(start, start + 2), 16));
  const mixed = channels.map((value) => Math.round(value + (255 - value) * 0.74));
  return `rgb(${mixed.join(" ")})`;
}

export function BrandCarousel() {
  const reduced = usePrefersReducedMotion();
  const paused = useRef(false);
  const [active, setActive] = useState(0);
  const [frame, setFrame] = useState({ wide: true, height: 760, width: 1280 });
  const count = brands.length;
  const current = brands[active] ?? brands[0];
  const photo = current.backdropSrc ?? "";
  const shown = useRef(photo);
  const [crossfade, setCrossfade] = useState({ back: photo, front: photo, on: true });

  useEffect(() => {
    if (!photo || photo === shown.current) return;
    const previous = shown.current;
    shown.current = photo;
    setCrossfade({ back: previous, front: photo, on: false });
    if (reduced) {
      setCrossfade({ back: photo, front: photo, on: true });
      return;
    }
    const frameId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setCrossfade((value) => (value.front === photo ? { ...value, on: true } : value));
      });
    });
    return () => cancelAnimationFrame(frameId);
  }, [photo, reduced]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 860px)");
    const measure = () => {
      const top = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top-offset")) || 112;
      setFrame({
        wide: media.matches,
        height: Math.max(560, window.innerHeight - top),
        width: window.innerWidth,
      });
    };
    measure();
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (paused.current) return;
      setActive((currentIndex) => (currentIndex + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduced, count]);

  const turn = (direction: -1 | 1) => {
    setActive((currentIndex) => (currentIndex + direction + count) % count);
  };

  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      turn(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      turn(-1);
    }
  };

  return (
    <section
      id="marcas"
      className={styles.section}
      style={{ backgroundColor: pastel(current.surface) }}
      aria-roledescription="carrusel"
      aria-label="Nuestras marcas"
      tabIndex={0}
      onKeyDown={onKey}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onFocus={() => {
        paused.current = true;
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) paused.current = false;
      }}
    >
      <div className={styles.photos} aria-hidden="true">
        <div className={styles.photo} style={{ backgroundImage: crossfade.back ? `url(${crossfade.back})` : undefined }} />
        <div
          className={crossfade.on ? `${styles.photo} ${styles.photoOn}` : `${styles.photo} ${styles.photoIn}`}
          style={{ backgroundImage: crossfade.front ? `url(${crossfade.front})` : undefined }}
        />
      </div>
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.shade} aria-hidden="true" />
      <h2 className={styles.title}>Nuestras marcas</h2>
      <p className="sr-only" aria-live="polite">
        {current.name}
      </p>
      <div className={styles.stage}>
        <ul className={styles.orbit}>
          {brands.map((brand, index) => {
            const slot = offsetOf(index, active, count);
            if (Math.abs(slot) > 3.2) return null;
            const pose = place(slot, frame.wide, frame.height, frame.width);
            const centered = Math.abs(slot) < 0.5;
            return (
              <li
                key={brand.id}
                className={reduced ? `${styles.disc} ${styles.still}` : styles.disc}
                style={{
                  left: `${pose.x}%`,
                  top: `${pose.y}%`,
                  width: pose.size,
                  height: pose.size,
                  opacity: pose.opacity,
                  zIndex: pose.z,
                  borderWidth: Math.max(4, pose.size * 0.026),
                  backgroundColor: "#ffffff",
                }}
                aria-hidden={centered ? undefined : true}
              >
                <img src={brand.logoSrc} alt="" />
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => turn(-1)} aria-label="Marca anterior">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={() => turn(1)} aria-label="Marca siguiente">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
