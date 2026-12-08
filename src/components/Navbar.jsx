import { useState, useRef } from "react";
import Icon from "./Icon";
const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      className="site-header sticky top-0 z-20 border-b border-line bg-canvas/95"
    >
      <div className="shell flex h-[var(--header-height)] items-center justify-between">
        <a
          className="brand"
          href="#home"
          aria-label="Railee home"
          onClick={() => setOpen(false)}
        >
          railee<span>.</span>
        </a>
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Main navigation"
        >
          {links.map(({ id, label }) => (
            <a key={id} href={"#" + id} className="nav-link">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="theme-button"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={toggleTheme}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
            <span className="hidden sm:inline">
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </button>
          <button
            type="button"
            ref={menuButton}
            className="theme-button mobile-menu-toggle md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        hidden={!open}
        className="shell mobile-nav pb-4 md:hidden"
        aria-label="Mobile navigation"
      >
        {links.map(({ id, label }) => (
          <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
            {label}
            <Icon name="arrow" />
          </a>
        ))}
      </nav>
    </header>
  );
}
