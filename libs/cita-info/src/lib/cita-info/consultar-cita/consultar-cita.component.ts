import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { Cita, Consulta, Procedimientodto, Util } from '@oauth/shared-config';
import { Router } from '@angular/router';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { ArchivoInfoComponent } from '@oauth/informacion-paciente';
import { MenuItem } from 'primeng/api';
import { SplitButtonModule } from 'primeng/splitbutton';
import { CitaService } from '../cita.service';
import { ConsultarCitaService } from '../consultar-cita.service';
@Component({
  selector: 'app-consultar-cita',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    TagModule,
    ArchivoInfoComponent,
    SplitButtonModule,
  ],
  templateUrl: './consultar-cita.component.html',
})
export class ConsultarCitaComponent implements OnInit {
  util: Util = new Util();
  list!: Consulta[];
  model: Cita = new Cita();
  dialog = false;
  dialogUpload = false;
  idSeleccionado = 0;
  items: Procedimientodto[] = [];
  showModalProc = false;
  @ViewChild('archivoInfo') archivoInfoComponent!: ArchivoInfoComponent;

  constructor(private serv: ConsultarCitaService, private router: Router) {}

  ngOnInit() {
    const ide = this.util.getIdPersonSession();
    this.envConsultAll(ide);
  }

  envConsultAll(ide: number): void {
    try {
      this.serv.envConsultTransaction().subscribe({
        next: (resp) => {
          let listAll = resp;

          const rol = this.util.getRolSessionUser();
          console.log(rol);
          if (rol === 'DOCTOR') {
            listAll = resp.filter(
              (item) => item.cita?.doctor?.persona.id === ide
            );
          }

          console.log(listAll);
          this.list = listAll.map((model) => ({
            ...model,
            doctorNombreCompleto: `${
              model?.cita?.doctor?.persona?.nombres || ''
            } ${model?.cita?.doctor?.persona?.primerApellido || ''} ${
              model?.cita?.doctor?.persona?.segundoApellido || ''
            }`.toLowerCase(),
            pacienteNombreCompleto: `${
              model?.cita?.paciente?.persona?.nombres || ''
            } ${model?.cita?.paciente?.persona?.primerApellido || ''} ${
              model?.cita?.paciente?.persona?.segundoApellido || ''
            }`.toLowerCase(),
            diagnostico: model?.diagnostico?.toLowerCase() || '',
            fecha: model?.fecha || '',
            hora: model?.hora || '',
            estado: model?.estado?.toLowerCase() || '',
            costo: model?.costo || 0,
            menuItems: this.getActions(model),
          }));
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  mappProcedimiento(id: number): void {
    this.showModalProc = true;
    const consulta = this.list.find((c) => c.cita.idCita === id);
    this.items = (consulta?.procedimientosDTO ?? []).map((p: any) => ({
      diagnostico: consulta?.diagnostico,
      receta: consulta?.receta,
      cantidad: p.cantidad,
      observaciones: p.observaciones,
      tratamiento: p.tratamiento || 'Sin tratamiento',
      doctor: p.doctor || 'Sin doctor',
      costo: p.costo || 0,
    }));
    console.log(this.items);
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

  getActions(model: any): MenuItem[] {
    return [
      {
        label: 'Ver Tratamiento',
        icon: 'pi pi-file-check',
        command: () => this.mappProcedimiento(model.cita.idCita),
      },
      {
        label: 'Pagar',
        icon: 'pi pi-paypal',
        command: () => this.btnRedirectPagar(model.cita.idCita),
      },
      {
        label: 'Odontograma',
        icon: 'pi pi-folder-open',
        command: () => this.btnRedirectExaminar(model.cita.idCita),
      },
      {
        label: 'Revisión Dental',
        icon: 'pi pi-eye',
        command: () => this.btnRedirectVisualizar(model.cita.idCita),
      },
      {
        label: 'Subir archivo',
        icon: 'pi pi-upload',
        command: () => this.btnOpenModalUpload(model.cita.idCita),
      },
    ];
  }
}
