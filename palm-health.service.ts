import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';  // ← uncomment when wiring .NET API

// ─── Typed payload ────────────────────────────────────────────────────────────
export interface PalmHealthData {
  // Step 1 — Physical Growth
  Age: number;
  Height: number;
  Trunk_Diam: number;
  PhenologicalStage: number;
  // Step 2 — Environmental Factors
  Moisture: number;
  Salinity: number;
  pH: number;
  IrrigationVolLH: number;
  Irrigation_Uniformity: number;
  Root_Zone_Variance: number;
  // Step 3 — Health & Visuals
  Leaf_Color: 'Green' | 'Yellow' | 'Brown';
  Fronds_Count: number;
  FrondHealthRatio: number;
  Canopy_Temp_Delta: number;
  UrgencyLevel: 1 | 2 | 3 | 4 | 5;
}

// ─── Service ──────────────────────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class PalmHealthService {

  // constructor(private http: HttpClient) {}   // ← inject when ready

  /**
   * Submits the 15-feature palm health payload.
   * Currently logs to console — replace body with HttpClient POST for .NET backend.
   *
   * @example
   *   // Backend integration (uncomment):
   *   return this.http.post<{ predictionId: string }>('/api/palm/analyze', data);
   */
  analyzePalm(data: PalmHealthData): void {
    console.groupCollapsed('🌴 PalmCare — analyzePalm() payload');
    console.log(JSON.stringify(data, null, 2));
    console.groupEnd();
  }
}
