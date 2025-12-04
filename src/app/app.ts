import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { Topbar } from "./layout/topbar/topbar";
import { Sidebar } from './layout/sidebar/sidebar';
import { DataService } from './service/data.service';
import { HttpgeneralService } from './service/http-general.service';
import { HttpClientModule } from '@angular/common/http';
import { JuegoAno, MetacriticSteamReviews, TopJugados, Genero, TopMetacritic } from '../assets/models/juego-model';

const TABLE_HEADERS = ['Posición', 'Juego', 'Jugadores'];

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [CommonModule, BaseChartDirective, Topbar, Sidebar, HttpClientModule],
  providers: [provideCharts(withDefaultRegisterables()), DataService, HttpgeneralService],
  styleUrls: ['./app.scss']
})
export class App {
  title = 'Tendencias de juegos';
  headers = TABLE_HEADERS;
  isSidebarCollapsed = false;
  reviewsData: MetacriticSteamReviews[] = [];
  juegosAnoData: JuegoAno[] = [];
  topJugadosData: TopJugados[] = [];
  topGenerosData: Genero[] = [];
  topMetacriticData: TopMetacritic[] = [];

  constructor(private dataService: DataService) {
    this.getCorrelacionMetacriticReviews();
    this.getJuegosPorAno();
    this.getTopJugados();
    this.getTopGeneros();
    this.getTopMetacritic();
  }

  getCorrelacionMetacriticReviews() {
    this.dataService.getCorrelacionMetacriticReviews().subscribe(data => {
      this.reviewsData = data;
    });
  }

  getTopMetacritic() {
    this.dataService.getTopMetacritic().subscribe(data => {
      this.topMetacriticData = data;

      const labels = data.map(item => item.nombre);
      const values = data.map(item => item.metacritic);

      this.topMetacriticBarData = {
        labels,
        datasets: [
          {
            ...this.topMetacriticBarData.datasets[0],
            data: values,
          }
        ]
      };
    });
  }



  getJuegosPorAno() {
    this.dataService.getJuegosPorAno().subscribe(data => {
      this.juegosAnoData = data;

      const labels = data.map(item => item.año);
      const values = data.map(item => Number(item.total));

      this.juegosAnoBarData = {
        labels,
        datasets: [
          {
            ...this.juegosAnoBarData.datasets[0],
            data: values,
          },
        ],
      };
    });
  }

  getTopJugados() {
    this.dataService.getTopJugados().subscribe(data => {
      this.topJugadosData = data;
    });
  }

  getTopGeneros() {
    this.dataService.getTopGeneros().subscribe(data => {
      this.topGenerosData = data;

      const labels = data.map(g => g.genero);
      const values = data.map(g => g.porcentaje);

      this.topGenerosPieData = {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: [
              '#737eef',
              '#00cfdc',
              '#ffa9ad',
              '#abb3ef',
              '#fe8688',
              '#d35359',
            ],
            borderColor: '#10123e',
            borderWidth: 2,
          },
        ],
      };
    });
  }


  public juegosAnoBarData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Juegos por Año',
        data: [],
        backgroundColor: 'rgba(0, 207, 220, 0.5)',
        borderColor: '#00cfdc',
        borderWidth: 1,
      },
    ],
  };

  public juegosAnoBarOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        ticks: { color: '#abb3ef' },
        grid: { color: 'rgba(171, 179, 239, 0.15)' },
      },
      y: {
        ticks: { color: '#abb3ef' },
        grid: { color: 'rgba(171, 179, 239, 0.15)' },
      },
    },
  };



  // public juegosAnoLineData: ChartConfiguration<'line'>['data'] = {
  //   labels: [],
  //   datasets: [
  //     {
  //       label: 'Juegos por Año',
  //       data: [],
  //       borderColor: '#00cfdc',
  //       backgroundColor: 'rgba(0, 207, 220, 0.2)',
  //       tension: 0.35,
  //       fill: true,
  //     },
  //   ],
  // };

  // public juegosAnoLineOptions: ChartConfiguration['options'] = {
  //   responsive: true,
  //   plugins: {
  //     legend: {
  //       labels: {
  //         color: '#abb3ef',
  //       },
  //     },
  //   },
  //   scales: {
  //     x: {
  //       ticks: { color: '#abb3ef' },
  //       grid: { color: 'rgba(171, 179, 239, 0.15)' },
  //     },
  //     y: {
  //       ticks: { color: '#abb3ef' },
  //       grid: { color: 'rgba(171, 179, 239, 0.15)' },
  //     },
  //   },
  // };

  // ====== PIE: Géneros más propensos a devoluciones ======
  public topGenerosPieData: ChartConfiguration<'pie'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: [
          '#737eef',
          '#00cfdc',
          '#ffa9ad',
          '#abb3ef',
          '#fe8688',
          '#d35359',
        ],
        borderColor: '#10123e',
        borderWidth: 2,
      },
    ],
  };

  public topGenerosPieOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#abb3ef' },
      },
    },
  };



  // ====== BARRAS HORIZONTALES: Motivos de reembolso ======
  public topMetacriticBarData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Metacritic',
        data: [],
        backgroundColor: '#00cfdc',
        hoverBackgroundColor: '#00a7b1',
        borderRadius: 10,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  public topMetacriticBarOptions: ChartConfiguration<'bar'>['options'] = {
    indexAxis: 'y', // ← barras horizontales
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        ticks: { color: '#abb3ef' },
        grid: { color: 'rgba(171, 179, 239, 0.15)' },
        max: 100,
      },
      y: {
        ticks: { color: '#abb3ef' },
        grid: { display: false },
      },
    },
  };

}
