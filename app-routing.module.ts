import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PalmHealthCheckComponent } from './palm-health-check/palm-health-check.component';
import { AnalyticsComponent }       from './analytics/analytics.component';
import { HistoryComponent }         from './history/history.component';
import { SettingsComponent }        from './settings/settings.component';

const routes: Routes = [
  { path: '',             redirectTo: 'analytics', pathMatch: 'full' },
  { path: 'health-check', component: PalmHealthCheckComponent },
  { path: 'analytics',    component: AnalyticsComponent },
  { path: 'history',      component: HistoryComponent },
  { path: 'settings',     component: SettingsComponent },
  { path: '**',           redirectTo: 'analytics' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
