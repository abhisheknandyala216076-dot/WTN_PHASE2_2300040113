import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <a routerLink="/students" class="back-link">&larr; Back to Students</a>

      @if (loading) {
        <div class="state-loading">Loading student #{{ studentId }}...</div>
      } @else if (errorMessage) {
        <div class="state-error">
          <strong>Error:</strong> {{ errorMessage }}
        </div>
      } @else if (student) {
        <h2>{{ student.name }}</h2>
        <div class="details">
          <div><strong>ID:</strong> {{ student.id }}</div>
          <div><strong>Email:</strong> {{ student.email }}</div>
          <div><strong>Department:</strong> {{ student.department }}</div>
          <div><strong>Marks:</strong> {{ student.marks }}/100</div>
        </div>
      }
    </section>
  `,
  styles: [`
    .back-link {
      display: inline-block;
      margin-bottom: 1rem;
      color: #4f46e5;
      text-decoration: none;
      font-weight: 600;
    }
    h2 { margin: 0 0 1rem; }
    .details { display: grid; gap: 0.6rem; font-size: 1rem; }
  `]
})
export class StudentDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  studentId = 0;
  student: Student | null = null;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const parsedId = Number(idParam);

    if (!idParam || Number.isNaN(parsedId)) {
      this.errorMessage = 'Invalid student ID in URL.';
      return;
    }

    this.studentId = parsedId;
    this.loading = true;
    this.studentService.getStudentById(parsedId).subscribe({
      next: (data) => {
        this.student = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }
}
