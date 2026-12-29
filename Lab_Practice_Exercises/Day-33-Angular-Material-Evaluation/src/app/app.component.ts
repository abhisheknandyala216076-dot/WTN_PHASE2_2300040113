import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Student } from './models/student.model';
import { StudentService } from './services/student.service';
import { StudentFormDialogComponent } from './components/student-form-dialog/student-form-dialog.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatCardModule,
    MatProgressBarModule,
    MatTooltipModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly studentService = inject(StudentService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'rollNumber', 'name', 'email', 'department', 'marks', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);

  activeSection: 'dashboard' | 'students' = 'dashboard';
  loading = false;
  errorMessage = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  get totalStudents(): number {
    return this.dataSource.data.length;
  }

  get averageMarks(): string {
    if (this.dataSource.data.length === 0) return '0.0';
    const total = this.dataSource.data.reduce((sum, s) => sum + s.marks, 0);
    return (total / this.dataSource.data.length).toFixed(1);
  }

  get passedCount(): number {
    return this.dataSource.data.filter((s) => s.marks >= 50).length;
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudents().subscribe({
      next: (students) => {
        this.dataSource.data = students;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  openAddDialog(): void {
    const ref = this.dialog.open(StudentFormDialogComponent, {
      width: '440px',
      data: { mode: 'add' }
    });

    ref.afterClosed().subscribe((result?: Student) => {
      if (!result) return;
      this.studentService.createStudent(result).subscribe({
        next: (created) => {
          this.showToast(`Added student "${created.name}" successfully.`);
          this.loadStudents();
        },
        error: (err: Error) => this.showToast(err.message, true)
      });
    });
  }

  openEditDialog(student: Student): void {
    const ref = this.dialog.open(StudentFormDialogComponent, {
      width: '440px',
      data: { mode: 'edit', student }
    });

    ref.afterClosed().subscribe((result?: Student) => {
      if (!result || student.id === undefined) return;
      this.studentService.updateStudent(student.id, result).subscribe({
        next: (updated) => {
          this.showToast(`Updated student "${updated.name}".`);
          this.loadStudents();
        },
        error: (err: Error) => this.showToast(err.message, true)
      });
    });
  }

  openDeleteDialog(student: Student): void {
    if (student.id === undefined) return;

    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title: 'Delete Student',
        message: `Are you sure you want to delete ${student.name} (${student.rollNumber})?`
      }
    });

    ref.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed || student.id === undefined) return;
      this.studentService.deleteStudent(student.id).subscribe({
        next: () => {
          this.showToast(`Deleted "${student.name}".`);
          this.loadStudents();
        },
        error: (err: Error) => this.showToast(err.message, true)
      });
    });
  }

  private showToast(message: string, isError = false): void {
    this.snackBar.open(message, 'Close', {
      duration: 4000,
      panelClass: isError ? ['toast-error'] : undefined
    });
  }
}
