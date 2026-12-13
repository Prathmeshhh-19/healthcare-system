export interface Appointment {
  id: number;
  patientId: number;
  doctorName: string;
  appointmentDate: string;
  reason: string;
  status: string;
}

export interface AppointmentRequest {
  patientId: number;
  doctorName: string;
  preferredDate: string;
  reason: string;
}