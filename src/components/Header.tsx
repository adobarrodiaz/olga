import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Experiencia", href: "#experiencia" },
  { label: "Servicios", href: "#servicios" },
  { label: "Precios", href: "#tarifas" },
  { label: "Metodo", href: "#filosofia" },
  { label: "Resenas", href: "#resenas" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > lastY && y > 300);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "bg-background/85 backdrop-blur-xl border-b border-primary/20 shadow-[0_14px_42px_-28px_rgba(194,107,165,0.42)]" : ""}`}
      >
        <div className="container mx-auto flex items-center justify-between py-5 px-6">
          <a href="#" className="leading-none text-foreground">
            <span className="block text-[0.62rem] md:text-[0.68rem] tracking-[0.35em] uppercase text-primary font-body mb-1">
              Centro de estetica
            </span>
            <span className="font-heading text-2xl md:text-3xl font-medium tracking-[0.1em]">
              OLGA DIAZ
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.72rem] font-body tracking-[0.24em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="https://wa.me/34915265281"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex cta-shine px-6 py-2.5 border border-primary/60 text-[0.72rem] tracking-[0.24em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            WhatsApp cita
          </a>

          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-foreground"
            aria-label="Abrir menú"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-background transition-opacity duration-500 flex flex-col items-center justify-center gap-8 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-6 right-6 text-foreground"
          aria-label="Cerrar menú"
        >
          <X className="w-6 h-6" />
        </button>
        {navLinks.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setMobileOpen(false)}
            className="font-heading text-3xl font-light tracking-wider text-foreground hover:text-primary transition-colors duration-300"
            style={{ transitionDelay: mobileOpen ? `${i * 80}ms` : "0ms" }}
          >
            {l.label}
          </a>
        ))}
        <a
          href="https://wa.me/34915265281"
          target="_blank"
          rel="noreferrer"
          onClick={() => setMobileOpen(false)}
          className="mt-4 cta-shine px-8 py-3 border border-primary/50 text-sm tracking-widest uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          Reservar por WhatsApp
        </a>
      </div>
    </>
  );
}
