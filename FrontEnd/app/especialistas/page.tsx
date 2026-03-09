import { Header } from "@/components/header"
import { SpecialistCard } from "@/components/specialist-card"
import type { Specialist } from "@/lib/types"

// Datos de los especialistas (en producción, estos vendrían de la API FastAPI conectada a PostgreSQL)
const specialists: Specialist[] = [
  { id: 1, name: "Dr. Juan Perez", specialty: "Medicina General" },
  { id: 2, name: "Dra. Ana Lopez", specialty: "Cardiología" },
  { id: 3, name: "Dr. Pedro Soto", specialty: "Traumatología" },
  { id: 4, name: "Dra. Maria Diaz", specialty: "Dermatología" },
  { id: 5, name: "Dr. Luis Silva", specialty: "Neurología" },
  { id: 6, name: "Dra. Carla Rojas", specialty: "Salud Mental" },
  { id: 7, name: "Dr. Diego Vega", specialty: "Medicina Estética" },
  { id: 8, name: "Dra. Paula Torres", specialty: "Pediatría" },
  { id: 9, name: "Dra. Sofia Martinez", specialty: "Ginecología y Obstetricia" },
  { id: 10, name: "Dr. Miguel Herrera", specialty: "Gastroenterología" },
  { id: 11, name: "Dr. Andres Castillo", specialty: "Oftalmología" },
  { id: 12, name: "Dra. Fernanda Rios", specialty: "Otorrinolaringología" },
  { id: 13, name: "Dr. Ricardo Morales", specialty: "Urología" },
]

// Para producción, usar esta función para obtener datos de la API:
// async function getSpecialists(): Promise<Specialist[]> {
//   const res = await fetch(`${process.env.API_URL}/specialists`, {
//     cache: 'no-store'
//   })
//   if (!res.ok) throw new Error('Failed to fetch specialists')
//   return res.json()
// }

export default function EspecialistasPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
              Nuestros Especialistas
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
              Conoce a nuestro equipo de profesionales médicos altamente calificados, 
              comprometidos con brindarte la mejor atención de salud.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {specialists.map((specialist) => (
              <SpecialistCard
                key={specialist.id}
                name={specialist.name}
                specialty={specialist.specialty}
                imageUrl={specialist.imageUrl}
              />
            ))}
          </div>

          <div className="mt-16 p-6 rounded-xl bg-card border border-border/50 text-center">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              Integración con FastAPI
            </h2>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
              Esta página está preparada para conectarse con tu API FastAPI. 
              Simplemente configura la variable de entorno <code className="px-2 py-1 rounded bg-muted text-foreground font-mono text-xs">API_URL</code> 
              {" "}y los datos se cargarán directamente desde PostgreSQL.
            </p>
          </div>
        </div>
      </main>
      <footer className="border-t border-border/40 bg-card py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Hospital Central - Sistema de Recepción y Reserva de Horas
          </p>
        </div>
      </footer>
    </div>
  )
}
