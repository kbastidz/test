export class ResumenDTO {
  pacientesActivos: number;
  citasProgramadas: number;
  ingresosTotales: number;
  tratamientos: number;

  constructor(
    pacientesActivos: number,
    citasProgramadas: number,
    ingresosTotales: number,
    tratamientos: number
  ) {
    this.pacientesActivos = pacientesActivos;
    this.citasProgramadas = citasProgramadas;
    this.ingresosTotales = ingresosTotales;
    this.tratamientos = tratamientos;
  }
}
