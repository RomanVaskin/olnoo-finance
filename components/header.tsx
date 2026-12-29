"use client";

import { useEffect, useRef, useState } from "react";
import { Brand } from "./brand";
import { navigation } from "./navigation";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header" id="top">
      <div className="header-inner container-width">
        <Brand />
        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.name}</a>)}
        </nav>
        <a href="#contact" className="button header-cta">Оставить заявку</a>
        <button ref={menuButton} className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen(!open)}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square">
            {open ? <path d="M5 5l18 18M23 5L5 23" /> : <path d="M3 6h22M3 14h22M3 22h22" />}
          </svg>
        </button>
      </div>
      <nav id="mobile-menu" className="mobile-nav container-width" aria-label="Мобильная навигация" hidden={!open}>
        {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => {setOpen(false); menuButton.current?.focus({preventScroll: true});}}>{item.name}</a>)}
        <a className="button" href="#contact" onClick={() => {setOpen(false); menuButton.current?.focus({preventScroll: true});}}>Оставить заявку</a>
      </nav>
    </header>
  );
}
