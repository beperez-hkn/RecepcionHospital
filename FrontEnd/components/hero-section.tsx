import { Heart, Shield, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Bienvenido a Hospital Central
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Tu salud es nuestra prioridad. Contamos con los mejores especialistas y tecnología de vanguardia para brindarte la mejor atención médica.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card/50 backdrop-blur border border-border/50">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Heart className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Atención Integral</h3>
            <p className="text-muted-foreground text-sm">
              Cuidamos de tu salud con un enfoque completo y personalizado.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card/50 backdrop-blur border border-border/50">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Shield className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Profesionales Certificados</h3>
            <p className="text-muted-foreground text-sm">
              Nuestro equipo médico cuenta con las más altas certificaciones.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card/50 backdrop-blur border border-border/50">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Clock className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Disponibilidad 24/7</h3>
            <p className="text-muted-foreground text-sm">
              Estamos disponibles las 24 horas para atender tus necesidades.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
