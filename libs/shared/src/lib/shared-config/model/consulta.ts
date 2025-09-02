import { Cita } from "./cita";
import { Procedimiento } from "./procedimiento";

export class Consulta {
  id_consulta?: number; 
  diagnostico!: string;
  receta!: string;
  fechainicio?: string;  
  horainicio?: string;  
  fecha?: string;  
  hora?: string;   
  estado!: string;
  costo?: number;
  idCita!: number;
  cita: Cita = new Cita();
  procedimientos: Procedimiento[] = [];
  procedimientosDTO: Procedimiento[] = [];

  constructor(init?: Partial<Consulta>) {
    const now = new Date();
    this.fechainicio = init?.fechainicio ?? now.toISOString().split('T')[0];
    this.horainicio = init?.horainicio ?? now.toTimeString().split(' ')[0];
    Object.assign(this, init);
  }
}
