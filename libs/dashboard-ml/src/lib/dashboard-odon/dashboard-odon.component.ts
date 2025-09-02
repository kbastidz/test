import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ResumenDTO, Util } from '@oauth/shared-config';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { CalendarModule } from 'primeng/calendar';
import { ToolbarModule } from 'primeng/toolbar';
import { PanelModule } from 'primeng/panel';
import { MenuItem } from 'primeng/api';
import { debounceTime, Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';

import { MenuModule } from 'primeng/menu';
import { StyleClassModule } from 'primeng/styleclass';
import { PanelMenuModule } from 'primeng/panelmenu';
import { DashboardService } from './dashboard.service';

@Component({
  selector: 'app-dashboard-odon',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    ChartModule,
    TableModule,
    CalendarModule,
    ToolbarModule,
    PanelModule,

    FormsModule,
    ChartModule,
    MenuModule,
    TableModule,
    StyleClassModule,
    PanelMenuModule,
    ButtonModule,
  ],
  templateUrl: './dashboard-odon.component.html',
})
export class DashboardOdonComponent implements OnInit, OnDestroy {
  items!: MenuItem[];
  count = new ResumenDTO(0, 0, 0, 0);
  citasHoy: any[] = [];
  util: Util = new Util();

  products!: any[];
  isNotification = true;

  treatmentChartData: any;
  patientsChartData: any;
  appointmentsChartData: any;
  oralHealthChartData: any;

  chartOptions: any;
  chartOptions2: any;
  chartOptions3: any;

  subscription!: Subscription;

  constructor(private serv: DashboardService) {
    this.initChart();
    this.secondChart();
    this.threeChart();
    this.fourChart();
  }

  ngOnInit() {
    this.envConsultAll();
    this.envConsultAllNotificacion();
    this.initChart();

    this.products = [
      {
        idCita: 8,
        paciente: {
          idPaciente: 3,
          numeroHistoriaClinica: 102305,
          persona: {
            id: 64,
            nombres: 'hijuij',
            primerApellido: 'iujiu',
            segundoApellido: 'jiuj',
            cedula: '66556',
            telefono: '454',
            email: '65456',
            direccion: '5465',
            contacto: '4564',
            pais: '',
          },
        },
        doctor: {
          idDoctor: 2,
          numeroColegiado: '3424',
          especialidad: {
            idEspecialidad: 2,
            nombreEspecialidad: 'Ortodoncia',
            descripcion:
              'Corrección de dientes y mandíbulas mal posicionadas mediante aparatos.',
          },
          persona: {
            id: 59,
            nombres: 'ijnjnk',
            primerApellido: 'jnkj',
            segundoApellido: 'nj',
            cedula: '5489489498',
            telefono: '7687687',
            email: '67868h',
            direccion: 'hjbjh',
            contacto: 'hjb',
            pais: '',
          },
        },
        tratamiento: {
          idTratamiento: 4,
          nombre: 'Extracción Quirúrgica',
          costo: 80,
          estado: 'A',
        },
        fecha: '2025-04-15',
        hora: '16:58:00',
        motivoCita: 'ewrrsdvfwf',
        estado: 'Asignado',
        costo: 80,
        valor_pago: 0,
      },
    ];

    this.items = [
      { label: 'Add New', icon: 'pi pi-fw pi-plus' },
      { label: 'Remove', icon: 'pi pi-fw pi-minus' },
    ];
  }

