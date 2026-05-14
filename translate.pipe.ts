import { Pipe, PipeTransform, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { PalmI18nService } from './palm-i18n.service';

/**
 * Usage in templates:  {{ 'analytics.title' | translate }}
 * Automatically re-evaluates whenever the language changes.
 */
@Pipe({ name: 'translate', pure: false })
export class TranslatePipe implements PipeTransform, OnDestroy {
  private sub: Subscription;

  constructor(
    private i18n: PalmI18nService,
    private cd: ChangeDetectorRef
  ) {
    // Re-render the view on every language switch
    this.sub = this.i18n.lang$.subscribe(() => this.cd.markForCheck());
  }

  transform(key: string): string {
    return this.i18n.translate(key);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
