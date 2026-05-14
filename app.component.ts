import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { PalmI18nService, AppLang } from './palm-i18n.service';

interface NavItem {
  icon: string;
  labelKey: string;
  route: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy {
  activeRoute = '/analytics';
  dir: 'ltr' | 'rtl' = 'ltr';

  readonly navItems: NavItem[] = [
    { icon: 'monitor_heart', labelKey: 'nav.healthCheck', route: '/health-check' },
    { icon: 'insights',      labelKey: 'nav.analytics',  route: '/analytics'    },
    { icon: 'history',       labelKey: 'nav.history',    route: '/history'       },
    { icon: 'settings',      labelKey: 'nav.settings',   route: '/settings'     },
  ];

  private subs = new Subscription();

  constructor(
    private router: Router,
    public i18n: PalmI18nService
  ) {}

  ngOnInit(): void {
    // Track active route for sidebar highlight
    this.subs.add(
      this.router.events
        .pipe(filter(e => e instanceof NavigationEnd))
        .subscribe((e: any) => (this.activeRoute = e.urlAfterRedirects))
    );

    // Mirror RTL direction on the host element
    this.subs.add(
      this.i18n.dir$.subscribe(d => (this.dir = d))
    );
  }

  isActive(route: string): boolean {
    return this.activeRoute.startsWith(route);
  }

  navigate(route: string): void {
    this.router.navigateByUrl(route);
  }

  t(key: string): string {
    return this.i18n.translate(key);
  }

  switchLang(lang: AppLang): void {
    this.i18n.setLang(lang);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
