import service1 from "@/assets/service-1.jpg";
import service2 from "@/assets/service-2.jpg";
import service3 from "@/assets/service-3.jpg";
import service4 from "@/assets/service-4.jpg";

type PriceItem = {
  name: string;
  price: string;
};

type PriceGroup = {
  title: string;
  items: PriceItem[];
};

type PromoCard = {
  title: string;
  subtitle: string;
  image: string;
};

const promoCards: PromoCard[] = [
  {
    title: "Depilacion sin esperas",
    subtitle: "Servicio rapido",
    image: service1,
  },
  {
    title: "Mirada definida",
    subtitle: "Cejas y pestanas",
    image: service2,
  },
  {
    title: "Higiene facial",
    subtitle: "Piel mas luminosa",
    image: service3,
  },
  {
    title: "Atencion personalizada",
    subtitle: "Trato cercano",
    image: service4,
  },
];

const priceGroups: PriceGroup[] = [
  {
    title: "Depilacion",
    items: [
      { name: "Labio superior", price: "5EUR" },
      { name: "Cejas", price: "8EUR" },
      { name: "Axilas", price: "9EUR" },
      { name: "Medias piernas", price: "15EUR" },
      { name: "Piernas completas", price: "22EUR" },
      { name: "Ingles", price: "16EUR" },
    ],
  },
  {
    title: "Mirada",
    items: [
      { name: "Lifting de pestanas", price: "35EUR" },
      { name: "Tinte de pestanas", price: "10EUR" },
      { name: "Diseno de cejas", price: "12EUR" },
      { name: "Laminado de cejas", price: "Consultar" },
      { name: "Pack lifting + tinte", price: "Consultar" },
      { name: "Retoque mensual", price: "Consultar" },
    ],
  },
  {
    title: "Facial",
    items: [
      { name: "Limpieza facial basica", price: "30EUR" },
      { name: "Limpieza profunda", price: "35EUR" },
      { name: "Hidratacion express", price: "28EUR" },
      { name: "Tratamiento calmante", price: "Consultar" },
      { name: "Rutina recomendada en cabina", price: "Incluido" },
      { name: "Seguimiento personalizado", price: "Consultar" },
    ],
  },
  {
    title: "Bonos y packs",
    items: [
      { name: "Bono depilacion mensual", price: "Consultar" },
      { name: "Pack mirada completo", price: "Consultar" },
      { name: "Bono limpieza facial", price: "Consultar" },
      { name: "Pack evento", price: "Consultar" },
      { name: "Regala una sesion", price: "Disponible" },
      { name: "Presupuesto personalizado", price: "Sin compromiso" },
    ],
  },
];

export default function PricingSection() {
  return (
    <section id="tarifas" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="reveal text-sm tracking-[0.3em] uppercase text-primary mb-4">Lista de precios</p>
          <h2 className="reveal reveal-delay-1 font-heading text-3xl md:text-5xl font-medium">
            Opciones claras y <span className="italic text-gradient-gold">sin sorpresas</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-5 text-sm md:text-base text-muted-foreground font-light">
            C. de Jaime Vera, 9 · 915 26 52 81 · Cita previa recomendada
          </p>
        </div>

        <div className="stagger-children grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {promoCards.map((promo) => (
            <article key={promo.title} className="group relative overflow-hidden rounded-3xl border border-border bg-dark-surface/70">
              <img
                src={promo.image}
                alt={promo.title}
                className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                width={440}
                height={440}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-heading text-xl text-foreground leading-tight">{promo.title}</h3>
                <p className="text-xs tracking-widest uppercase text-primary mt-1">{promo.subtitle}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="stagger-children grid md:grid-cols-2 gap-6">
          {priceGroups.map((group) => (
            <article key={group.title} className="surface-glass rounded-3xl p-6 md:p-7">
              <h3 className="font-heading text-2xl font-medium mb-5 text-foreground">{group.title}</h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-start justify-between gap-4 text-sm border-b border-border/50 pb-3 last:border-b-0 last:pb-0">
                    <span className="text-muted-foreground font-light leading-relaxed">{item.name}</span>
                    <span className="text-foreground font-medium tracking-wide shrink-0">{item.price}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}