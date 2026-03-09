import type { Specialist, Appointment } from "./types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

/**
 * Obtiene todos los especialistas desde la API FastAPI
 */
export async function fetchSpecialists(): Promise<Specialist[]> {
  const response = await fetch(`${API_BASE_URL}/specialists`, {
    headers: {
      "Content-Type": "application/json",
    },
  })
  
  if (!response.ok) {
    throw new Error(`Error fetching specialists: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Obtiene un especialista por ID
 */
export async function fetchSpecialist(id: number): Promise<Specialist> {
  const response = await fetch(`${API_BASE_URL}/specialists/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  })
  
  if (!response.ok) {
    throw new Error(`Error fetching specialist: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Crea una nueva cita médica
 */
export async function createAppointment(data: {
  patientName: string
  specialistId: number
  date: string
  time: string
}): Promise<Appointment> {
  const response = await fetch(`${API_BASE_URL}/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
  
  if (!response.ok) {
    throw new Error(`Error creating appointment: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Obtiene las citas de un paciente
 */
export async function fetchAppointments(patientName?: string): Promise<Appointment[]> {
  const url = patientName 
    ? `${API_BASE_URL}/appointments?patient_name=${encodeURIComponent(patientName)}`
    : `${API_BASE_URL}/appointments`
    
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  })
  
  if (!response.ok) {
    throw new Error(`Error fetching appointments: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Inicia una llamada con Retell AI
 */
export async function startRetellCall(): Promise<{ callId: string; accessToken: string }> {
  const response = await fetch(`${API_BASE_URL}/retell/start-call`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  })
  
  if (!response.ok) {
    throw new Error(`Error starting Retell call: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Finaliza una llamada con Retell AI
 */
export async function endRetellCall(callId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/retell/end-call`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ callId }),
  })
  
  if (!response.ok) {
    throw new Error(`Error ending Retell call: ${response.statusText}`)
  }
}
