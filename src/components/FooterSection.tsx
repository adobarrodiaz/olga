export default function FooterSection() {
  const email = "citas@esteticaolgadiaz.com";

  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 surface-glass rounded-3xl p-7 md:p-10">
          <div>
            <h3 className="font-heading text-2xl font-medium mb-4 text-foreground">Estetica Olga Diaz</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Centro de estetica en Latina con depilacion, mirada y cuidado facial
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Contacto</h4>
            <div className="space-y-2 text-sm font-light">
              <p className="text-foreground">C. de Jaime Vera, 9, Madrid</p>
              <a href="tel:+34915265281" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                915 26 52 81
              </a>
              <a href="tel:+34915265281" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Cita previa por llamada
              </a>
              <a href={`mailto:${email}`} className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                {email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Horario</h4>
            <div className="space-y-2 text-sm font-light text-muted-foreground">
              <p>Lunes: apertura 9:30</p>
              <p>Martes a Sabado: consultar</p>
              <p>Domingo: cerrado</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Legal</h4>
            <div className="space-y-2 text-sm font-light">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Política de privacidad
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Aviso legal
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-xs text-muted-foreground font-light">
            © {new Date().getFullYear()} Estetica Olga Diaz. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
