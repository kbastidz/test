import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DropdownModule } from 'primeng/dropdown';
import { FieldsetModule } from 'primeng/fieldset';
import {
  Cita,
  Consulta,
  Doctor,
  Procedimiento,
  StatusCode,
  Tratamiento,
  Util,
} from '@oauth/shared-config';
import { BadgeModule } from 'primeng/badge';
import { ToastModule } from 'primeng/toast';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '@oauth/doctor-info';
import { CitaService } from '../cita.service';
import { PanelModule } from 'primeng/panel';
import { TableModule } from 'primeng/table';
import { CalendarModule } from 'primeng/calendar';
import { ConsultarCitaService } from '../consultar-cita.service';

@Component({
  selector: 'app-iniciar-cita',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    InputTextModule,
    FormsModule,
    DialogModule,
    InputTextareaModule,
    DropdownModule,
    BadgeModule,
    ToastModule,
    FieldsetModule,
    PanelModule,
    TableModule,
    CalendarModule,
  ],
  templateUrl: './iniciar-cita.component.html',
})
export class IniciarCitaComponent implements OnInit {
  items: Tratamiento[] = [];
  itemsDoc: Doctor[] = [];
  itemCita: Cita = new Cita();
  util: Util = new Util();
  model: Consulta = new Consulta();
  procedimiento: Procedimiento = new Procedimiento();
  procedimientos: any[] = [];
  modoManualCosto = false;
  itemsEstado = [
    { name: 'Proceso', code: 'Proceso' }/*,
    { name: 'Completada', code: 'Completada' },
    { name: 'Cancelada', code: 'Cancelada' },*/
  ];

  constructor(
    private route: ActivatedRoute,
    private serv: DoctorService,
    private serv_c: CitaService,
    private srv_consultar: ConsultarCitaService,
     private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    this.model.idCita = Number(id);
    this.model.cita.idCita = this.model.idCita;
    this.envConsultAll(Number(id));
    this.envConsultTratamiento();
    this.envConsultDoctor();
  }

  envConsultTratamiento(): void {
    this.serv.envConsultTransactionTratamiento().subscribe({
      next: (resp) => {
        this.items = resp;
      },
    });
  }

  envConsultDoctor(): void {
    this.serv.envConsultTransaction().subscribe({
      next: (resp) => {
        this.itemsDoc = resp.map((doc: any) => ({
          ...doc,
          nombreCompleto: `${doc.persona.nombres} ${doc.persona.primerApellido} ${doc.persona.segundoApellido}`,
        }));
      },
    });
  }

  envConsultAll(id: number): void {
    try {
      this.serv_c.envConsultTransactionId(id).subscribe({
        next: (resp) => {
          console.log(resp);
          this.itemCita = resp;
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  Add() {
    if (!this.procedimiento.idTratamiento) {
      this.util.NotificationError(
        'Debe ingresar al menos un procedimiento y cantidad.'
      );
      return;
    }

    const doc_selected = this.itemsDoc.find(
      (d) => d.idDoctor === this.procedimiento.idDoctor
    );
    this.procedimiento.nombre_doctor = doc_selected?.persona.nombres || '';

    const tra_selected = this.items.find(
      (d) => d.idTratamiento === this.procedimiento.idTratamiento
    );
    this.procedimiento.nombre = tra_selected?.nombre || '';

    this.procedimientos.push({ ...this.procedimiento });
    console.log(this.procedimientos);
    this.procedimiento.cantidad = 1;
    this.procedimiento.observaciones = '';

    
      this.recalcularCosto();
    
  }

  recalcularCosto() {
    let total = 0;
    for (const proc of this.procedimientos) {
      const encontrado = this.items.find((p) => p.nombre === proc.nombre);
      if (encontrado) {
        total += (proc.cantidad || 1) * (encontrado.costo ?? 0);
      }
    }
    this.model.costo = total;
  }

  delete(index: any) {
    this.procedimientos.splice(index, 1);

    if (!this.modoManualCosto) {
      this.recalcularCosto();
    }
  }

  btnRequest() {
    
    this.model.procedimientos = this.procedimientos;
    console.log(this.model);
    this.srv_consultar.envRegistarTransaction(this.model).subscribe(
      (res) => {
        this.util.validResponse(res);
        if (res.status == StatusCode.SUCCESS) {
          setTimeout(() => {
             this.router.navigateByUrl('/cita-info/consultar-cita');
          }, 3000);
        }
      },
      (err) => {
        this.util.NotificationError(err.error?.message);
      }
    );
  }
}
