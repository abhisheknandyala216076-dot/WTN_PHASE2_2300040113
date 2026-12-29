# Day 26 — Angular Components and Data Binding

Interactive Student Profile page demonstrating all four core types of Angular data binding inside a standalone `StudentComponent`.

## Binding Types Demonstrated

| Binding Type | Syntax | Example in `student.component.html` |
|---|---|---|
| **Interpolation** | `{{ expression }}` | `{{ studentName }}`, `{{ email }}`, `{{ grade }}` |
| **Property Binding** | `[property]="expr"` | `[src]="avatarUrl"`, `[title]="avatarTitle"`, `[disabled]="!isEditable"` |
| **Event Binding** | `(event)="handler()"` | `(click)="incrementMarks()"`, `(input)="onNoteInput($event)"`, `(keyup.enter)="addSkill()"` |
| **Two-Way Binding** | `[(ngModel)]="prop"` | `[(ngModel)]="studentName"`, `[(ngModel)]="marks"`, `[(ngModel)]="department"` (via `FormsModule`) |

## Project Structure

```text
Day-26-Angular-Components-Binding/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   └── app/
│       ├── app.config.ts
│       ├── app.component.ts
│       └── components/student/
│           ├── student.component.ts
│           ├── student.component.html
│           └── student.component.css
└── screenshots/README.md
```

## How to Run

```bash
cd Day-26-Angular-Components-Binding
npm install
npm start       # http://localhost:4200
```

## Expected Output

- Left card displays the Student Profile with avatar (`[src]`), interpolated details, grade getter, `+1/-1 Mark` buttons, lock/unlock toggle, and dynamic skills chips.
- Right card provides two-way bound controls (`[(ngModel)]`) that update the profile immediately as you type, plus a live `(input)` remark mirror.
