import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BookingSection } from "@/components/booking-section"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BookingSection apiBaseUrl={process.env.NEXT_PUBLIC_API_URL || "/api"} />
      </main>
      <footer className="border-t border-border/40 bg-card py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Hospital Central - Sistema de Recepción y Reserva de Horas
          </p>
          <p className="text-muted-foreground/60 text-xs mt-2">
            Conectado con FastAPI y PostgreSQL
          </p>
        </div>
      </footer>
    </div>
  )
}
