import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subscription, combineLatest } from 'rxjs';
import { startWith, debounceTime } from 'rxjs/operators';
import { PalmI18nService } from '../palm-i18n.service';

// ── Types ──────────────────────────────────────────────────────────────────────
export type LeafColor = 'Green' | 'Yellow' | 'Brown';
export type HealthStatus = 'healthy' | 'warning' | 'critical';

export interface PalmRecord {
  id: number;
  date: string;
  age: number;
  leafColor: LeafColor;
  healthRatio: number;
  urgency: 1 | 2 | 3 | 4 | 5;
  status: HealthStatus;
  phenologicalStage: number;
}

// ── Mock data (replace with HttpClient call to .NET API) ────────────────────
const MOCK_RECORDS: PalmRecord[] = [
  { id: 1,  date: '2025-05-10', age: 7,  leafColor: 'Green',  healthRatio: 82.5, urgency: 2, status: 'healthy',  phenologicalStage: 3 },
  { id: 2,  date: '2025-05-08', age: 12, leafColor: 'Yellow', healthRatio: 61.0, urgency: 3, status: 'warning',  phenologicalStage: 5 },
  { id: 3,  date: '2025-05-05', age: 3,  leafColor: 'Green',  healthRatio: 91.3, urgency: 1, status: 'healthy',  phenologicalStage: 2 },
  { id: 4,  date: '2025-05-02', age: 18, leafColor: 'Brown',  healthRatio: 34.7, urgency: 5, status: 'critical', phenologicalStage: 6 },
  { id: 5,  date: '2025-04-28', age: 9,  leafColor: 'Yellow', healthRatio: 55.2, urgency: 3, status: 'warning',  phenologicalStage: 4 },
  { id: 6,  date: '2025-04-24', age: 5,  leafColor: 'Green',  healthRatio: 88.1, urgency: 2, status: 'healthy',  phenologicalStage: 3 },
  { id: 7,  date: '2025-04-20', age: 14, leafColor: 'Brown',  healthRatio: 28.9, urgency: 5, status: 'critical', phenologicalStage: 6 },
  { id: 8,  date: '2025-04-15', age: 6,  leafColor: 'Green',  healthRatio: 79.4, urgency: 2, status: 'healthy',  phenologicalStage: 3 },
  { id: 9,  date: '2025-04-10', age: 10, leafColor: 'Yellow', healthRatio: 47.8, urgency: 4, status: 'warning',  phenologicalStage: 5 },
  { id: 10, date: '2025-04-05', age: 4,  leafColor: 'Green',  healthRatio: 94.1, urgency: 1, status: 'healthy',  phenologicalStage: 2 },
  { id: 11, date: '2025-03-30', age: 22, leafColor: 'Brown',  healthRatio: 21.6, urgency: 5, status: 'critical', phenologicalStage: 6 },
  { id: 12, date: '2025-03-25', age: 8,  leafColor: 'Green',  healthRatio: 76.2, urgency: 2, status: 'healthy',  phenologicalStage: 3 },
];

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss'],
})
export class HistoryComponent implements OnInit, OnDestroy {

  // ── Controls ───────────────────────────────────────────────────────────────
  searchCtrl = new FormControl('');
  urgencyCtrl = new FormControl('');

  // ── State ──────────────────────────────────────────────────────────────────
  filtered: PalmRecord[] = [];
  sortColumn: keyof PalmRecord = 'date';
  sortAsc = false;

  readonly urgencyOptions = [1, 2, 3, 4, 5];

  readonly displayedColumns = [
    'date', 'age', 'leafColor', 'healthRatio', 'urgency', 'status', 'actions',
  ];

  private subs = new Subscription();

  constructor(public i18n: PalmI18nService) {}

  ngOnInit(): void {
    // React to search or urgency filter changes
    this.subs.add(
      combineLatest([
        this.searchCtrl.valueChanges.pipe(startWith(''), debounceTime(200)),
        this.urgencyCtrl.valueChanges.pipe(startWith('')),
        this.i18n.lang$,
      ]).subscribe(() => this.applyFilters())
    );
    this.applyFilters();
  }

  t(key: string): string {
    return this.i18n.translate(key);
  }

  // ── Filtering & sorting ────────────────────────────────────────────────────
  applyFilters(): void {
    const s = (this.searchCtrl.value ?? '').toLowerCase();
    const u = this.urgencyCtrl.value;

    this.filtered = MOCK_RECORDS.filter(r => {
      const colorLabel = this.t('color.' + r.leafColor).toLowerCase();
      const statusLabel = this.t('status.' + r.status).toLowerCase();
      const matchSearch =
        !s ||
        r.date.includes(s) ||
        String(r.age).includes(s) ||
        colorLabel.includes(s) ||
        statusLabel.includes(s);
      const matchUrgency = !u || r.urgency === +u;
      return matchSearch && matchUrgency;
    });

    this.sort();
  }

  sortBy(col: keyof PalmRecord): void {
    if (this.sortColumn === col) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortColumn = col;
      this.sortAsc = true;
    }
    this.sort();
  }

  private sort(): void {
    const dir = this.sortAsc ? 1 : -1;
    this.filtered = [...this.filtered].sort((a, b) => {
      const av = a[this.sortColumn];
      const bv = b[this.sortColumn];
      return av < bv ? -dir : av > bv ? dir : 0;
    });
  }

  // ── Badge helpers ─────────────────────────────────────────────────────────
  colorClass(r: PalmRecord): string {
    return { Green: 'chip-green', Yellow: 'chip-yellow', Brown: 'chip-brown' }[r.leafColor];
  }

  statusClass(r: PalmRecord): string {
    return {
      healthy: 'chip-green',
      warning: 'chip-yellow',
      critical: 'chip-red',
    }[r.status];
  }

  urgencyClass(r: PalmRecord): string {
    if (r.urgency <= 2) return 'chip-green';
    if (r.urgency === 3) return 'chip-yellow';
    return 'chip-red';
  }

  sortIcon(col: keyof PalmRecord): string {
    if (this.sortColumn !== col) return 'unfold_more';
    return this.sortAsc ? 'expand_less' : 'expand_more';
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
