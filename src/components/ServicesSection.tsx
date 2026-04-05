import service1 from "@/assets/service-1.jpg";
import service2 from "@/assets/service-2.jpg";
import service3 from "@/assets/service-3.jpg";
import service4 from "@/assets/service-4.jpg";
import service5 from "@/assets/service-5.jpg";

const services = [
  {
    img: service1,
    title: "Depilacion con cera",
    desc: "Rapida, precisa y pensada para piel sensible",
    price: "Desde 8EUR",
  },
  {
    img: service2,
    title: "Diseno de cejas",
    desc: "Perfilado personalizado para armonizar tu expresion",
    price: "Desde 12EUR",
  },
  {
    img: service3,
    title: "Lifting de pestanas",
    desc: "Curvatura natural para una mirada mas abierta sin mascara",
    price: "Desde 35EUR",
  },
  {
    img: service4,
    title: "Tinte de cejas y pestanas",
    desc: "Color uniforme y natural para realzar facciones",
    price: "Desde 10EUR",
  },
  {
    img: service5,
    title: "Limpieza facial",
    desc: "Higiene profunda para mejorar textura y luminosidad",
    price: "Desde 30EUR",
  },
  {
    img: service1,
    title: "Mantenimiento corporal",
    desc: "Sesiones adaptadas segun necesidad y disponibilidad",
    price: "Consultar",
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="relative py-24 md:py-32 bg-dark-surface/70 overflow-hidden">
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[780px] rounded-full bg-primary/10 blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="reveal text-sm tracking-[0.3em] uppercase text-primary mb-4">Nuestros servicios</p>
          <h2 className="reveal reveal-delay-1 font-heading text-3xl md:text-5xl font-medium">
            Lo mas pedido en <span className="italic text-gradient-gold">cabina</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-muted-foreground font-light max-w-2xl mx-auto">
            Protocolos pensados para que salgas mejor que entras: precisa, comoda y lista para seguir tu dia.
          </p>
        </div>

        <div className="stagger-children grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.title} className="group surface-glass rounded-3xl p-3 md:p-4 overflow-hidden cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={1024}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <span className="absolute top-4 left-4 px-3 py-1 text-xs tracking-widest uppercase bg-background/85 border border-primary/35 text-primary rounded-full">
                  {s.price}
                </span>
              </div>

              <div className="px-3 pt-5 pb-3">
                <h3 className="font-heading text-2xl md:text-3xl font-medium mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground font-light transition-all duration-500">
                  {s.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
