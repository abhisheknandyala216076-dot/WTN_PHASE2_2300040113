# Day 28 — Nested Components and Component Communication

Demonstrates parent-child and sibling-via-parent communication in Angular 18 using `@Input()`, `@Output()`, and `EventEmitter`.

## Component Tree

```text
AppComponent
└── ParentComponent
    ├── StudentCardComponent (x4, reusable)
    │   ├── @Input() student: Student
    │   ├── @Input() isSelected: boolean
    │   ├── @Output() studentSelected = new EventEmitter<Student>()
    │   └── @Output() starToggled = new EventEmitter<number>()
    └── ChildComponent
        ├── @Input() student: Student | null
        ├── @Output() notifyParent = new EventEmitter<string>()
        └── @Output() clearSelection = new EventEmitter<void>()
```

## How to Run

```bash
cd Day-28-Angular-Nested-Communication
npm install
npm start       # http://localhost:4200
```

## Expected Output

- Displays 4 `StudentCardComponent` cards inside `ParentComponent`.
- Clicking **View Details** sends the selected student up to `ParentComponent`, which passes it down into `ChildComponent`.
- Clicking **Send Summary to Parent** emits a message back up via `@Output()`.
- Clicking the star icon toggles bookmark status and updates the total starred count in the parent banner.
