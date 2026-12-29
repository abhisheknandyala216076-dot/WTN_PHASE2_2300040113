import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  template: `
    <section class="card">
      <h2>Student Registration &mdash; Reactive Form (<code>ReactiveFormsModule</code>)</h2>
      <p class="sub">Built programmatically with <code>FormBuilder</code> and explicit <code>Validators</code>.</p>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="rfName">Full Name *</label>
            <input id="rfName" formControlName="name" placeholder="e.g., Priya Nair" />
            @if (f.name.invalid && f.name.touched) {
              @if (f.name.errors?.['required']) {
                <span class="err">Name is required.</span>
              }
              @if (f.name.errors?.['minlength']) {
                <span class="err">Name must be at least 3 characters.</span>
              }
            }
          </div>

          <div class="field">
            <label for="rfRoll">Roll Number * (e.g., EC202402)</label>
            <input id="rfRoll" formControlName="rollNumber" placeholder="EC202402" />
            @if (f.rollNumber.invalid && f.rollNumber.touched) {
              @if (f.rollNumber.errors?.['required']) {
                <span class="err">Roll number is required.</span>
              }
              @if (f.rollNumber.errors?.['pattern']) {
                <span class="err">Format: 2 uppercase letters + 6 digits (e.g., EC202402).</span>
              }
            }
          </div>

          <div class="field">
            <label for="rfEmail">Email *</label>
            <input id="rfEmail" type="email" formControlName="email" placeholder="priya@example.edu" />
            @if (f.email.invalid && f.email.touched) {
              @if (f.email.errors?.['required']) {
                <span class="err">Email is required.</span>
              }
              @if (f.email.errors?.['email']) {
                <span class="err">Enter a valid email address.</span>
              }
            }
          </div>

          <div class="field">
            <label for="rfPhone">Phone (10 digits) *</label>
            <input id="rfPhone" formControlName="phone" placeholder="9876543210" />
            @if (f.phone.invalid && f.phone.touched) {
              @if (f.phone.errors?.['required']) {
                <span class="err">Phone number is required.</span>
              }
              @if (f.phone.errors?.['pattern']) {
                <span class="err">Phone number must be exactly 10 digits.</span>
              }
            }
          </div>

          <div class="field">
            <label for="rfDept">Department *</label>
            <select id="rfDept" formControlName="department">
              <option value="">-- Select Department --</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
            </select>
            @if (f.department.invalid && f.department.touched) {
              <span class="err">Department is required.</span>
            }
          </div>

          <div class="field">
            <label for="rfMarks">Marks (0&ndash;100) *</label>
            <input id="rfMarks" type="number" formControlName="marks" />
            @if (f.marks.invalid && f.marks.touched) {
              @if (f.marks.errors?.['required']) {
                <span class="err">Marks are required.</span>
              }
              @if (f.marks.errors?.['min'] || f.marks.errors?.['max']) {
                <span class="err">Marks must be between 0 and 100.</span>
              }
            }
          </div>
        </div>

        <div class="btn-row">
          <button type="submit" [disabled]="form.invalid || submitting">
            {{ submitting ? 'Submitting...' : 'Submit Registration' }}
          </button>
          <button type="button" class="secondary" (click)="reset()">Reset</button>
        </div>
      </form>

      @if (successMsg) {
        <div class="alert-success">{{ successMsg }}</div>
      }
      @if (errorMsg) {
        <div class="alert-error">{{ errorMsg }}</div>
      }

      <details class="debug-box">
        <summary>Live Form State (status: <strong>{{ form.status }}</strong>)</summary>
        <pre>{{ form.getRawValue() | json }}</pre>
      </details>
    </section>
  `,
  styles: [`
    h2 { margin-top: 0; font-size: 1.2rem; }
    .sub { color: #64748b; margin-top: -0.3rem; margin-bottom: 1rem; font-size: 0.92rem; }
    .debug-box {
      margin-top: 1.25rem;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 0.65rem 0.9rem;
    }
    pre { margin: 0.5rem 0 0; font-size: 0.85rem; }
  `]
})
export class ReactiveFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(StudentApiService);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    rollNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{2}\d{6}$/)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    department: ['', [Validators.required]],
    marks: [80, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  submitting = false;
  successMsg = '';
  errorMsg = '';

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    this.successMsg = '';
    this.errorMsg = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    this.submitting = true;
    this.api.registerStudent(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.successMsg = `Registered ${payload.name} (${payload.rollNumber}) via REST API!`;
        this.reset();
      },
      error: (err: Error) => {
        this.submitting = false;
        this.errorMsg = err.message;
      }
    });
  }

  reset(): void {
    this.form.reset({
      name: '',
      rollNumber: '',
      email: '',
      phone: '',
      department: '',
      marks: 80
    });
  }
}
