import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { Cita, StatusCode, Util } from '@oauth/shared-config';
import { Router } from '@angular/router';
import { CitaService } from './cita.service';
import { CitaDialogComponent } from './cita-dialog/cita-dialog.component';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { ArchivoInfoComponent } from '@oauth/informacion-paciente';
import { MenuItem } from 'primeng/api';
import { SplitButtonModule } from 'primeng/splitbutton';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';

export interface CitaTabla extends Cita {
  tratamientoNombre: string;
  doctorNombreCompleto: string;
  pacienteNombreCompleto: string;
  valorPago: string;
}

@Component({
  selector: 'app-cita-info',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    CitaDialogComponent,
    TagModule,
    ArchivoInfoComponent,
    SplitButtonModule,
    FormsModule,
    DropdownModule
  ],
  templateUrl: './cita-info.component.html',
})
export class CitaInfoComponent implements OnInit {
  util: Util = new Util();
  list!: CitaTabla [];  //Cita[];
  model: Cita = new Cita();
  dialog = false;
  dialogRp = false;
  dialogUpload = false;
  idSeleccionado = 0;
  isIdCita = 0;
  fechaupd = '';
  horaupd = '';
  @ViewChild('archivoInfo') archivoInfoComponent!: ArchivoInfoComponent;

  horariosDisponibles: { label: string; value: string }[] = [];
  constructor(private serv: CitaService, private router: Router) {}

  ngOnInit() {
    const ide = this.util.getIdPersonSession();
    this.envConsultAll(ide);
    this.generarHorarios();
  }

  generarHorarios(): void {
    const inicio = 9;
    const fin = 17;

    for (let hora = inicio; hora <= fin; hora++) {
      const h = hora.toString().padStart(2, '0');
      this.horariosDisponibles.push({ label: `${h}:00`, value: `${h}:00` });

      if (hora !== fin) {
        this.horariosDisponibles.push({ label: `${h}:30`, value: `${h}:30` });
      }
    }

    console.log('Horarios generados:', this.horariosDisponibles);
  }

  envConsultAll(ide: number): void {
  try {
    this.serv.envConsultTransaction().subscribe({
      next: (resp) => {
        let listAll = resp;

        const rol = this.util.getRolSessionUser();
        console.log(rol);

        if (rol === 'DOCTOR') {
          listAll = resp.filter((item) => item.doctor?.persona?.id === ide);
        }

        this.list = listAll.map((model) => ({
          ...model,
          tratamientoNombre: model.tratamiento?.nombre || '',
          doctorNombreCompleto: `${model.doctor?.persona?.nombres || ''} ${model.doctor?.persona?.primerApellido || ''} ${model.doctor?.persona?.segundoApellido || ''}`,
          pacienteNombreCompleto: `${model.paciente?.persona?.nombres || ''} ${model.paciente?.persona?.primerApellido || ''} ${model.paciente?.persona?.segundoApellido || ''}`,
          estado: model.estado || '',
          motivoCita: model.motivoCita || '',
          fecha: model.fecha || '',
          hora: model.hora || '',
          costo: model.costo || 0,
          valorPago: model.valor_pago?.toString() || '',
          menuItems: this.getActions(model)
        }));
      },
      error: (err) => {
        console.error('Error al consultar datos:', err);
      }
    });
  } catch (error) {
    console.log('Error inesperado:', error);
  }
}


  btnEnvRequest(id: number) {
    this.router.navigate(['/informacion-paciente/registrar-paciente', id]);
  }

  btnEnvIniciarConsultaRequest(id: number) {
    this.router.navigate(['/cita-info/iniciar-cita', id]);
  }

  btnOpenModal() {
    this.dialog = true;
  }

  btnOpenModalUpload(id: number) {
    this.dialogUpload = true;
    this.idSeleccionado = id;
  }

  btnEnvEditRequest(id: number) {
    const modelo = this.list?.find((item) => item.id_cita === id);
    if (modelo) {
      modelo.estado = 'Cancelada';
      this.serv.envActualizarTransaction(modelo).subscribe(
        (res) => {
          this.util.validResponse(res);
        },
        (err) => {
          this.util.NotificationError('Lo sentimos. : ' + err);
        }
      );
    }
  }

  btnRedirectPagar(id: number) {
    this.router.navigate(['/cita-info/pago-paypal-info', id]);
  }

  btnRedirectExaminar(id: number) {
    this.router.navigate(['/doctor-info/odontograma-info', id]);
  }

  btnRedirectVisualizar(id: number) {
    //btnRedirectVisualizar
    this.router.navigate(['/doctor-info/visualizar-odontograma-info', id]);
  }

  limpiarArchivoInfo() {
    this.archivoInfoComponent.cleanArchive();
  }

  btnOpenModalRp(id: number, fecha: string, hora: string) {
    this.fechaupd = fecha;
    this.horaupd = hora;
    this.model.fecha = fecha;
    //this.model.hora = hora;
    this.dialogRp = true;
    this.isIdCita = id;
  }

  btnEnvRpRequest(): void {
    this.fechaupd = this.model.fecha;
    this.horaupd = this.model.hora;
    this.model.idCita = this.isIdCita;
    this.model =
      this.list.find((item) => item.idCita === this.isIdCita) ?? new Cita();
    this.model.fecha = this.fechaupd;
    this.model.hora = this.horaupd;
    console.log(this.model);
    this.serv.envActualizarTransaction(this.model).subscribe(
      (res) => {
        this.util.validResponse(res);
        this.dialogRp = false;
        if (res.status == StatusCode.SUCCESS) {
          setTimeout(() => {
            window.location.reload();
          }, 3000);
        }
      },
      (err) => {
        this.util.NotificationError(err.error?.message);
      }
    );
  }

  getActions(model: any): MenuItem[] {
    const actions: MenuItem[] = [];
    const rol = this.util.getRolSessionUser();
    if (rol !== 'ADMIN') {
      actions.push({
        label: 'Registrar Consulta',
        icon: 'pi pi-save',
        command: () => this.btnEnvIniciarConsultaRequest(model.idCita),
      });
    }

    actions.push(
      {
        label: 'Cancelar',
        icon: 'pi pi-times',
        command: () => this.btnEnvEditRequest(model.idCita),
      },
      {
        label: 'Reprogramar',
        icon: 'pi pi-hourglass',
        command: () =>
          this.btnOpenModalRp(model.idCita, model.fecha, model.hora),
      }
    );

    return actions;
  }

  /*getActions(model: any): MenuItem[] {
    return [
      {
      label: 'Pagar',
      icon: 'pi pi-paypal',
      command: () => this.btnRedirectPagar(model.idCita)
    },
    {
      label: 'Odontograma',
      icon: 'pi pi-folder-open',
      command: () => this.btnRedirectExaminar(model.idCita)
    },
    {
      label: 'Revisión Dental',
      icon: 'pi pi-eye',
      command: () => this.btnRedirectVisualizar(model.idCita)
    },
    {
      label: 'Subir archivo',
      icon: 'pi pi-upload',
      command: () => this.btnOpenModalUpload(model.idCita)
    }     
    ];
  }*/
}
