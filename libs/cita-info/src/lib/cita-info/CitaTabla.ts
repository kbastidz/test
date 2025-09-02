import { Cita } from "@oauth/shared-config";

export interface CitaTabla extends Cita {
  tratamientoNombre: string;
  doctorNombreCompleto: string;
  pacienteNombreCompleto: string;
  valorPago: string;
}