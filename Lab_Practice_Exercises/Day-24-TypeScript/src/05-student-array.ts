// Exercise 5: Array of Student objects — display, filtering, sorting, and statistics

import { Student } from './02-student-class';

export function runStudentArrayDemo(): void {
  console.log('\n========================================');
  console.log('EXERCISE 5: Student Array Operations');
  console.log('========================================');

  const students: Student[] = [
    new Student(201, 'Aarav Sharma', 'aarav@example.edu', 'CSE', 92),
    new Student(202, 'Diya Patel', 'diya@example.edu', 'ECE', 84),
    new Student(203, 'Kabir Mehta', 'kabir@example.edu', 'CSE', 76),
    new Student(204, 'Sneha Reddy', 'sneha@example.edu', 'IT', 95),
    new Student(205, 'Rohan Verma', 'rohan@example.edu', 'MECH', 48, false),
    new Student(206, 'Meera Joshi', 'meera@example.edu', 'ECE', 88),
    new Student(207, 'Arjun Nair', 'arjun@example.edu', 'CSE', 81),
  ];

  // 1. Display all students
  console.log('\n--- All Students ---');
  students.forEach((s) => console.log(`  ${s.getSummary()}`));

  // 2. Filter by department (CSE)
  const cseStudents = students.filter((s) => s.department === 'CSE');
  console.log(`\n--- CSE Department Students (${cseStudents.length}) ---`);
  cseStudents.forEach((s) => console.log(`  ${s.name}: ${s.marks}`));

  // 3. Filter passed students vs failed
  const passed = students.filter((s) => s.isPassed());
  const failed = students.filter((s) => !s.isPassed());
  console.log(`\nPassed: ${passed.length} | Failed: ${failed.length}`);

  // 4. Sort descending by marks (non-mutating copy)
  const ranked = [...students].sort((a, b) => b.marks - a.marks);
  console.log('\n--- Ranking (Highest to Lowest Marks) ---');
  ranked.forEach((s, idx) => console.log(`  #${idx + 1} ${s.name} (${s.department}) - ${s.marks} [${s.getGrade()}]`));

  // 5. Sort alphabetically by name
  const alphabetical = [...students].sort((a, b) => a.name.localeCompare(b.name));
  console.log('\n--- Alphabetical Names ---');
  console.log(`  ${alphabetical.map((s) => s.name).join(', ')}`);

  // 6. Average, Highest, Lowest
  const totalMarks = students.reduce((sum, s) => sum + s.marks, 0);
  const averageMarks = Number((totalMarks / students.length).toFixed(2));
  const topper = ranked[0];
  const lowest = ranked[ranked.length - 1];

  console.log('\n--- Class Statistics ---');
  console.log(`  Total Students : ${students.length}`);
  console.log(`  Average Marks  : ${averageMarks}`);
  console.log(`  Topper         : ${topper.name} (${topper.marks})`);
  console.log(`  Lowest         : ${lowest.name} (${lowest.marks})`);

  // 7. Department-wise average
  const deptGroups = students.reduce<Record<string, number[]>>((acc, s) => {
    if (!acc[s.department]) {
      acc[s.department] = [];
    }
    acc[s.department].push(s.marks);
    return acc;
  }, {});

  console.log('\n--- Department-wise Average ---');
  for (const [dept, scores] of Object.entries(deptGroups)) {
    const deptAvg = (scores.reduce((sum, m) => sum + m, 0) / scores.length).toFixed(2);
    console.log(`  ${dept}: ${deptAvg} (${scores.length} student${scores.length > 1 ? 's' : ''})`);
  }
}
