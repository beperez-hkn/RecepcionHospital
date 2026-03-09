"use client"

import { useState } from "react"
import { Mic, MicOff, Phone, Calendar, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface BookingSectionProps {
  apiBaseUrl?: string
}

export function BookingSection({ apiBaseUrl = "/api" }: BookingSectionProps) {
  const [isCallActive, setIsCallActive] = useState(false)
  const [callStatus, setCallStatus] = useState<"idle" | "connecting" | "active" | "ended">("idle")

  const handleStartCall = async () => {
    setCallStatus("connecting")
    
    // Aquí se conectará con Retell AI
    // Ejemplo de integración:
    // const response = await fetch(`${apiBaseUrl}/retell/start-call`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    // })
    // const data = await response.json()
    
    // Simulación de conexión
    setTimeout(() => {
      setIsCallActive(true)
      setCallStatus("active")
    }, 1500)
  }

  const handleEndCall = async () => {
    // Aquí se terminará la llamada con Retell AI
    // await fetch(`${apiBaseUrl}/retell/end-call`, { method: 'POST' })
    
    setIsCallActive(false)
    setCallStatus("ended")
    
    setTimeout(() => {
      setCallStatus("idle")
    }, 3000)
  }

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
            Reserva de Horas
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Utiliza nuestro asistente de voz impulsado por inteligencia artificial para agendar tu cita médica de forma rápida y sencilla.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-card border-border/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Inicia la llamada</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Presiona el botón para conectar con nuestro asistente virtual.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Indica tu preferencia</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Menciona la especialidad, fecha y hora de tu preferencia.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Confirma tu cita</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Recibirás la confirmación de tu reserva al instante.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-2 border-primary/20">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col items-center gap-6">
              {callStatus === "idle" && (
                <>
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/20">
                    <Mic className="h-12 w-12 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Asistente de Voz
                    </h3>
                    <p className="text-muted-foreground">
                      Presiona para iniciar una conversación con nuestro asistente
                    </p>
                  </div>
                  <Button 
                    size="lg" 
                    onClick={handleStartCall}
                    className="px-8"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Iniciar Llamada
                  </Button>
                </>
              )}

              {callStatus === "connecting" && (
                <>
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-accent/20 animate-pulse">
                    <Phone className="h-12 w-12 text-accent" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Conectando...
                    </h3>
                    <p className="text-muted-foreground">
                      Estableciendo conexión con el asistente
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </>
              )}

              {callStatus === "active" && (
                <>
                  <div className="relative">
                    <div className="absolute inset-0 flex h-24 w-24 items-center justify-center rounded-full bg-primary/20 animate-ping" />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary">
                      <Mic className="h-12 w-12 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Llamada en curso
                    </h3>
                    <p className="text-muted-foreground">
                      El asistente está escuchando. Indica tu solicitud.
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground font-mono">En conversación</span>
                  </div>
                  <Button 
                    size="lg" 
                    variant="destructive"
                    onClick={handleEndCall}
                    className="px-8"
                  >
                    <MicOff className="mr-2 h-5 w-5" />
                    Finalizar Llamada
                  </Button>
                </>
              )}

              {callStatus === "ended" && (
                <>
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-500/20">
                    <CheckCircle className="h-12 w-12 text-green-500" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Llamada finalizada
                    </h3>
                    <p className="text-muted-foreground">
                      Gracias por usar nuestro servicio de reservas
                    </p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Powered by Retell AI - Sistema de reservas conectado a nuestra base de datos en tiempo real
        </p>
      </div>
    </section>
  )
}
