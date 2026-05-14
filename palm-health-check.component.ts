import { Component, OnInit, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';
import { PalmHealthService, PalmHealthData } from './palm-health.service';

@Component({
  selector: 'app-palm-health-check',
  templateUrl: './palm-health-check.component.html',
  styleUrls: ['./palm-health-check.component.scss'],
})
export class PalmHealthCheckComponent implements OnInit {
  @ViewChild('stepper') stepper!: MatStepper;

  // ── Forms ───────────────────────────────────────────────────────────────────
  physicalForm!: FormGroup;     // Step 1 — Physical Growth
  environmentForm!: FormGroup;  // Step 2 — Environmental Factors
  healthForm!: FormGroup;       // Step 3 — Health & Visuals

  // ── Static options ──────────────────────────────────────────────────────────
  readonly leafColorOptions: Array<'Green' | 'Yellow' | 'Brown'> = [
    'Green',
    'Yellow',
    'Brown',
  ];

  isSubmitSuccess = false;

  constructor(
    private fb: FormBuilder,
    private palmService: PalmHealthService
  ) {}

  // ── Lifecycle ───────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.buildForms();
  }

  // ── Form construction ───────────────────────────────────────────────────────
  private buildForms(): void {

    // Step 1 — Physical Growth
    // ──────────────────────────────────────────────────────────────────────────
    this.physicalForm = this.fb.group({
      Age: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      Height: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      Trunk_Diam: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      PhenologicalStage: [
        null,
        [Validators.required, Validators.min(0)],
      ],
    });

    // Step 2 — Environmental Factors
    // ──────────────────────────────────────────────────────────────────────────
    this.environmentForm = this.fb.group({
      Moisture: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      Salinity: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      pH: [
        null,
        // pH is a strict 0–14 range
        [Validators.required, Validators.min(0), Validators.max(14)],
      ],
      IrrigationVolLH: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      Irrigation_Uniformity: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      Root_Zone_Variance: [
        null,
        [Validators.required, Validators.min(0)],
      ],
    });

    // Step 3 — Health & Visuals
    // ──────────────────────────────────────────────────────────────────────────
    this.healthForm = this.fb.group({
      Leaf_Color: [null, Validators.required],
      Fronds_Count: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      FrondHealthRatio: [
        null,
        // Percentage: strict 0–100 range
        [Validators.required, Validators.min(0), Validators.max(100)],
      ],
      Canopy_Temp_Delta: [
        null,
        [Validators.required, Validators.min(0)],
      ],
      UrgencyLevel: [
        null,
        // Ordinal 1–5
        [Validators.required, Validators.min(1), Validators.max(5)],
      ],
    });
  }

  // ── Helpers ─────────────────────────────────────────────────────────────────

  /** Shorthand to grab a control from a given form group */
  ctrl(form: FormGroup, name: string): AbstractControl {
    return form.get(name)!;
  }

  /** Returns true when a field should display its error messages */
  isInvalid(form: FormGroup, name: string): boolean {
    const c = this.ctrl(form, name);
    return c.invalid && c.touched;
  }

  /** Touch all controls in a group so mat-error messages become visible */
  private markGroupTouched(form: FormGroup): void {
    Object.values(form.controls).forEach((c) => c.markAsTouched());
  }

  /** Called by each "Next" button — validates before advancing the stepper */
  tryNext(form: FormGroup): void {
    if (form.valid) {
      this.stepper.next();
    } else {
      this.markGroupTouched(form);
    }
  }

  // ── Computed state ───────────────────────────────────────────────────────────

  /** The final Submit button is gated on all three step-forms being valid */
  get isEntireFormValid(): boolean {
    return (
      this.physicalForm.valid &&
      this.environmentForm.valid &&
      this.healthForm.valid
    );
  }

  // ── Actions ──────────────────────────────────────────────────────────────────

  onSubmit(): void {
    if (!this.isEntireFormValid) {
      this.markGroupTouched(this.physicalForm);
      this.markGroupTouched(this.environmentForm);
      this.markGroupTouched(this.healthForm);
      return;
    }

    const payload: PalmHealthData = {
      ...this.physicalForm.value,
      ...this.environmentForm.value,
      ...this.healthForm.value,
    };

    this.palmService.analyzePalm(payload);
    this.isSubmitSuccess = true;
  }

  /** Reset the entire wizard back to step 1 */
  resetForm(): void {
    this.physicalForm.reset();
    this.environmentForm.reset();
    this.healthForm.reset();
    this.isSubmitSuccess = false;
    this.stepper.reset();
  }
}
