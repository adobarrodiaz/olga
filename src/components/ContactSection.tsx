import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Mail,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_NUMBER = "34915265281";
const CONTACT_EMAIL = "citas@esteticaolgadiaz.com";

type ContactForm = {
  nombre: string;
  telefono: string;
  mensaje: string;
};

type ContactPayload = {
  whatsappUrl: string;
  mailtoUrl: string;
};

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>({
    nombre: "",
    telefono: "",
    mensaje: "",
  });
  const [feedback, setFeedback] = useState("");

  const buildPayload = (): ContactPayload | null => {
    const nombre = form.nombre.trim();
    const telefono = form.telefono.trim();
    const mensaje = form.mensaje.trim();

    if (!nombre || !telefono) {
      setFeedback("Completa nombre y telefono para enviar la solicitud.");
      return null;
    }

    const whatsappText = [
      "Hola Estetica Olga Diaz, quiero reservar una cita.",
      `Nombre: ${nombre}`,
      `Telefono: ${telefono}`,
      `Mensaje: ${mensaje || "Sin mensaje adicional"}`,
    ].join("\n");

    const mailBody = [
      "Hola, quiero reservar una cita.",
      "",
      `Nombre: ${nombre}`,
      `Telefono: ${telefono}`,
      `Mensaje: ${mensaje || "Sin mensaje adicional"}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Solicitud de cita - ${nombre}`)}&body=${encodeURIComponent(mailBody)}`;

    return { whatsappUrl, mailtoUrl };
  };

  const handleWhatsApp = () => {
    const payload = buildPayload();
    if (!payload) return;

    window.open(payload.whatsappUrl, "_blank", "noopener,noreferrer");
    setFeedback("Abriendo WhatsApp con tu solicitud lista para enviar.");
  };

  const handleEmail = () => {
    const payload = buildPayload();
    if (!payload) return;

    window.location.href = payload.mailtoUrl;
    setFeedback("Abriendo tu email con asunto y mensaje completados.");
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-dark-surface/70">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="reveal text-sm tracking-[0.3em] uppercase text-primary mb-4">Contacto</p>
          <h2 className="reveal reveal-delay-1 font-heading text-3xl md:text-5xl font-medium">
            Pide tu cita y <span className="italic text-gradient-gold">te respondemos rapido</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-muted-foreground font-light max-w-2xl mx-auto">
            Rellena tus datos una sola vez y elige como prefieres enviar: WhatsApp o correo.
          </p>
        </div>

        <div className="reveal grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <div className="surface-glass rounded-3xl p-7 md:p-9 space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-heading text-lg mb-1">Ubicacion</h3>
                <p className="text-sm text-muted-foreground font-light">
                  C. de Jaime Vera, 9, Latina, 28011 Madrid
                  <br />
                  Codigo Maps: C76C+VG Madrid
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-heading text-lg mb-1">Telefono</h3>
                <a
                  href="tel:+34915265281"
                  className="text-sm text-muted-foreground font-light hover:text-primary transition-colors duration-300"
                >
                  915 26 52 81
                </a>
                <a
                  href="https://wa.me/34915265281"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-xs tracking-widest uppercase text-primary mt-2 hover:text-primary/75 transition-colors duration-300"
                >
                  Abrir WhatsApp directo
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-heading text-lg mb-1">Correo</h3>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-muted-foreground font-light hover:text-primary transition-colors duration-300"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-heading text-lg mb-1">Horario</h3>
                <p className="text-sm text-muted-foreground font-light">
                  Apertura: 9:30 (lunes)
                  <br />
                  Resto de horarios: consultar por telefono
                </p>
              </div>
            </div>

            <div className="w-full aspect-video bg-secondary rounded-2xl overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps?q=Calle+de+Jaime+Vera+9+Latina+Madrid&output=embed"
                className="w-full h-full grayscale opacity-85"
                loading="lazy"
                title="Ubicacion"
                allowFullScreen
              />
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleWhatsApp();
            }}
            className="surface-glass rounded-3xl p-7 md:p-9 space-y-6"
          >
            <div>
              <label htmlFor="nombre" className="block text-sm tracking-widest uppercase text-muted-foreground mb-2">
                Nombre
              </label>
              <input
                type="text"
                id="nombre"
                required
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full bg-background/35 border border-border rounded-xl px-4 py-3 text-foreground font-light focus:border-primary focus:outline-none transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="telefono" className="block text-sm tracking-widest uppercase text-muted-foreground mb-2">
                Telefono
              </label>
              <input
                type="tel"
                id="telefono"
                required
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                className="w-full bg-background/35 border border-border rounded-xl px-4 py-3 text-foreground font-light focus:border-primary focus:outline-none transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-sm tracking-widest uppercase text-muted-foreground mb-2">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                rows={4}
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                className="w-full bg-background/35 border border-border rounded-xl px-4 py-3 text-foreground font-light focus:border-primary focus:outline-none transition-colors duration-300 resize-none"
                placeholder="Ejemplo: prefiero cita por la manana"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="cta-shine inline-flex items-center justify-center gap-2 py-3 px-4 bg-primary text-primary-foreground text-xs tracking-[0.18em] uppercase font-semibold hover:bg-primary/85 transition-colors duration-300 rounded-xl"
              >
                <MessageCircle className="w-4 h-4" />
                Enviar por WhatsApp
              </button>

              <button
                type="button"
                onClick={handleEmail}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 border border-primary/50 text-primary text-xs tracking-[0.18em] uppercase font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-300 rounded-xl"
              >
                <Mail className="w-4 h-4" />
                Enviar por Email
              </button>
            </div>

            {feedback && (
              <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                {feedback}
              </p>
            )}

            <p className="text-xs text-muted-foreground/90 leading-relaxed">
              Nota: el boton de WhatsApp abre un mensaje precompletado y el boton de email abre tu cliente de correo con los datos rellenados.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}