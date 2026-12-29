// Exercise 2: Student Class with properties, constructor, access modifiers, and methods

export class Student {
  private _marks: number;
  public static totalStudents: number = 0;

  constructor(
    public readonly id: number,
    public name: string,
    public email: string,
    public department: string,
    marks: number,
    public active: boolean = true
  ) {
    this._marks = 0;
    this.marks = marks; // invoke setter validation
    Student.totalStudents++;
  }

  get marks(): number {
    return this._marks;
  }

  set marks(value: number) {
    if (value < 0 || value > 100) {
      throw new Error(`Invalid marks (${value}) for ${this.name}. Marks must be between 0 and 100.`);
    }
    this._marks = value;
  }

  public getGrade(): string {
    if (this._marks >= 90) return 'A+';
    if (this._marks >= 80) return 'A';
    if (this._marks >= 70) return 'B';
    if (this._marks >= 60) return 'C';
    if (this._marks >= 50) return 'D';
    return 'F';
  }

  public isPassed(): boolean {
    return this._marks >= 50;
  }

  public updateMarks(newMarks: number): void {
    this.marks = newMarks;
    console.log(`Updated marks for ${this.name} -> ${this._marks} (Grade: ${this.getGrade()})`);
  }

  public getSummary(): string {
    const status = this.active ? 'Active' : 'Inactive';
    return `[#${this.id}] ${this.name} | ${this.department} | Marks: ${this._marks} | Grade: ${this.getGrade()} | ${status}`;
  }

  public displayDetails(): void {
    console.log(this.getSummary());
    console.log(`    Email: ${this.email} | Passed: ${this.isPassed() ? 'Yes' : 'No'}`);
  }
}

export function runStudentClassDemo(): void {
  console.log('\n========================================');
  console.log('EXERCISE 2: Student Class');
  console.log('========================================');

  const s1 = new Student(101, 'Aarav Sharma', 'aarav@example.edu', 'CSE', 92);
  const s2 = new Student(102, 'Priya Nair', 'priya@example.edu', 'ECE', 78);

  s1.displayDetails();
  s2.displayDetails();

  s2.updateMarks(86);
  console.log(`Total Student instances created so far: ${Student.totalStudents}`);
}
