import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { StudentRegistration } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/students';

  registerStudent(payload: StudentRegistration): Observable<StudentRegistration> {
    return this.http.post<StudentRegistration>(this.apiUrl, payload).pipe(
      catchError((err: HttpErrorResponse) => {
        const message =
          err.status === 0
            ? 'Backend not reachable at http://localhost:8080/api/students (form payload validated locally).'
            : `Server error (${err.status}): ${err.error?.message || err.statusText}`;
        return throwError(() => new Error(message));
      })
    );
  }
}
