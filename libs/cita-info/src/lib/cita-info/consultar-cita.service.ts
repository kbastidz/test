import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment, HttpUtil, RsTrxService,  Consulta } from '@oauth/shared-config';

@Injectable({
  providedIn: 'root'
})

@Injectable()
export class ConsultarCitaService {
  private endPoint = environment.endPointOTC;

  constructor(private httpService: HttpUtil) {}
 
  envConsultTransaction():Observable<Consulta[]>{
    return this.httpService.get<Consulta[]>(`${this.endPoint}consulta/consult`);
  }

  envConsultTransactionId(id:number):Observable<Consulta>{
    return this.httpService.get<Consulta>(`${this.endPoint}consulta/consultId/${id}`);
  }
    
  envRegistarTransaction(modelo:Consulta):Observable<RsTrxService>{
    return this.httpService.post<RsTrxService>(`${this.endPoint}consulta/register`, modelo);
  }

  envActualizarTransaction(modelo:Consulta):Observable<RsTrxService>{
    return this.httpService.put<RsTrxService>(`${this.endPoint}consulta/update`, modelo);
  }

}