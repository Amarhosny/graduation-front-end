import {
  Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { Chart, registerables } from 'chart.js';
import { PalmI18nService } from '../palm-i18n.service';

Chart.register(...registerables);

// ── Types ──────────────────────────────────────────────────────────────────────
export interface KpiCard {
  labelKey: string;
  value: string;
  trendValue: string;
  trendKey: string;
  up: boolean;
}

// ── Component ──────────────────────────────────────────────────────────────────
@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss'],
})
export class AnalyticsComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('healthChart') healthChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('urgencyChart') urgencyChartRef!: ElementRef<HTMLCanvasElement>;

  private healthChart?: Chart;
  private urgencyChart?: Chart;
  private subs = new Subscription();

  // ── KPI cards ──────────────────────────────────────────────────────────────
  readonly kpis: KpiCard[] = [
    {
      labelKey: 'analytics.kpi.total',
      value: '124',
      trendValue: '+12',
      trendKey: 'analytics.kpi.thisWeek',
      up: true,
    },
    {
      labelKey: 'analytics.kpi.health',
      value: '71.4%',
      trendValue: '+3.2%',
      trendKey: '',
      up: true,
    },
    {
      labelKey: 'analytics.kpi.alerts',
      value: '8',
      trendValue: '+2',
      trendKey: 'analytics.kpi.thisWeek',
      up: false,
    },
    {
      labelKey: 'analytics.kpi.urgency',
      value: '2.6',
      trendValue: '−0.3',
      trendKey: '',
      up: true,
    },
  ];

  // ── Monthly health trend data ──────────────────────────────────────────────
  private readonly healthLabels = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  private readonly healthData   = [62, 68, 71, 65, 74, 78];

  // ── Urgency distribution data ──────────────────────────────────────────────
  private readonly urgencyLabels = ['L1', 'L2', 'L3', 'L4', 'L5'];
  private readonly urgencyData   = [32, 41, 28, 15, 8];
  private readonly urgencyColors = ['#52b788', '#52b788', '#f59e0b', '#f59e0b', '#ef4444'];

  constructor(public i18n: PalmI18nService) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.buildHealthChart();
    this.buildUrgencyChart();

    // Re-draw charts on language change (labels could be localised later)
    this.subs.add(this.i18n.lang$.subscribe(() => this.refreshCharts()));
  }

  t(key: string): string {
    return this.i18n.translate(key);
  }

  // ── Chart builders ─────────────────────────────────────────────────────────
  private buildHealthChart(): void {
    const ctx = this.healthChartRef.nativeElement.getContext('2d')!;
    this.healthChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.healthLabels,
        datasets: [
          {
            label: this.t('analytics.chart.healthTrend'),
            data: this.healthData,
            borderColor: '#2d6a4f',
            backgroundColor: 'rgba(45,106,79,0.12)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2d6a4f',
            pointRadius: 4,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: { color: '#9ca3af', font: { size: 11 } },
          },
          y: {
            min: 50,
            max: 90,
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: {
              color: '#9ca3af',
              font: { size: 11 },
              callback: (v) => v + '%',
            },
          },
        },
      },
    });
  }

  private buildUrgencyChart(): void {
    const ctx = this.urgencyChartRef.nativeElement.getContext('2d')!;
    this.urgencyChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.urgencyLabels,
        datasets: [
          {
            label: this.t('analytics.chart.urgencyDist'),
            data: this.urgencyData,
            backgroundColor: this.urgencyColors,
            borderRadius: 4,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#9ca3af', font: { size: 11 } },
          },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: { color: '#9ca3af', font: { size: 11 } },
          },
        },
      },
    });
  }

  private refreshCharts(): void {
    // Destroy and rebuild so axis labels re-render with current locale if needed
    this.healthChart?.destroy();
    this.urgencyChart?.destroy();
    this.buildHealthChart();
    this.buildUrgencyChart();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.healthChart?.destroy();
    this.urgencyChart?.destroy();
  }
}
