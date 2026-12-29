// Exercise 4: Interfaces (IStudent, ICourse, IGradable) implemented by classes

export interface IGradable {
  readonly marks: number;
  calculateGrade(): string;
  isPassed(): boolean;
}

export interface ICourse {
  readonly courseCode: string;
  title: string;
  credits: number;
  instructor: string;
  getCourseInfo(): string;
}

export interface IStudent {
  readonly id: number;
  name: string;
  email: string;
  department: string;
  courses: ICourse[];
  enroll(course: ICourse): void;
  getProfile(): string;
}

export class Course implements ICourse {
  constructor(
    public readonly courseCode: string,
    public title: string,
    public credits: number,
    public instructor: string
  ) {}

  public getCourseInfo(): string {
    return `${this.courseCode} - ${this.title} (${this.credits} cr, Prof. ${this.instructor})`;
  }
}

export class GradedStudent implements IStudent, IGradable {
  public courses: ICourse[] = [];

  constructor(
    public readonly id: number,
    public name: string,
    public email: string,
    public department: string,
    public readonly marks: number
  ) {}

  public enroll(course: ICourse): void {
    const alreadyEnrolled = this.courses.some((c) => c.courseCode === course.courseCode);
    if (!alreadyEnrolled) {
      this.courses.push(course);
    }
  }

  public calculateGrade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 60) return 'C';
    if (this.marks >= 50) return 'D';
    return 'F';
  }

  public isPassed(): boolean {
    return this.marks >= 50;
  }

  public getProfile(): string {
    const totalCredits = this.courses.reduce((sum, c) => sum + c.credits, 0);
    return `${this.name} (${this.department}) | Marks: ${this.marks} | Grade: ${this.calculateGrade()} | Passed: ${this.isPassed()} | Credits: ${totalCredits}`;
  }
}

export function runInterfacesDemo(): void {
  console.log('\n========================================');
  console.log('EXERCISE 4: Interfaces & Implementation');
  console.log('========================================');

  const tsCourse: ICourse = new Course('CS401', 'TypeScript & Angular', 4, 'Suresh Rao');
  const springCourse: ICourse = new Course('CS402', 'Spring Boot Microservices', 4, 'Kavitha Menon');
  const dbCourse: ICourse = new Course('CS403', 'Advanced DBMS', 3, 'Rajesh Nair');

  const student = new GradedStudent(301, 'Vikram Desai', 'vikram@example.edu', 'IT', 89);
  student.enroll(tsCourse);
  student.enroll(springCourse);
  student.enroll(dbCourse);

  console.log(student.getProfile());
  console.log('Enrolled Courses:');
  for (const course of student.courses) {
    console.log(`  - ${course.getCourseInfo()}`);
  }

  // Structural typing check using IGradable
  const printResult = (item: IGradable, label: string): void => {
    console.log(`Result check -> ${label}: ${item.marks}/100 => ${item.calculateGrade()} (${item.isPassed() ? 'PASS' : 'FAIL'})`);
  };
  printResult(student, student.name);
}
