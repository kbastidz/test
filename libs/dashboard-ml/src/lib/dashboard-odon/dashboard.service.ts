import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cita, CitasReporteDTO, environment, HttpUtil, IndiceBucalDTO, PacienteAtendidoMesDTO, ResumenDTO, Tratamiento, TratamientoDistribucionDTO } from '@oauth/shared-config';

@Injectable({
  providedIn: 'root'
})

@Injectable()
export class DashboardService {
  private endPoint = environment.endPointOTC;

  constructor(private httpService: HttpUtil) {}

  envConsultTransactionCount():Observable<ResumenDTO>{
    return this.httpService.get<ResumenDTO>(`${this.endPoint}dashboard/resumen`);
  }
  
  envConsultNotificacionTransaction(id:number):Observable<Cita[]>{
    return this.httpService.get<Cita[]>(`${this.endPoint}cita/consultNotificacionDoctorId/${id}`);
  }

  envConsultNotificacionTratamiento():Observable<TratamientoDistribucionDTO[]>{
    return this.httpService.get<TratamientoDistribucionDTO[]>(`${this.endPoint}tratamiento/distribucion`);
  }

  envConsultPacientesMes():Observable<PacienteAtendidoMesDTO[]>{
    return this.httpService.get<PacienteAtendidoMesDTO[]>(`${this.endPoint}cita/atendidos-por-mes`);
  }
  
  envConsultProgramadavsAsistida():Observable<CitasReporteDTO[]>{
    return this.httpService.get<CitasReporteDTO[]>(`${this.endPoint}cita/citas-programadas-vs-asistidas`);
  }

  envConsultIndiceBucal():Observable<IndiceBucalDTO>{
    return this.httpService.get<IndiceBucalDTO>(`${this.endPoint}cita/indice-bucal`);
  }
}
