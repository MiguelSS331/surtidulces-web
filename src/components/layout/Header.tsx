import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../../config/site.ts";
import { onAnchorClick } from "../../lib/anchor.ts";
import { BrandLockup } from "../ui/BrandLockup.tsx";
import styles from "./Header.module.css";

const shop = "https://www.mercadolibre.com.mx/pagina/sociedadconfitera1570?client=recoview-selleritems&category_id=MLM185698&item_id=MLM778689598&seller_id=268057679&recos_listing=true#origin=vpp";

export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [inHero, setInHero] = useState(true);
  const [wide, setWide] = useState(true);
  const menuId = useId();
  const compact = !inHero;

  useEffect(() => {
    const media = window.matchMedia("(min-width: 860px)");
    const onChange = () => {
      setWide(media.matches);
      if (media.matches) setOpen(false);
    };
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio > 0.78;
        setInHero(visible);
        if (visible) setOpen(false);
      },
      { threshold: [0, 0.78, 0.9] },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector(item.href))
      .filter((item): item is Element => item instanceof Element);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setCurrent(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -48% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const mobile = window.matchMedia("(max-width: 859px)").matches;
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = open && mobile ? "hidden" : "";
    document.querySelectorAll<HTMLElement>("[data-inert-when-menu]").forEach((node) => {
      node.inert = open && mobile;
    });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.querySelectorAll<HTMLElement>("[data-inert-when-menu]").forEach((node) => {
        node.inert = false;
      });
    };
  }, [open]);

  return (
    <header className={compact ? `${styles.header} ${styles.compact}` : styles.header}>
      <div className={styles.bar}>
        <div className={styles.brand}>
          <BrandLockup />
        </div>
        <nav
          id={menuId}
          className={open ? `${styles.nav} ${styles.navOpen}` : styles.nav}
          aria-label="Principal"
          aria-hidden={compact && !open ? true : undefined}
          inert={compact && !open ? true : undefined}
        >
          <ul className={styles.list}>
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  className={styles.link}
                  href={item.href}
                  aria-current={current === item.href ? "true" : undefined}
                  onClick={(event) => {
                    onAnchorClick(event);
                    setOpen(false);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className={styles.shop} href={shop} target="_blank" rel="noopener noreferrer"
                onClick={() => setOpen(false)} aria-label="Comprar en Mercado Libre (abre otra pestaña)">
                <span>Comprar en </span>Mercado Libre
                <img src="/mercado-libre@2x.png" alt="" width="30" height="22" />
              </a>
            </li>
          </ul>
        </nav>
        <button
          className={styles.burger}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          tabIndex={wide && !compact ? -1 : undefined}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        </button>
      </div>
    </header>
  );
}
