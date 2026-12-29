// Exercise 1: Variables, Data Types, Arrays, Functions, Loops, and Conditions

export function runBasicsDemo(): void {
  console.log('\n========================================');
  console.log('EXERCISE 1: TypeScript Basics');
  console.log('========================================');

  // 1. Primitive Data Types
  const studentName: string = 'Aarav Sharma';
  const studentAge: number = 21;
  const isEnrolled: boolean = true;
  const scholarshipAmount: number | null = 15000;
  let middleName: string | undefined = undefined;

  // Type inference
  const college = 'National Institute of Technology';

  // Literal union type & Tuple
  type Department = 'CSE' | 'ECE' | 'MECH' | 'IT';
  const department: Department = 'CSE';
  const studentTuple: [number, string, boolean] = [101, studentName, isEnrolled];

  // Enum
  enum Semester {
    First = 1,
    Second,
    Third,
    Fourth,
    Fifth,
    Sixth,
  }
  const currentSemester: Semester = Semester.Sixth;

  console.log(`Name: ${studentName} (Age: ${studentAge})`);
  console.log(`College: ${college} | Dept: ${department} | Semester: ${Semester[currentSemester]} (${currentSemester})`);
  console.log(`Enrolled: ${isEnrolled} | Scholarship: ₹${scholarshipAmount ?? 0} | Middle Name: ${middleName ?? 'N/A'}`);
  console.log(`Tuple [id, name, active]: [${studentTuple.join(', ')}]`);

  // 2. Typed Arrays
  const subjects: string[] = ['Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks', 'Angular'];
  const marks: Array<number> = [92, 85, 78, 88, 95];

  console.log('\n--- Subjects & Marks (for loop) ---');
  for (let i = 0; i < subjects.length; i++) {
    console.log(`  ${i + 1}. ${subjects[i]}: ${marks[i]}/100`);
  }

  // 3. Functions with explicit parameter & return types
  const calculateTotal = (scores: number[]): number => {
    let total = 0;
    for (const score of scores) {
      total += score;
    }
    return total;
  };

  function calculateAverage(scores: number[]): number {
    if (scores.length === 0) return 0;
    return Number((calculateTotal(scores) / scores.length).toFixed(2));
  }

  // Default & optional parameters
  function getGrade(avg: number, bonusMarks: number = 0, remark?: string): string {
    const finalScore = Math.min(100, avg + bonusMarks);
    let grade: string;

    if (finalScore >= 90) {
      grade = 'A+';
    } else if (finalScore >= 80) {
      grade = 'A';
    } else if (finalScore >= 70) {
      grade = 'B';
    } else if (finalScore >= 60) {
      grade = 'C';
    } else if (finalScore >= 50) {
      grade = 'D';
    } else {
      grade = 'F';
    }

    return remark ? `${grade} (${remark})` : grade;
  }

  const total = calculateTotal(marks);
  const average = calculateAverage(marks);
  const grade = getGrade(average, 0, 'Distinction');

  console.log(`\nTotal: ${total}/${marks.length * 100}`);
  console.log(`Average: ${average}%`);
  console.log(`Grade: ${grade}`);

  // 4. While loop & condition check
  console.log('\n--- Subjects scoring >= 88 (while loop) ---');
  let index = 0;
  let highCount = 0;
  while (index < marks.length) {
    if (marks[index] >= 88) {
      console.log(`  ★ ${subjects[index]} -> ${marks[index]}`);
      highCount++;
    }
    index++;
  }
  console.log(`High-scoring subject count: ${highCount}`);

  // 5. Switch statement
  const resultStatus = getResultStatus(grade.split(' ')[0]);
  console.log(`Result Status: ${resultStatus}`);
}

function getResultStatus(grade: string): string {
  switch (grade) {
    case 'A+':
    case 'A':
      return 'Passed with Distinction';
    case 'B':
    case 'C':
      return 'Passed with First/Second Class';
    case 'D':
      return 'Passed';
    default:
      return 'Needs Improvement / Fail';
  }
}
