export interface Specialist {
  id: number
  name: string
  specialty: string
  imageUrl?: string
}

export interface Appointment {
  id: number
  patientName: string
  specialistId: number
  date: string
  time: string
  status: "pending" | "confirmed" | "cancelled"
}
