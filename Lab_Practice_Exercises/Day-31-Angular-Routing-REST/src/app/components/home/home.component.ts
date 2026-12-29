import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h2>Welcome to the Student Portal</h2>
      <p>
        This app demonstrates Angular 18 standalone routing (<code>/home</code>, <code>/students</code>,
        <code>/students/:id</code>, <code>/add-student</code>) integrated with a Spring Boot REST API
        at <code>http://localhost:8080/api/students</code> via <code>HttpClient</code>.
      </p>
      <div class="links">
        <a routerLink="/students" class="btn">View All Students</a>
        <a routerLink="/add-student" class="btn secondary">Add New Student</a>
      </div>
    </section>
  `,
  styles: [`
    h2 { margin-top: 0; }
    .links { display: flex; gap: 0.75rem; margin-top: 1rem; flex-wrap: wrap; }
  `]
})
export class HomeComponent {}
