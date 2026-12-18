import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "./Header.tsx";
import { PromoBand } from "./PromoBand.tsx";
import styles from "./SiteTop.module.css";

export function SiteTop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const apply = () => {
      document.documentElement.style.setProperty("--top-offset", `${element.offsetHeight}px`);
      ScrollTrigger.refresh();
    };
    apply();
    const observer = new ResizeObserver(() => apply());
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.stack} ref={ref}>
      <PromoBand />
      <Header />
    </div>
  );
}
