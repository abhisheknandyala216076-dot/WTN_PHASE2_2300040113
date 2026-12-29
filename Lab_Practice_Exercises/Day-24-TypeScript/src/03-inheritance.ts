// Exercise 3: Inheritance (Person -> Student -> GraduateStudent)

export class Person {
  constructor(
    public readonly id: number,
    public name: string,
    public age: number,
    protected email: string
  ) {}

  public introduce(): string {
    return `Hi, I am ${this.name} (Age: ${this.age}, Email: ${this.email}).`;
  }

  public getRole(): string {
    return 'Person';
  }
}

export class InheritedStudent extends Person {
  constructor(
    id: number,
    name: string,
    age: number,
    email: string,
    public rollNumber: string,
    public department: string,
    public cgpa: number
  ) {
    super(id, name, age, email);
  }

  public override getRole(): string {
    return 'Undergraduate Student';
  }

  public override introduce(): string {
    return `${super.introduce()} I am a ${this.getRole()} [${this.rollNumber}] in ${this.department} with CGPA ${this.cgpa.toFixed(2)}.`;
  }

  public isEligibleForHonors(): boolean {
    return this.cgpa >= 8.5;
  }
}

export class GraduateStudent extends InheritedStudent {
  constructor(
    id: number,
    name: string,
    age: number,
    email: string,
    rollNumber: string,
    department: string,
    cgpa: number,
    public thesisTitle: string,
    public advisor: string
  ) {
    super(id, name, age, email, rollNumber, department, cgpa);
  }

  public override getRole(): string {
    return 'Graduate Student';
  }

  public override introduce(): string {
    return `${super.introduce()} Thesis: "${this.thesisTitle}" (Advisor: ${this.advisor}).`;
  }
}

export function runInheritanceDemo(): void {
  console.log('\n========================================');
  console.log('EXERCISE 3: Inheritance Hierarchy');
  console.log('========================================');

  const people: Person[] = [
    new Person(1, 'Dr. Meera Iyer', 44, 'meera.iyer@example.edu'),
    new InheritedStudent(101, 'Rohan Verma', 20, 'rohan@example.edu', 'CS202401', 'CSE', 8.9),
    new GraduateStudent(
      201,
      'Ananya Kulkarni',
      24,
      'ananya@example.edu',
      'PG202405',
      'AI & DS',
      9.4,
      'Lightweight Transformers for Edge Devices',
      'Dr. Meera Iyer'
    ),
  ];

  // Runtime polymorphism over base type Person[]
  for (const person of people) {
    console.log(`[${person.getRole()}] ${person.introduce()}`);
    if (person instanceof InheritedStudent) {
      console.log(`    Honors Eligible: ${person.isEligibleForHonors() ? 'Yes' : 'No'}`);
    }
  }
}
