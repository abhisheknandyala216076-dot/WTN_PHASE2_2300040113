import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="grid">
      <section class="card">
        <h2>{{ editingId !== null ? 'Edit Student #' + editingId : 'Add Student' }}</h2>
        <form class="form" (ngSubmit)="saveStudent()">
          <label>
            Name
            <input name="name" [(ngModel)]="form.name" placeholder="Student name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" [(ngModel)]="form.email" placeholder="student@example.edu" required />
          </label>
          <label>
            Department
            <select name="department" [(ngModel)]="form.department">
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
            </select>
          </label>
          <label>
            Marks (0&ndash;100)
            <input name="marks" type="number" min="0" max="100" [(ngModel)]="form.marks" required />
          </label>
          <div class="btn-row">
            <button type="submit">{{ editingId !== null ? 'Update Student' : 'Add Student' }}</button>
            @if (editingId !== null) {
              <button type="button" class="secondary" (click)="resetForm()">Cancel</button>
            }
          </div>
        </form>
      </section>

      <section class="card">
        <div class="list-header">
          <h2>Students (from <code>StudentService</code>)</h2>
          <div class="lookup">
            <input
              type="number"
              [(ngModel)]="lookupId"
              placeholder="Find ID"
              class="lookup-input"
            />
            <button type="button" class="secondary" (click)="findById()">Lookup</button>
          </div>
        </div>

        @if (feedback) {
          <div class="feedback">{{ feedback }}</div>
        }

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Dept</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (student of students; track student.id) {
                <tr>
                  <td>{{ student.id }}</td>
                  <td>{{ student.name }}</td>
                  <td>{{ student.email }}</td>
                  <td>{{ student.department }}</td>
                  <td>{{ student.marks }}</td>
                  <td class="actions">
                    <button type="button" class="secondary" (click)="startEdit(student)">Edit</button>
                    <button type="button" class="danger" (click)="removeStudent(student.id)">Delete</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .grid {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 1.25rem;
      align-items: start;
    }
    @media (max-width: 820px) {
      .grid { grid-template-columns: 1fr; }
    }
    h2 { margin-top: 0; font-size: 1.1rem; }
    .form { display: grid; gap: 0.75rem; }
    label { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.9rem; font-weight: 600; }
    .btn-row { display: flex; gap: 0.5rem; margin-top: 0.25rem; }
    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }
    .lookup { display: flex; gap: 0.4rem; }
    .lookup-input { width: 100px; }
    .feedback {
      background: #dbeafe;
      color: #1e40af;
      padding: 0.55rem 0.8rem;
      border-radius: 6px;
      margin-bottom: 0.75rem;
      font-size: 0.9rem;
    }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 0.65rem 0.5rem; text-align: left; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; font-weight: 600; }
    .actions { display: flex; gap: 0.4rem; }
  `]
})
export class StudentComponent implements OnInit {
  // Modern Angular DI using inject() (see README for comparison with constructor injection)
  private readonly studentService = inject(StudentService);

  students: Student[] = [];
  editingId: number | null = null;
  lookupId: number | null = null;
  feedback = '';

  form: Omit<Student, 'id'> = {
    name: '',
    email: '',
    department: 'CSE',
    marks: 75
  };

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  saveStudent(): void {
    if (!this.form.name.trim() || !this.form.email.trim()) {
      this.feedback = 'Name and email are required.';
      return;
    }

    if (this.editingId !== null) {
      this.studentService.updateStudent(this.editingId, { ...this.form });
      this.feedback = `Updated student #${this.editingId} via StudentService.updateStudent().`;
    } else {
      const created = this.studentService.addStudent({ ...this.form });
      this.feedback = `Added ${created.name} (#${created.id}) via StudentService.addStudent().`;
    }

    this.loadStudents();
    this.resetForm();
  }

  startEdit(student: Student): void {
    this.editingId = student.id;
    this.form = {
      name: student.name,
      email: student.email,
      department: student.department,
      marks: student.marks
    };
    this.feedback = `Editing student #${student.id} (${student.name}).`;
  }

  removeStudent(id: number): void {
    if (this.studentService.deleteStudent(id)) {
      this.feedback = `Deleted student #${id} via StudentService.deleteStudent().`;
      if (this.editingId === id) {
        this.resetForm();
      }
      this.loadStudents();
    }
  }

  findById(): void {
    if (this.lookupId === null) {
      this.feedback = 'Enter a student ID to search.';
      return;
    }
    const found = this.studentService.getStudentById(Number(this.lookupId));
    this.feedback = found
      ? `Found #${found.id}: ${found.name} (${found.department}, ${found.marks} marks).`
      : `No student found with ID ${this.lookupId}.`;
  }

  resetForm(): void {
    this.editingId = null;
    this.form = { name: '', email: '', department: 'CSE', marks: 75 };
  }
}
