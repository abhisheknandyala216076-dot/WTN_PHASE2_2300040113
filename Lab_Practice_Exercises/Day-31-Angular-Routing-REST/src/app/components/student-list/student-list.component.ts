import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <div class="header">
        <h2>Students Directory</h2>
        <div class="actions">
          <button type="button" class="btn secondary" (click)="loadStudents()">Refresh</button>
          <a routerLink="/add-student" class="btn">+ Add Student</a>
        </div>
      </div>

      @if (loading) {
        <div class="state-loading">Loading students from REST API...</div>
      } @else if (errorMessage) {
        <div class="state-error">
          <strong>Error:</strong> {{ errorMessage }}
        </div>
      } @else if (students.length === 0) {
        <p class="empty">No students found in the database yet.</p>
      } @else {
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (s of students; track s.id) {
                <tr>
                  <td>{{ s.id }}</td>
                  <td>{{ s.name }}</td>
                  <td>{{ s.department }}</td>
                  <td>{{ s.marks }}</td>
                  <td class="row-actions">
                    <a class="btn secondary" [routerLink]="['/students', s.id]">View</a>
                    <button type="button" class="btn danger" (click)="deleteStudent(s.id)">Delete</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
  styles: [`
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    h2 { margin: 0; }
    .actions { display: flex; gap: 0.5rem; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 0.7rem; text-align: left; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; font-weight: 600; }
    .row-actions { display: flex; gap: 0.45rem; }
    .empty { color: #64748b; text-align: center; padding: 1.5rem 0; }
  `]
})
export class StudentListComponent implements OnInit {
  private readonly studentService = inject(StudentService);

  students: Student[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  deleteStudent(id?: number): void {
    if (id === undefined) return;
    this.errorMessage = '';

    this.studentService.deleteStudent(id).subscribe({
      next: () => this.loadStudents(),
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }
}
