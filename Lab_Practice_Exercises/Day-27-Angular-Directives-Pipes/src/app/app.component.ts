import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Student {
  id: number;
  name: string;
  email: string;
  department: 'CSE' | 'ECE' | 'IT' | 'MECH';
  marks: number;
  tuitionFee: number;
  cgpa: number;
  enrolledDate: Date;
  status: 'Active' | 'Probation' | 'Graduated';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  departments: Array<'ALL' | 'CSE' | 'ECE' | 'IT' | 'MECH'> = ['ALL', 'CSE', 'ECE', 'IT', 'MECH'];
  selectedDepartment: 'ALL' | 'CSE' | 'ECE' | 'IT' | 'MECH' = 'ALL';
  syntaxMode: 'modern' | 'classic' = 'modern';
  showPassedOnly = false;

  students: Student[] = [
    {
      id: 101,
      name: 'Aarav Sharma',
      email: 'AARAV.SHARMA@EXAMPLE.EDU',
      department: 'CSE',
      marks: 93,
      tuitionFee: 85000,
      cgpa: 9.256,
      enrolledDate: new Date(2023, 7, 14),
      status: 'Active'
    },
    {
      id: 102,
      name: 'Priya Nair',
      email: 'PRIYA.NAIR@EXAMPLE.EDU',
      department: 'ECE',
      marks: 81,
      tuitionFee: 82000,
      cgpa: 8.412,
      enrolledDate: new Date(2023, 7, 16),
      status: 'Active'
    },
    {
      id: 103,
      name: 'Kabir Mehta',
      email: 'KABIR.MEHTA@EXAMPLE.EDU',
      department: 'CSE',
      marks: 46,
      tuitionFee: 85000,
      cgpa: 5.125,
      enrolledDate: new Date(2024, 0, 10),
      status: 'Probation'
    },
    {
      id: 104,
      name: 'Sneha Reddy',
      email: 'SNEHA.REDDY@EXAMPLE.EDU',
      department: 'IT',
      marks: 96,
      tuitionFee: 84000,
      cgpa: 9.648,
      enrolledDate: new Date(2022, 7, 20),
      status: 'Graduated'
    },
    {
      id: 105,
      name: 'Rohan Verma',
      email: 'ROHAN.VERMA@EXAMPLE.EDU',
      department: 'MECH',
      marks: 68,
      tuitionFee: 78000,
      cgpa: 7.204,
      enrolledDate: new Date(2023, 7, 18),
      status: 'Active'
    },
    {
      id: 106,
      name: 'Meera Joshi',
      email: 'MEERA.JOSHI@EXAMPLE.EDU',
      department: 'IT',
      marks: 88,
      tuitionFee: 84000,
      cgpa: 8.891,
      enrolledDate: new Date(2023, 7, 22),
      status: 'Active'
    }
  ];

  get filteredStudents(): Student[] {
    return this.students.filter((s) => {
      const deptMatch = this.selectedDepartment === 'ALL' || s.department === this.selectedDepartment;
      const passMatch = !this.showPassedOnly || s.marks >= 50;
      return deptMatch && passMatch;
    });
  }

  trackById(_index: number, student: Student): number {
    return student.id;
  }

  getRowClasses(student: Student): Record<string, boolean> {
    return {
      'row-distinction': student.marks >= 90,
      'row-fail': student.marks < 50
    };
  }

  getMarksStyle(marks: number): Record<string, string> {
    if (marks >= 90) return { color: '#15803d', 'font-weight': '700' };
    if (marks >= 75) return { color: '#1d4ed8', 'font-weight': '600' };
    if (marks >= 50) return { color: '#b45309', 'font-weight': '600' };
    return { color: '#b91c1c', 'font-weight': '700' };
  }
}
