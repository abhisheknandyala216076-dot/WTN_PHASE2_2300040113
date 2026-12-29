# Day 24 — TypeScript Fundamentals

Complete TypeScript fundamentals lab covering static typing, classes, inheritance, interfaces, and typed array operations.

## Project Structure

```text
Day-24-TypeScript/
├── package.json
├── tsconfig.json
├── src/
│   ├── 01-basics.ts          # Variables, data types, tuples, enums, arrays, functions, loops, conditions
│   ├── 02-student-class.ts   # Student class with private fields, getters/setters, static counter, methods
│   ├── 03-inheritance.ts     # Person -> InheritedStudent -> GraduateStudent hierarchy & polymorphism
│   ├── 04-interfaces.ts      # IStudent, ICourse, IGradable interfaces implemented by classes
│   ├── 05-student-array.ts   # Array of Student objects: display, filter, sort, stats, dept averages
│   └── index.ts              # Runner executing all 5 exercises
└── screenshots/
    └── README.md             # Screenshot capture checklist
```

## Exercise Breakdown & Concepts

1. **`01-basics.ts`**: Primitive types (`string`, `number`, `boolean`, `null`, `undefined`), union/literal types, tuples, enums, typed arrays, arrow & regular functions with default/optional parameters, `for`, `for..of`, `while`, `if/else`, and `switch`.
2. **`02-student-class.ts`**: `Student` class demonstrating `public`, `private`, `readonly`, `static` members, validated getter/setter for `marks`, and helper methods (`getGrade()`, `isPassed()`, `updateMarks()`, `displayDetails()`).
3. **`03-inheritance.ts`**: Multi-level inheritance (`Person` → `InheritedStudent` → `GraduateStudent`), `super()` constructor chaining, `protected` visibility, `override` methods, polymorphism, and `instanceof` type narrowing.
4. **`04-interfaces.ts`**: Defining contracts with `IStudent`, `ICourse`, and `IGradable`, implementing multiple interfaces (`class GradedStudent implements IStudent, IGradable`), and structural typing.
5. **`05-student-array.ts`**: Typed array operations using `forEach`, `filter`, non-mutating `sort` (`[...students].sort(...)`), `map`, `reduce`, class statistics, and department-wise averages.

## How to Run

```bash
cd Day-24-TypeScript
npm install
npm start          # Compiles TypeScript with tsc and runs dist/index.js
```

Or run directly with `ts-node`:

```bash
npm run dev
```

## Expected Output (Sample)

```text
****************************************
Day 24: TypeScript Fundamentals Lab
****************************************

========================================
EXERCISE 1: TypeScript Basics
========================================
Name: Aarav Sharma (Age: 21)
...
Total: 438/500
Average: 87.6%
Grade: A (Distinction)

========================================
EXERCISE 5: Student Array Operations
========================================
  #1 Sneha Reddy (IT) - 95 [A+]
  #2 Aarav Sharma (CSE) - 92 [A+]
...
  Average Marks  : 80.86
  Topper         : Sneha Reddy (95)
  Lowest         : Rohan Verma (48)
```
