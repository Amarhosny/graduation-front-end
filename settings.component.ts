import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { PalmI18nService, AppLang } from '../palm-i18n.service';

type Theme = 'light' | 'dark' | 'system';

interface NotifToggle { key: string; on: boolean; }

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent implements OnInit, OnDestroy {

  currentLang: AppLang = 'en';
  currentTheme: Theme = 'light';

  notifications: NotifToggle[] = [
    { key: 'settings.notif.critical', on: true  },
    { key: 'settings.notif.weekly',   on: true  },
    { key: 'settings.notif.email',    on: false },
  ];

  exportStatus: string | null = null;

  private subs = new Subscription();

  constructor(public i18n: PalmI18nService) {}

  ngOnInit(): void {
    this.subs.add(
      this.i18n.lang$.subscribe(l => (this.currentLang = l))
    );
  }

  t(key: string): string {
    return this.i18n.translate(key);
  }

  // ── Language ───────────────────────────────────────────────────────────────
  setLang(lang: AppLang): void {
    this.i18n.setLang(lang);
  }

  // ── Theme ──────────────────────────────────────────────────────────────────
  setTheme(theme: Theme): void {
    this.currentTheme = theme;
    // Hook into a ThemeService here when building full dark mode
    console.log('[PalmCare] Theme set to:', theme);
  }

  // ── Notifications ──────────────────────────────────────────────────────────
  toggleNotif(n: NotifToggle): void {
    n.on = !n.on;
  }

  // ── Export ─────────────────────────────────────────────────────────────────
  exportData(format: 'csv' | 'pdf'): void {
    this.exportStatus = `Preparing ${format.toUpperCase()} export…`;
    setTimeout(() => {
      // Stub: generate a real file via a service method later
      const blob = new Blob(['id,date,healthRatio\n1,2025-05-10,82.5'], {
        type: format === 'csv' ? 'text/csv' : 'application/pdf',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `palm-history.${format}`;
      a.click();
      URL.revokeObjectURL(url);
      this.exportStatus = null;
    }, 800);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
