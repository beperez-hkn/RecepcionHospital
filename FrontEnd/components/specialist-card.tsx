import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User } from "lucide-react"

interface SpecialistCardProps {
  name: string
  specialty: string
  imageUrl?: string
}

export function SpecialistCard({ name, specialty, imageUrl }: SpecialistCardProps) {
  return (
    <Card className="group overflow-hidden bg-card border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
      <div className="aspect-[3/4] relative bg-muted overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`Foto de ${name}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
            <User className="h-24 w-24 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <CardContent className="p-4 text-center">
        <h3 className="font-semibold text-foreground text-lg mb-2 line-clamp-1">
          {name}
        </h3>
        <Badge variant="secondary" className="text-xs">
          {specialty}
        </Badge>
      </CardContent>
    </Card>
  )
}
