# Day 25 — Angular Overview and Angular CLI (`student-angular-app`)

Standalone Angular 18 project demonstrating the standard Angular CLI project layout and modular component architecture.

## Project Structure

```text
Day-25-Angular-CLI/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   ├── assets/
│   │   └── .gitkeep
│   └── app/
│       ├── app.config.ts
│       ├── app.component.ts
│       └── components/
│           ├── header/header.component.ts
│           ├── home/home.component.ts
│           ├── student/student.component.ts
│           └── footer/footer.component.ts
└── screenshots/
    └── README.md
```

## Key Angular CLI Files Explained

| File / Folder | Purpose |
|---|---|
| `src/` | Root folder containing all application source code, templates, stylesheets, `index.html`, and `main.ts`. |
| `src/app/` | Contains the root component (`AppComponent`), application configuration (`app.config.ts`), and feature/layout components (`HeaderComponent`, `FooterComponent`, `HomeComponent`, `StudentComponent`). |
| `src/assets/` | Static resources (images, icons, JSON configs) copied verbatim into the build output (`/assets`). |
| `angular.json` | Angular CLI workspace configuration defining build targets, serve options, output paths, assets, styles, polyfills, and TypeScript config files. |
| `package.json` | Node/npm manifest declaring Angular dependencies (`@angular/core`, `@angular/common`, etc.), devDependencies (`@angular/cli`, `typescript`), and npm scripts (`start`, `build`, `watch`). |
| `src/main.ts` | Application entry point that bootstraps the standalone `AppComponent` using `bootstrapApplication(AppComponent, appConfig)`. |

## Components Implemented

- **`HeaderComponent`**: Top navigation bar displaying the Angular badge, app title, and section links.
- **`HomeComponent`**: Welcome banner highlighting standalone architecture, Angular CLI, and strict TypeScript.
- **`StudentComponent`**: Displays sample student records in a clean table.
- **`FooterComponent`**: Persistent footer displaying the dynamic copyright year.

## How to Run

```bash
cd Day-25-Angular-CLI
npm install
npm start       # runs ng serve at http://localhost:4200
```

Production build check:

```bash
npm run build
```

## Expected Output

Opening `http://localhost:4200` displays the red Angular header bar, the welcome hero card with three highlight boxes, a table of 3 student records (Aarav Sharma, Priya Nair, Rohan Verma), and the dark footer bar.
