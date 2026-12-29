import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private nextId = 105;
  private students: Student[] = [
    { id: 101, name: 'Aarav Sharma', email: 'aarav@example.edu', department: 'CSE', marks: 92 },
    { id: 102, name: 'Priya Nair', email: 'priya@example.edu', department: 'ECE', marks: 85 },
    { id: 103, name: 'Rohan Verma', email: 'rohan@example.edu', department: 'IT', marks: 78 },
    { id: 104, name: 'Sneha Reddy', email: 'sneha@example.edu', department: 'CSE', marks: 96 }
  ];

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.id === id);
  }

  addStudent(payload: Omit<Student, 'id'>): Student {
    const newStudent: Student = {
      id: this.nextId++,
      ...payload
    };
    this.students = [...this.students, newStudent];
    return newStudent;
  }

  updateStudent(id: number, updated: Omit<Student, 'id'>): Student | null {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) return null;

    const record: Student = { id, ...updated };
    this.students = this.students.map((s) => (s.id === id ? record : s));
    return record;
  }

  deleteStudent(id: number): boolean {
    const initialLen = this.students.length;
    this.students = this.students.filter((s) => s.id !== id);
    return this.students.length < initialLen;
  }
}
