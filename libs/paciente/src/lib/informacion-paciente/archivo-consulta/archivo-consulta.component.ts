import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import {
  ArchivoPaciente,
  Cita,
  HistorialClinico,
  Paciente,
  StatusCode,
  Util,
} from '@oauth/shared-config';
import { Router } from '@angular/router';
import { TagModule } from 'primeng/tag';

import { FormsModule, NgForm } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { HistorialService } from '../historial.service';
import { FileUploadEvent, FileUploadModule } from 'primeng/fileupload';
import { BadgeModule } from 'primeng/badge';
import { ProgressBarModule } from 'primeng/progressbar';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ArchivoService } from '../archivo.service';

interface UploadEvent {
  originalEvent: Event;
  files: File[];
}
@Component({
  selector: 'app-archivo-consulta',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    FormsModule,
    DialogModule,
    InputTextareaModule,
    DropdownModule,
    TagModule,
    FileUploadModule,
    BadgeModule,
    ProgressBarModule,
    ToastModule,
  ],
  templateUrl: './archivo-consulta.component.html',
  providers: [MessageService],
})
export class ArchivoConsultaComponent implements OnInit {
  util: Util = new Util();
  list!: ArchivoPaciente[];

  constructor(
    private serv: ArchivoService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    const id = this.util.getIdPersonSession();
    this.envConsultAll(id);
  }

  envConsultAll(id: number): void {
    try {
      this.serv.envConsultTransaction().subscribe({
        next: (resp) => {
          this.list = resp.filter((item: any) => item.cita.paciente.persona.id === id);
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  isImage(nombreArchivo: string): boolean {
    const extension = nombreArchivo.toLowerCase().split('.').pop();
    return extension === 'png' || extension === 'jpg' || extension === 'jpeg';
  }

  isPDF(nombreArchivo: string): boolean {
    const extension = nombreArchivo.toLowerCase().split('.').pop();
    return extension === 'pdf';
  }
}
