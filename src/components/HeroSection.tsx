import { Star, Sparkles, MapPin, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function HeroSection() {
  return (
    <section className="ambient-grid relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Experiencia de belleza premium"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/45 to-primary/25" />
        <div className="absolute -top-20 -left-14 w-72 h-72 rounded-full bg-primary/25 blur-3xl animate-float-slow" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-accent/40 blur-3xl animate-float-slow [animation-delay:1.2s]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <div className="surface-glass rounded-3xl px-6 py-10 md:px-12 md:py-14">
          <div className="inline-flex items-center gap-2 border border-primary/40 rounded-full px-4 py-2 mb-7 bg-background/35 animate-fade-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <p className="text-[0.65rem] md:text-xs tracking-[0.24em] uppercase text-primary font-body">
              Estetica Olga Diaz · Latina Madrid
            </p>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-medium leading-[1.05] mb-6 animate-fade-up [animation-delay:200ms]">
            Belleza cotidiana
            <br />
            <span className="italic text-gradient-gold">con acabado impecable</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground font-light max-w-3xl mb-10 animate-fade-up [animation-delay:400ms]">
            Depilacion, cejas, pestanas y facial en un espacio cercano donde cada cita se hace con criterio, higiene y experiencia real.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-up [animation-delay:600ms]">
            <a
              href="https://wa.me/34915265281"
              target="_blank"
              rel="noreferrer"
              className="cta-shine px-10 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase font-semibold hover:bg-primary/85 transition-colors duration-300"
            >
              Reservar por WhatsApp
            </a>
            <a
              href="tel:+34915265281"
              className="px-10 py-4 border border-primary/40 text-sm tracking-[0.2em] uppercase text-foreground hover:border-primary hover:text-primary transition-all duration-300"
            >
              Llamar ahora
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-10 animate-fade-up [animation-delay:800ms]">
            <div className="rounded-2xl border border-border bg-background/35 p-4">
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">4,9 en Google · 113 resenas</p>
            </div>

            <div className="rounded-2xl border border-border bg-background/35 p-4">
              <p className="text-xs tracking-[0.22em] uppercase text-primary mb-2">Ubicacion</p>
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                C. de Jaime Vera, 9, Latina
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/35 p-4">
              <p className="text-xs tracking-[0.22em] uppercase text-primary mb-2">Cita previa</p>
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                915 26 52 81
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in [animation-delay:1.2s]">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
      </div>
    </section>
  );
}
