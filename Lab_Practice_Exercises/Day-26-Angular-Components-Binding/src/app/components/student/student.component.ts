import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  // Student profile model (bound via interpolation & two-way ngModel)
  studentId = 'CS2024-101';
  studentName = 'Aarav Sharma';
  email = 'aarav.sharma@example.edu';
  department = 'Computer Science';
  semester = 6;
  marks = 88;
  bio = 'Full-stack enthusiast learning TypeScript, Angular, and Spring Boot.';
  isEditable = true;
  isEnrolled = true;

  // Property binding avatar (inline SVG data URI so no external asset breaks)
  avatarUrl =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%231d4ed8'/><circle cx='60' cy='46' r='22' fill='%23dbeafe'/><path d='M22 104c8-22 24-32 38-32s30 10 38 32' fill='%23dbeafe'/></svg>";
  avatarTitle = 'Student profile avatar bound using [src] and [title]';

  // Event binding states
  liveNote = '';
  skills: string[] = ['TypeScript', 'Angular', 'Spring Boot'];
  newSkill = '';
  statusMessage = 'Profile loaded successfully.';
  clickCount = 0;

  get grade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 60) return 'C';
    if (this.marks >= 50) return 'D';
    return 'F';
  }

  onNoteInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.liveNote = target.value;
  }

  addSkill(): void {
    const trimmed = this.newSkill.trim();
    if (!trimmed) return;
    if (!this.skills.includes(trimmed)) {
      this.skills.push(trimmed);
      this.statusMessage = `Added skill "${trimmed}" via (keyup.enter)/(click).`;
    }
    this.newSkill = '';
  }

  removeSkill(index: number): void {
    const removed = this.skills.splice(index, 1);
    this.statusMessage = `Removed skill "${removed[0]}".`;
  }

  incrementMarks(): void {
    if (this.marks < 100) {
      this.marks++;
      this.clickCount++;
      this.statusMessage = `Marks increased to ${this.marks}.`;
    }
  }

  decrementMarks(): void {
    if (this.marks > 0) {
      this.marks--;
      this.clickCount++;
      this.statusMessage = `Marks decreased to ${this.marks}.`;
    }
  }

  toggleEditMode(): void {
    this.isEditable = !this.isEditable;
    this.statusMessage = this.isEditable ? 'Edit mode unlocked.' : 'Edit mode locked (inputs disabled).';
  }

  resetProfile(): void {
    this.studentName = 'Aarav Sharma';
    this.email = 'aarav.sharma@example.edu';
    this.department = 'Computer Science';
    this.semester = 6;
    this.marks = 88;
    this.bio = 'Full-stack enthusiast learning TypeScript, Angular, and Spring Boot.';
    this.isEditable = true;
    this.statusMessage = 'Profile reset to defaults.';
  }
}
