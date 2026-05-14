import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// ── Supported languages ────────────────────────────────────────────────────────
export type AppLang = 'en' | 'ar';

// ── Translation dictionary ─────────────────────────────────────────────────────
const TRANSLATIONS: Record<AppLang, Record<string, string>> = {
  en: {
    // Branding
    'brand': 'PalmCare',
    'brand.sub': 'Health Monitor',
    // Navigation
    'nav.healthCheck': 'Health Check',
    'nav.analytics': 'Analytics',
    'nav.history': 'History',
    'nav.settings': 'Settings',
    // Analytics page
    'analytics.title': 'Analytics Overview',
    'analytics.subtitle': 'Performance metrics and health trends',
    'analytics.kpi.total': 'Total Analyses',
    'analytics.kpi.health': 'Avg Health Ratio',
    'analytics.kpi.alerts': 'Critical Alerts',
    'analytics.kpi.urgency': 'Avg Urgency',
    'analytics.kpi.thisWeek': 'this week',
    'analytics.chart.healthTrend': 'Health Ratio Trend',
    'analytics.chart.urgencyDist': 'Urgency Distribution',
    // History page
    'history.title': 'Analysis History',
    'history.subtitle': 'Past palm health check records',
    'history.search.placeholder': 'Search by date, color, or status...',
    'history.filter.all': 'All Urgency',
    'history.col.date': 'Date',
    'history.col.age': 'Age',
    'history.col.leafColor': 'Leaf Color',
    'history.col.healthRatio': 'Health %',
    'history.col.urgency': 'Urgency',
    'history.col.status': 'Status',
    'history.col.actions': '',
    'history.empty': 'No records found.',
    // Settings page
    'settings.title': 'Settings',
    'settings.subtitle': 'Customize your experience',
    'settings.lang.section': 'Language & Region',
    'settings.lang.desc': 'Choose your preferred interface language',
    'settings.lang.en': 'English',
    'settings.lang.ar': 'العربية',
    'settings.notif.section': 'Notifications',
    'settings.notif.desc': 'Alert settings for critical palm health events',
    'settings.notif.critical': 'Critical urgency alerts (level 5)',
    'settings.notif.weekly': 'Weekly summary report',
    'settings.notif.email': 'Email notifications',
    'settings.export.section': 'Data & Export',
    'settings.export.desc': 'Download your analysis history',
    'settings.export.csv': 'Export as CSV',
    'settings.export.pdf': 'Export as PDF',
    'settings.appearance.section': 'Appearance',
    'settings.appearance.theme': 'Theme preference',
    'settings.appearance.light': 'Light',
    'settings.appearance.dark': 'Dark',
    'settings.appearance.system': 'System',
    // Leaf colors
    'color.Green': 'Green',
    'color.Yellow': 'Yellow',
    'color.Brown': 'Brown',
    // Status
    'status.healthy': 'Healthy',
    'status.warning': 'Warning',
    'status.critical': 'Critical',
    // Badges
    'badge.live': 'Live Data',
    'badge.records': 'records',
  },

  ar: {
    // Branding
    'brand': 'بام كير',
    'brand.sub': 'مراقب الصحة',
    // Navigation
    'nav.healthCheck': 'فحص الصحة',
    'nav.analytics': 'التحليلات',
    'nav.history': 'السجل',
    'nav.settings': 'الإعدادات',
    // Analytics page
    'analytics.title': 'نظرة عامة على التحليلات',
    'analytics.subtitle': 'مقاييس الأداء واتجاهات الصحة',
    'analytics.kpi.total': 'إجمالي التحليلات',
    'analytics.kpi.health': 'متوسط نسبة الصحة',
    'analytics.kpi.alerts': 'تنبيهات حرجة',
    'analytics.kpi.urgency': 'متوسط الإلحاحية',
    'analytics.kpi.thisWeek': 'هذا الأسبوع',
    'analytics.chart.healthTrend': 'اتجاه نسبة الصحة',
    'analytics.chart.urgencyDist': 'توزيع مستوى الإلحاحية',
    // History page
    'history.title': 'سجل التحليلات',
    'history.subtitle': 'سجلات فحص صحة النخيل السابقة',
    'history.search.placeholder': 'البحث بالتاريخ أو اللون أو الحالة...',
    'history.filter.all': 'كل المستويات',
    'history.col.date': 'التاريخ',
    'history.col.age': 'العمر',
    'history.col.leafColor': 'لون الأوراق',
    'history.col.healthRatio': '% الصحة',
    'history.col.urgency': 'الإلحاحية',
    'history.col.status': 'الحالة',
    'history.col.actions': '',
    'history.empty': 'لا توجد سجلات.',
    // Settings page
    'settings.title': 'الإعدادات',
    'settings.subtitle': 'تخصيص تجربتك',
    'settings.lang.section': 'اللغة والمنطقة',
    'settings.lang.desc': 'اختر لغة الواجهة المفضلة لديك',
    'settings.lang.en': 'English',
    'settings.lang.ar': 'العربية',
    'settings.notif.section': 'الإشعارات',
    'settings.notif.desc': 'إعدادات التنبيه لأحداث صحة النخيل الحرجة',
    'settings.notif.critical': 'تنبيهات الإلحاح الحرج (المستوى 5)',
    'settings.notif.weekly': 'تقرير أسبوعي ملخص',
    'settings.notif.email': 'إشعارات البريد الإلكتروني',
    'settings.export.section': 'البيانات والتصدير',
    'settings.export.desc': 'تنزيل سجل التحليلات الخاص بك',
    'settings.export.csv': 'تصدير كـ CSV',
    'settings.export.pdf': 'تصدير كـ PDF',
    'settings.appearance.section': 'المظهر',
    'settings.appearance.theme': 'تفضيل السمة',
    'settings.appearance.light': 'فاتح',
    'settings.appearance.dark': 'داكن',
    'settings.appearance.system': 'النظام',
    // Leaf colors
    'color.Green': 'أخضر',
    'color.Yellow': 'أصفر',
    'color.Brown': 'بني',
    // Status
    'status.healthy': 'صحي',
    'status.warning': 'تحذير',
    'status.critical': 'حرج',
    // Badges
    'badge.live': 'بيانات مباشرة',
    'badge.records': 'سجل',
  },
};

// ── Service ────────────────────────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class PalmI18nService {

  private _lang$ = new BehaviorSubject<AppLang>('en');

  /** Emits the current language code */
  readonly lang$: Observable<AppLang> = this._lang$.asObservable();

  /** Emits `true` when the active language is RTL */
  readonly isRtl$: Observable<boolean> = this._lang$.pipe(map(l => l === 'ar'));

  /** Emits the dir attribute value ('ltr' | 'rtl') */
  readonly dir$: Observable<'ltr' | 'rtl'> = this._lang$.pipe(
    map(l => (l === 'ar' ? 'rtl' : 'ltr'))
  );

  /** Current language snapshot (use lang$ for reactive bindings) */
  get currentLang(): AppLang {
    return this._lang$.value;
  }

  /** Switch the active language and update the document direction */
  setLang(lang: AppLang): void {
    this._lang$.next(lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }

  /**
   * Translate a key synchronously.
   * Falls back to the English string, then the key itself.
   */
  translate(key: string): string {
    const dict = TRANSLATIONS[this._lang$.value];
    return dict[key] ?? TRANSLATIONS['en'][key] ?? key;
  }
}
