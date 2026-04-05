import { Sparkles, User, Leaf, Award } from "lucide-react";
import experienceBg from "@/assets/experience-bg.jpg";

const features = [
  { icon: Sparkles, title: "Depilacion eficaz", desc: "Tecnica precisa para reducir molestias y ganar tiempo" },
  { icon: User, title: "Trato muy cercano", desc: "Atencion directa por Olga en cada cita" },
  { icon: Leaf, title: "Cabina comoda", desc: "Ambiente tranquilo para sentirte segura" },
  { icon: Award, title: "Experiencia real", desc: "Anos de oficio y recomendaciones verificadas" },
];

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="reveal">
            <div className="surface-glass rounded-3xl p-4 md:p-5 relative overflow-hidden">
              <img
                src={experienceBg}
                alt="Experiencia de tratamiento facial"
                className="w-full aspect-[4/5] object-cover rounded-2xl"
                loading="lazy"
                width={1024}
                height={1024}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              <div className="absolute left-8 bottom-8 border border-primary/40 bg-background/60 backdrop-blur-sm px-4 py-2 rounded-full">
                <p className="text-xs tracking-[0.2em] uppercase text-primary">Atencion 1 a 1</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="surface-glass rounded-3xl p-8 md:p-10">
            <p className="reveal text-sm tracking-[0.3em] uppercase text-primary mb-4">La experiencia</p>
            <h2 className="reveal reveal-delay-1 font-heading text-3xl md:text-5xl font-medium leading-tight mb-6">
              Citas rapidas con
              <span className="italic text-gradient-gold"> resultado impecable</span>
            </h2>
            <p className="reveal reveal-delay-2 text-muted-foreground font-light leading-relaxed mb-10">
              Si buscas un centro de barrio con profesionalidad asegurada, aqui tienes una referencia.
              Depilacion, diseno de mirada y cuidado facial con enfoque practico y honesto.
            </p>

            <div className="stagger-children grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((f) => (
                <div key={f.title} className="group rounded-2xl border border-border bg-background/40 p-4 hover:border-primary/40 transition-colors duration-300">
                  <f.icon className="w-5 h-5 text-primary mb-3 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="font-heading text-lg mb-1 text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground font-light">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
