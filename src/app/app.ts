import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [CommonModule, RouterOutlet, BaseChartDirective],
  providers: [provideCharts(withDefaultRegisterables())],
  styleUrls: ['./app.scss']
})
export class App {
title = 'Tendencias de juegos';

  // ====== TABLA: Retención de los géneros ======
  genres = [
    { name: 'RPG',              users: 120, r7: '64%', r30: '42%', r60: '26%' },
    { name: 'Battle Royale',    users: 100, r7: '58%', r30: '34%', r60: '18%' },
    { name: 'Shooter táctico',  users: 95,  r7: '61%', r30: '38%', r60: '22%' },
    { name: 'Estrategia',       users: 70,  r7: '55%', r30: '40%', r60: '25%' },
    { name: 'Casual / Puzzle',  users: 130, r7: '47%', r30: '23%', r60: '12%' },
    { name: 'Deportes',         users: 80,  r7: '50%', r30: '28%', r60: '15%' },
    { name: 'Indie narrativo',  users: 60,  r7: '52%', r30: '36%', r60: '20%' },
  ];

  // ====== LÍNEAS: Compras por mes ======
  public purchasesLineData: ChartConfiguration<'line'>['data'] = {
    labels: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
    datasets: [
      {
        label: 'Compras PC',
        data: [1.0, 1.2, 1.4, 1.6, 1.5, 1.8, 2.0, 2.1, 2.0, 2.4, 2.8, 3.0],
        borderColor: '#00cfdc',
        backgroundColor: 'rgba(0, 207, 220, 0.2)',
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Compras Consola',
        data: [0.8, 1.0, 1.1, 1.3, 1.2, 1.4, 1.5, 1.6, 1.5, 1.7, 1.9, 2.1],
        borderColor: '#737eef',
        backgroundColor: 'rgba(115, 126, 239, 0.2)',
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Compras Mobile',
        data: [0.5, 0.6, 0.7, 0.9, 1.0, 1.1, 1.0, 1.2, 1.1, 1.3, 1.5, 1.6],
        borderColor: '#ffa9ad',
        backgroundColor: 'rgba(255, 169, 173, 0.2)',
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Total Compras',
        data: [2.3, 2.8, 3.2, 3.8, 3.7, 4.3, 4.5, 4.9, 4.6, 5.4, 6.2, 6.7],
        borderColor: '#fe8688',
        backgroundColor: 'rgba(254, 134, 136, 0.15)',
        tension: 0.35,
        fill: true,
      },
    ],
  };

  public purchasesLineOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#abb3ef',
        },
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

  // ====== PIE: Géneros más propensos a devoluciones ======
  public refundPieData: ChartConfiguration<'pie'>['data'] = {
    labels: [
      'Survival Horror',
      'Battle Royale',
      'Indie narrativo',
      'MMO',
      'Deportes',
      'Casual / Puzzle',
    ],
    datasets: [
      {
        data: [22, 18, 16, 18, 14, 12],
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

  public refundPieOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#abb3ef' },
      },
    },
  };

  // ====== BARRAS HORIZONTALES: Motivos de reembolso ======
  public refundReasonsBarData: ChartConfiguration<'bar'>['data'] = {
    labels: [
      'El juego no era lo que esperaba / marketing',
      'Bugs graves / rendimiento muy bajo',
      'No corre en el PC o dispositivo',
      'Problemas online (lag, servidores, colas)',
      'Compra por error / niño lo compró',
      'Otros (precio, falta de contenido, etc.)',
    ],
    datasets: [
      {
        label: '% Género - Motivo principal',
        data: [34, 26, 18, 11, 7, 4],
        backgroundColor: '#fe8688',
        hoverBackgroundColor: '#d35359',
        borderRadius: 10,
        barPercentage: 0.7,
        categoryPercentage: 0.8,
      },
    ],
  };

  public refundReasonsBarOptions: ChartConfiguration<'bar'>['options'] = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        ticks: { color: '#abb3ef', callback: (v) => v + '%' },
        grid: { color: 'rgba(171, 179, 239, 0.15)' },
        max: 36,
      },
      y: {
        ticks: { color: '#abb3ef' },
        grid: { display: false },
      },
    },
  };
}
