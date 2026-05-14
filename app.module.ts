import { NgModule }             from '@angular/core';
import { BrowserModule }        from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule }  from '@angular/forms';
import { HttpClientModule }     from '@angular/common/http';
import { AppRoutingModule }     from './app-routing.module';
import { MatStepperModule }         from '@angular/material/stepper';
import { MatCardModule }            from '@angular/material/card';
import { MatFormFieldModule }       from '@angular/material/form-field';
import { MatInputModule }           from '@angular/material/input';
import { MatSelectModule }          from '@angular/material/select';
import { MatButtonModule }          from '@angular/material/button';
import { MatIconModule }            from '@angular/material/icon';
import { MatTableModule }           from '@angular/material/table';
import { MatSlideToggleModule }     from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRippleModule }          from '@angular/material/core';
import { AppComponent }              from './app.component';
import { TranslatePipe }             from './translate.pipe';
import { PalmHealthCheckComponent }  from './palm-health-check/palm-health-check.component';
import { AnalyticsComponent }        from './analytics/analytics.component';
import { HistoryComponent }          from './history/history.component';
import { SettingsComponent }         from './settings/settings.component';

const MATERIAL = [
  MatStepperModule, MatCardModule, MatFormFieldModule, MatInputModule,
  MatSelectModule, MatButtonModule, MatIconModule, MatTableModule,
  MatSlideToggleModule, MatProgressSpinnerModule, MatRippleModule,
];

@NgModule({
  declarations: [
    AppComponent, TranslatePipe,
    PalmHealthCheckComponent, AnalyticsComponent, HistoryComponent, SettingsComponent,
  ],
  imports: [
    BrowserModule, BrowserAnimationsModule, ReactiveFormsModule,
    HttpClientModule, AppRoutingModule, ...MATERIAL,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

/*
 * SETUP:
 * 1. ng add @angular/material
 * 2. npm install chart.js
 * 3. npm install -D tailwindcss && npx tailwindcss init
 * 4. angular.json styles: "@angular/material/prebuilt-themes/indigo-pink.css"
 * 5. styles.scss: @tailwind base; @tailwind components; @tailwind utilities;
 *    html, body { height:100%; margin:0; font-family: Roboto, sans-serif; }
 */
