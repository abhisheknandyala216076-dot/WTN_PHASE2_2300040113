# Day 30 — Angular Services and Dependency Injection

Separates student data management from UI presentation by moving CRUD state and logic into an injectable singleton `StudentService`.

## Service Methods (`src/app/services/student.service.ts`)

| Method | Signature | Description |
|---|---|---|
| `getStudents()` | `Student[]` | Returns a copy of all student records. |
| `getStudentById(id)` | `Student \| undefined` | Finds a single student by ID. |
| `addStudent(payload)` | `Student` | Auto-assigns the next ID and appends the student. |
| `updateStudent(id, updated)` | `Student \| null` | Updates an existing record by ID. |
| `deleteStudent(id)` | `boolean` | Removes a student by ID and returns whether it existed. |

## Angular Dependency Injection Hierarchy

Angular resolves dependencies using a hierarchical injector tree:

1. **NullInjector** — top of the tree; throws an error if a token is not found.
2. **PlatformInjector** — shared across multiple Angular applications on the same page.
3. **EnvironmentInjector (`root`)** — created for `@Injectable({ providedIn: 'root' })` services and `appConfig.providers`. Singletons here are tree-shakable and shared app-wide.
4. **ElementInjector (Component / Directive)** — created per component instance when specified in `@Component({ providers: [...] })`. Provides a fresh instance scoped to that component subtree.

## Constructor Injection vs `inject()` Function

| Aspect | Constructor Injection | `inject()` Function |
|---|---|---|
| Syntax | `constructor(private studentService: StudentService) {}` | `private readonly studentService = inject(StudentService);` |
| Works in | Class constructors only | Field initializers, constructors, functional guards/interceptors |
| Inheritance | Subclasses must call `super(dep)` | No need to forward dependencies through `super()` |
| Typing & options | Decorators (`@Optional()`, `@Self()`) | Options object (`inject(Svc, { optional: true })`) |

This lab uses `inject(StudentService)` inside `StudentComponent`.

## How to Run

```bash
cd Day-30-Angular-Services-DI
npm install
npm start       # http://localhost:4200
```
