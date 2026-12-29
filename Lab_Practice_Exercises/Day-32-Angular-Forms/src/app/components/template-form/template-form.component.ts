import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentRegistration } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="card">
      <h2>Student Registration &mdash; Template-Driven Form (<code>FormsModule</code>)</h2>
      <p class="sub">Validation rules declared directly in HTML using <code>required</code>, <code>minlength</code>, <code>email</code>, <code>pattern</code>, <code>min</code>, and <code>max</code>.</p>

      <form #studentForm="ngForm" (ngSubmit)="onSubmit(studentForm)" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="tdName">Full Name *</label>
            <input
              id="tdName"
              name="name"
              [(ngModel)]="model.name"
              #name="ngModel"
              required
              minlength="3"
              placeholder="e.g., Aarav Sharma"
            />
            @if (name.invalid && (name.touched || studentForm.submitted)) {
              @if (name.errors?.['required']) {
                <span class="err">Name is required.</span>
              }
              @if (name.errors?.['minlength']) {
                <span class="err">Name must be at least 3 characters.</span>
              }
            }
          </div>

          <div class="field">
            <label for="tdRoll">Roll Number * (e.g., CS202401)</label>
            <input
              id="tdRoll"
              name="rollNumber"
              [(ngModel)]="model.rollNumber"
              #roll="ngModel"
              required
              pattern="^[A-Z]{2}\\d{6}$"
              placeholder="CS202401"
            />
            @if (roll.invalid && (roll.touched || studentForm.submitted)) {
              @if (roll.errors?.['required']) {
                <span class="err">Roll number is required.</span>
              }
              @if (roll.errors?.['pattern']) {
                <span class="err">Format: 2 uppercase letters + 6 digits (e.g., CS202401).</span>
              }
            }
          </div>

          <div class="field">
            <label for="tdEmail">Email *</label>
            <input
              id="tdEmail"
              name="email"
              type="email"
              [(ngModel)]="model.email"
              #email="ngModel"
              required
              email
              placeholder="student@example.edu"
            />
            @if (email.invalid && (email.touched || studentForm.submitted)) {
              @if (email.errors?.['required']) {
                <span class="err">Email is required.</span>
              }
              @if (email.errors?.['email']) {
                <span class="err">Enter a valid email address.</span>
              }
            }
          </div>

          <div class="field">
            <label for="tdPhone">Phone (10 digits) *</label>
            <input
              id="tdPhone"
              name="phone"
              [(ngModel)]="model.phone"
              #phone="ngModel"
              required
              pattern="^[0-9]{10}$"
              placeholder="9876543210"
            />
            @if (phone.invalid && (phone.touched || studentForm.submitted)) {
              @if (phone.errors?.['required']) {
                <span class="err">Phone number is required.</span>
              }
              @if (phone.errors?.['pattern']) {
                <span class="err">Phone number must be exactly 10 digits.</span>
              }
            }
          </div>

          <div class="field">
            <label for="tdDept">Department *</label>
            <select
              id="tdDept"
              name="department"
              [(ngModel)]="model.department"
              #dept="ngModel"
              required
            >
              <option value="">-- Select Department --</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
            </select>
            @if (dept.invalid && (dept.touched || studentForm.submitted)) {
              <span class="err">Department is required.</span>
            }
          </div>

          <div class="field">
            <label for="tdMarks">Marks (0&ndash;100) *</label>
            <input
              id="tdMarks"
              name="marks"
              type="number"
              [(ngModel)]="model.marks"
              #marks="ngModel"
              required
              min="0"
              max="100"
            />
            @if (marks.invalid && (marks.touched || studentForm.submitted)) {
              @if (marks.errors?.['required']) {
                <span class="err">Marks are required.</span>
              }
              @if (marks.errors?.['min'] || marks.errors?.['max']) {
                <span class="err">Marks must be between 0 and 100.</span>
              }
            }
          </div>
        </div>

        <div class="btn-row">
          <button type="submit" [disabled]="submitting">
            {{ submitting ? 'Submitting...' : 'Submit Registration' }}
          </button>
          <button type="button" class="secondary" (click)="reset(studentForm)">Reset</button>
        </div>
      </form>

      @if (successMsg) {
        <div class="alert-success">{{ successMsg }}</div>
      }
      @if (errorMsg) {
        <div class="alert-error">{{ errorMsg }}</div>
      }
    </section>
  `,
  styles: [`
    h2 { margin-top: 0; font-size: 1.2rem; }
    .sub { color: #64748b; margin-top: -0.3rem; margin-bottom: 1rem; font-size: 0.92rem; }
  `]
})
export class TemplateFormComponent {
  private readonly api = inject(StudentApiService);

  model: StudentRegistration = {
    name: '',
    rollNumber: '',
    email: '',
    phone: '',
    department: '',
    marks: 80
  };

  submitting = false;
  successMsg = '';
  errorMsg = '';

  onSubmit(form: NgForm): void {
    this.successMsg = '';
    this.errorMsg = '';

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.api.registerStudent({ ...this.model }).subscribe({
      next: () => {
        this.submitting = false;
        this.successMsg = `Registered ${this.model.name} (${this.model.rollNumber}) via REST API!`;
        this.reset(form);
      },
      error: (err: Error) => {
        this.submitting = false;
        this.errorMsg = err.message;
      }
    });
  }

  reset(form: NgForm): void {
    form.resetForm({ name: '', rollNumber: '', email: '', phone: '', department: '', marks: 80 });
    this.model = { name: '', rollNumber: '', email: '', phone: '', department: '', marks: 80 };
  }
}
