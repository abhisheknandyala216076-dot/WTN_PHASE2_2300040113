import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './components/home/home.component';
import { StudentComponent } from './components/student/student.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, StudentComponent, FooterComponent],
  template: `
    <div class="layout">
      <app-header />
      <main class="container main-content">
        <app-home />
        <app-student />
      </main>
      <app-footer />
    </div>
  `,
  styles: [`
    .layout {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .main-content {
      flex: 1;
      width: 100%;
    }
  `]
})
export class AppComponent {
  title = 'student-angular-app';
}
