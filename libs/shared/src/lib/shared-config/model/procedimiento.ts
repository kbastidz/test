export class Procedimiento {
  id_procedimiento?: number;
  cantidad?: number;
  observaciones!: string;
  idTratamiento!: number;
  idConsulta!: number;
  idDoctor?: number;
  nombre_doctor?: string;
  nombre?: string;

  constructor(init?: Partial<Procedimiento>) {
    Object.assign(this, init);
  }
}
