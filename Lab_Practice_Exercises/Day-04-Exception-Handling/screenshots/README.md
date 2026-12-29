# Screenshots Checklist — Day 04 (Exception Handling)

Capture and save the following screenshots in this folder:

- [ ] `01-create-student-201.png` — `POST /api/students` with valid body returning `201 Created`
- [ ] `02-validation-error-400.png` — `POST /api/students` with blank name, invalid email, or out-of-range marks showing `fieldErrors`
- [ ] `03-duplicate-student-409.png` — `POST /api/students` with an existing email returning `409 Conflict`
- [ ] `04-student-not-found-404.png` — `GET /api/students/999` returning `404 Not Found`
- [ ] `05-invalid-marks-400.png` — `PATCH /api/students/1/marks?value=120` triggering `InvalidMarksException`
- [ ] `06-h2-console.png` — H2 console at `http://localhost:8080/h2-console` showing the `STUDENTS` table
