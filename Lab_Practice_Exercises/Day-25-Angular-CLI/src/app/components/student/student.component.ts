import { Component } from '@angular/core';

interface StudentRecord {
  id: number;
  name: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <section id="students" class="card">
      <h2>Student Overview</h2>
      <p class="subtitle">Sample student records rendered inside <code>StudentComponent</code>.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Email</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            @for (student of students; track student.id) {
              <tr>
                <td>{{ student.id }}</td>
                <td>{{ student.name }}</td>
                <td>{{ student.department }}</td>
                <td>{{ student.email }}</td>
                <td>{{ student.marks }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: [`
    h2 {
      margin-top: 0;
    }
    .subtitle {
      color: #64748b;
      margin-top: -0.25rem;
    }
    .table-wrap {
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    th {
      background: #f1f5f9;
      font-weight: 600;
      color: #334155;
    }
    tr:hover td {
      background: #f8fafc;
    }
  `]
})
export class StudentComponent {
  students: StudentRecord[] = [
    { id: 101, name: 'Aarav Sharma', department: 'CSE', email: 'aarav@example.edu', marks: 92 },
    { id: 102, name: 'Priya Nair', department: 'ECE', email: 'priya@example.edu', marks: 86 },
    { id: 103, name: 'Rohan Verma', department: 'IT', email: 'rohan@example.edu', marks: 79 }
  ];
}
