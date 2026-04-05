import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Rosa Rodriguez",
    text: "La depilacion fue rapida e indolora. Olga es maravillosa, con muchisima experiencia, y me hizo sentir muy comoda.",
    stars: 5,
  },
  {
    name: "Raquel Saez Sanchez-Gadeo",
    text: "Olga es una mujer estupenda, muy simpatica y me hizo la cera genial y super rapido.",
    stars: 5,
  },
  {
    name: "Gala Altamira",
    text: "Amable y profesional, excelente servicio. Muy recomendable. Ya tengo programada mi proxima cita.",
    stars: 5,
  },
  {
    name: "Resena verificada",
    text: "Los ojos me quedan increibles, me lo volvere a hacer.",
    stars: 5,
  },
  {
    name: "Clienta habitual",
    text: "Yo llevo varios anos yendo y no la cambiaria por nadie.",
    stars: 5,
  },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const go = (dir: 1 | -1) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => (c + dir + reviews.length) % reviews.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const timer = setInterval(() => go(1), 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section id="resenas" className="py-24 md:py-32 bg-dark-surface/70">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <p className="reveal text-sm tracking-[0.3em] uppercase text-primary mb-4">Resenas</p>
          <h2 className="reveal reveal-delay-1 font-heading text-3xl md:text-5xl font-medium">
            4,9 en Google con <span className="italic text-gradient-gold">113 opiniones</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-muted-foreground font-light">
            Profesionalidad asegurada, trato exquisito y recomendaciones reales de clientas.
          </p>
        </div>

        <div className="reveal relative surface-glass rounded-3xl p-7 md:p-10">
          <div className="text-center min-h-[200px] flex flex-col items-center justify-center">
            <div className="flex gap-1 mb-6">
              {[...Array(reviews[current].stars)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <blockquote
              className={`font-heading text-xl md:text-3xl font-medium italic leading-relaxed max-w-2xl transition-all duration-500 ${
                isAnimating ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
              }`}
            >
              "{reviews[current].text}"
            </blockquote>
            <p
              className={`mt-6 text-sm tracking-widest uppercase text-muted-foreground transition-all duration-500 delay-100 ${
                isAnimating ? "opacity-0" : "opacity-100"
              }`}
            >
              — {reviews[current].name}
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-300"
              aria-label="Anterior reseña"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIsAnimating(true); setCurrent(i); setTimeout(() => setIsAnimating(false), 500); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary w-6" : "bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Reseña ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-300"
              aria-label="Siguiente reseña"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