  envConsultAll(): void {
    try {
      this.serv.envConsultTransactionCount().subscribe({
        next: (resp) => {
          console.log('Hola');
          console.log(resp);
          this.count = resp;
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  envConsultAllNotificacion(): void {
    try {
      const id = this.util.getIdPersonSession();
      this.serv.envConsultNotificacionTransaction(id).subscribe({
        next: (resp) => {
          this.citasHoy = resp;

          this.citasHoy = resp.map((cita: any) => ({
            ...cita,
            fechaTexto: cita.fecha,
            horaDate: new Date(`1970-01-01T${cita.hora}`),
          }));

          /*const hoyStr = new Date().toISOString().split('T')[0];
          this.citasHoy = this.citasHoy.filter(
            (cita) => cita.fechaTexto === hoyStr
          );*/
          console.log(this.citasHoy);
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  initChart() {
    this.serv.envConsultNotificacionTratamiento().subscribe((data) => {
      this.treatmentChartData = {
        labels: data.map((item) => item.nombre),
        datasets: [
          {
            data: data.map((item) => item.cantidad),
            backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726', '#EF5350'], // o genera dinámicamente
            hoverBackgroundColor: ['#64B5F6', '#81C784', '#FFB74D', '#E57373'],
          },
        ],
      };
    });

    /*this.treatmentChartData = {
      labels: ['Limpieza', 'Ortodoncia', 'Extracción', 'Endodoncia'],
      datasets: [
        {
          data: [45, 25, 15, 15],
          backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726', '#EF5350'],
          hoverBackgroundColor: ['#64B5F6', '#81C784', '#FFB74D', '#E57373'],
        },
      ],
    };*/

    this.chartOptions = {
      plugins: {
        legend: {
          position: 'bottom',
        },
        tooltip: {
          callbacks: {
            label: (tooltipItem: any) => {
              return `${tooltipItem.label}: ${tooltipItem.raw} tratamientos`;
            },
          },
        },
      },
      responsive: true,
      maintainAspectRatio: false,
    };
  }

  secondChart() {
    /*this.patientsChartData = {
      labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
      datasets: [
        {
          label: 'Pacientes Atendidos',
          data: [120, 150, 130, 170, 190, 160],
          fill: false,
          borderColor: '#42A5F5',
          tension: 0.4,
        },
      ],
    };*/

    this.serv.envConsultPacientesMes().subscribe((data) => {
      this.patientsChartData = {
        labels: data.map((item) => item.mes.trim()), // quita espacios si vienen
        datasets: [
          {
            label: 'Pacientes Atendidos',
            data: data.map((item) => item.cantidad),
            fill: false,
            borderColor: '#42A5F5',
            tension: 0.4,
          },
        ],
      };
    });

    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
        },
        tooltip: {
          callbacks: {
            label: (tooltipItem: any) => ` ${tooltipItem.raw} pacientes`,
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Pacientes',
          },
        },
        x: {
          title: {
            display: true,
            text: 'Meses',
          },
        },
      },
    };
  }

  threeChart() {
  this.serv.envConsultProgramadavsAsistida().subscribe((data) => {
    this.appointmentsChartData = {
      labels: data.map((d) => d.mes.trim()),
      datasets: [
        {
          label: 'Citas Programadas',
          data: data.map((d) => d.citasProgramadas),
          backgroundColor: '#42A5F5',
        },
        {
          label: 'Citas Asistidas',
          data: data.map((d) => d.citasAsistidas),
          backgroundColor: '#66BB6A',
        },
      ],
    };

    this.chartOptions2 = {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'x', // <-- Esto asegura barras verticales
      plugins: {
        legend: {
          position: 'top',
        },
        tooltip: {
          callbacks: {
            label: (tooltipItem: any) =>
              `${tooltipItem.dataset.label}: ${tooltipItem.raw}`,
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Cantidad de Citas',
          },
        },
        x: {
          title: {
            display: true,
            text: 'Meses',
          },
        },
      },
    };
  });
}

  fourChart() {
    /*this.oralHealthChartData = {
      labels: [
        'Caries',
        'Gingivitis',
        'Periodontitis',
        'Halitosis',
        'Bruxismo',
      ],
      datasets: [
        {
          label: 'Índice de casos detectados',
          data: [75, 50, 30, 40, 20],
          backgroundColor: 'rgba(66, 165, 245, 0.2)',
          borderColor: '#42A5F5',
          pointBackgroundColor: '#1E88E5',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#1E88E5',
        },
      ],
    };*/

     this.serv.envConsultIndiceBucal().subscribe((data) => {
    this.oralHealthChartData = {
      labels: [
        'Caries',
        'Placa',
        'Cálculo',
        'Gingivitis',
        'Fluorosis',
        'Oclusión'
      ],
      datasets: [
        {
          label: 'Índice de casos detectados',
           data: [
            data.caries,
            data.placa,
            data.calculo,
            data.gingivitis,
            data.fluorosis,
            data.oclusion
          ],
          backgroundColor: 'rgba(66, 165, 245, 0.2)',
          borderColor: '#42A5F5',
          pointBackgroundColor: '#1E88E5',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#1E88E5',
        },
      ],
    };
  });

   this.chartOptions3 = {
  responsive: true,
  maintainAspectRatio: false, // Permite ajustar manualmente el tamaño
  plugins: {
    legend: {
      position: 'top',
      labels: {
        font: {
          size: 10 // Reduce tamaño de texto en leyenda
        }
      }
    },
    tooltip: {
      callbacks: {
        label: (tooltipItem: any) => `Casos: ${tooltipItem.raw}`,
      },
    },
  },
  scales: {
    r: {
      beginAtZero: true,
      max: 100,
      ticks: {
        stepSize: 25,
        font: {
          size: 12 // Texto más pequeño en ticks
        }
      },
      pointLabels: {
        font: {
          size: 12 // Texto más pequeño en etiquetas del radar
        },
      },
    },
  },
};
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
