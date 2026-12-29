import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Student } from '../../models/student.model';

export interface StudentDialogData {
  mode: 'add' | 'edit';
  student?: Student;
}

@Component({
  selector: 'app-student-form-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'add' ? 'Add New Student' : 'Edit Student #' + data.student?.id }}</h2>

    <form [formGroup]="form" (ngSubmit)="save()">
      <mat-dialog-content class="dialog-content">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Full Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g., Aarav Sharma" />
          @if (form.controls.name.hasError('required')) {
            <mat-error>Name is required</mat-error>
          }
          @if (form.controls.name.hasError('minlength')) {
            <mat-error>Minimum 3 characters required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Roll Number</mat-label>
          <input matInput formControlName="rollNumber" placeholder="CS202401" />
          @if (form.controls.rollNumber.hasError('required')) {
            <mat-error>Roll number is required</mat-error>
          }
          @if (form.controls.rollNumber.hasError('pattern')) {
            <mat-error>Format: 2 uppercase letters + 6 digits (e.g., CS202401)</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" placeholder="student@example.edu" />
          @if (form.controls.email.hasError('required')) {
            <mat-error>Email is required</mat-error>
          }
          @if (form.controls.email.hasError('email')) {
            <mat-error>Enter a valid email address</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Department</mat-label>
          <mat-select formControlName="department">
            @for (dept of departments; track dept) {
              <mat-option [value]="dept">{{ dept }}</mat-option>
            }
          </mat-select>
          @if (form.controls.department.hasError('required')) {
            <mat-error>Department is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Marks (0&ndash;100)</mat-label>
          <input matInput type="number" formControlName="marks" />
          @if (form.controls.marks.hasError('required')) {
            <mat-error>Marks are required</mat-error>
          }
          @if (form.controls.marks.hasError('min') || form.controls.marks.hasError('max')) {
            <mat-error>Marks must be between 0 and 100</mat-error>
          }
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" mat-dialog-close>Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
          {{ data.mode === 'add' ? 'Create' : 'Update' }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [`
    .dialog-content {
      display: grid;
      gap: 0.35rem;
      min-width: 340px;
      padding-top: 0.5rem;
    }
  `]
})
export class StudentFormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<StudentFormDialogComponent>);
  public readonly data = inject<StudentDialogData>(MAT_DIALOG_DATA);

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'AI & DS'];

  form = this.fb.nonNullable.group({
    name: [this.data.student?.name ?? '', [Validators.required, Validators.minLength(3)]],
    rollNumber: [
      this.data.student?.rollNumber ?? '',
      [Validators.required, Validators.pattern(/^[A-Z]{2}\d{6}$/)]
    ],
    email: [this.data.student?.email ?? '', [Validators.required, Validators.email]],
    department: [this.data.student?.department ?? 'CSE', [Validators.required]],
    marks: [this.data.student?.marks ?? 75, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const result: Student = {
      ...(this.data.student?.id !== undefined ? { id: this.data.student.id } : {}),
      ...this.form.getRawValue()
    };
    this.dialogRef.close(result);
  }
}
