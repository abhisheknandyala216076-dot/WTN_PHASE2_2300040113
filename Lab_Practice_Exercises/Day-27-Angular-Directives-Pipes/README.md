# Day 27 — Angular Directives and Pipes

Side-by-side demonstration of Angular 18 modern control flow (`@if`, `@for`, `@switch`), classic structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`), attribute directives (`ngClass`, `ngStyle`), built-in pipes, and department filtering.

## Concepts Covered

| Feature | Usage in App |
|---|---|
| Modern Control Flow | `@if (...) { } @else { }`, `@for (s of filteredStudents; track s.id)`, `@switch (s.status)` |
| Classic Structural Directives | `*ngIf="...; else emptyClassic"`, `*ngFor="let s of filteredStudents; trackBy: trackById"`, `[ngSwitch]` / `*ngSwitchCase` |
| Attribute Directives | `[ngClass]="getRowClasses(s)"` (highlights distinction/fail rows) and `[ngStyle]="getMarksStyle(s.marks)"` |
| Built-in Pipes | `uppercase`, `lowercase`, `date` (`mediumDate` / `dd MMM yyyy`), `currency` (`INR`), `number` (`1.2-2`) |
| Filtering | Department dropdown (`ALL`, `CSE`, `ECE`, `IT`, `MECH`) + `Passed Only (>= 50)` checkbox |

## How to Run

```bash
cd Day-27-Angular-Directives-Pipes
npm install
npm start       # http://localhost:4200
```

## Expected Output

- Clean table of 6 student records formatted with uppercase names, lowercase emails, INR fees, rounded CGPAs, formatted dates, color-coded marks, and status badges.
- Switch between **Modern** and **Classic** syntax tabs and filter by department or pass status.
