import ctaBg from "@/assets/cta-bg.jpg";

export default function CtaSection() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={ctaBg}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 bg-background/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-accent/45" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <div className="surface-glass rounded-3xl p-8 md:p-12">
          <h2 className="reveal font-heading text-3xl md:text-6xl font-medium leading-tight mb-6">
          Reserva tu cita en
          <span className="italic text-gradient-gold"> Estetica Olga Diaz</span>
          </h2>
          <p className="reveal reveal-delay-1 text-muted-foreground font-light mb-10 max-w-2xl mx-auto">
            Te atendemos con cita previa para darte tiempo real en cabina y resultados cuidados desde la primera visita.
          </p>
          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+34915265281"
              className="inline-flex justify-center px-10 py-4 border border-primary/50 text-primary text-sm tracking-[0.2em] uppercase font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              Llamar al centro
            </a>
            <a
              href="https://wa.me/34915265281"
              target="_blank"
              rel="noreferrer"
              className="cta-shine inline-flex justify-center px-10 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase font-semibold hover:bg-primary/85 transition-colors duration-300"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
