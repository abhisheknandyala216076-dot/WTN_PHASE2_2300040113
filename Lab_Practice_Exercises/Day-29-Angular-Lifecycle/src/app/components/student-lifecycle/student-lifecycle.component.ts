import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  ContentChild,
  DoCheck,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { LifecycleLoggerService } from '../../services/lifecycle-logger.service';

interface StudentRecord {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-student-lifecycle',
  standalone: true,
  template: `
    <div class="card lifecycle-child">
      <div class="header-row">
        <div>
          <h3>StudentLifecycleComponent</h3>
          <p class="subtitle">
            &#64;Input() <code>departmentFilter</code>: <strong>{{ departmentFilter }}</strong>
            &middot; Tick counter: <strong>{{ timerTicks }}</strong>
          </p>
        </div>
        <ng-content />
      </div>

      <p #summaryBanner class="banner">
        Loaded {{ filteredStudents.length }} student(s) in <code>ngOnInit()</code>.
        Active RxJS interval subscription will be cleaned up in <code>ngOnDestroy()</code>.
      </p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          @for (student of filteredStudents; track student.id) {
            <tr>
              <td>{{ student.id }}</td>
              <td>{{ student.name }}</td>
              <td>{{ student.department }}</td>
              <td>{{ student.marks }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .lifecycle-child { border-left: 5px solid #0284c7; }
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    h3 { margin: 0; }
    .subtitle { margin: 0.2rem 0 0; color: #64748b; font-size: 0.9rem; }
    .banner {
      background: #e0f2fe;
      color: #075985;
      padding: 0.65rem 0.9rem;
      border-radius: 8px;
      margin: 0.85rem 0;
      font-size: 0.92rem;
    }
    table { width: 100%; border-collapse: collapse; }
    th, td {
      padding: 0.65rem;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    th { background: #f8fafc; font-weight: 600; }
  `]
})
export class StudentLifecycleComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() departmentFilter = 'ALL';
  @ContentChild('projectedBadge') projectedBadge?: ElementRef<HTMLElement>;
  @ViewChild('summaryBanner') summaryBanner?: ElementRef<HTMLElement>;

  allStudents: StudentRecord[] = [];
  timerTicks = 0;

  private subscription?: Subscription;
  private nativeTimerId?: ReturnType<typeof setInterval>;

  constructor(private readonly logger: LifecycleLoggerService) {
    this.logger.record('constructor', 'Component instance created');
  }

  // 1. Runs whenever @Input() properties change (including before ngOnInit)
  ngOnChanges(changes: SimpleChanges): void {
    const filterChange = changes['departmentFilter'];
    if (filterChange) {
      const prev = filterChange.firstChange ? '(initial)' : filterChange.previousValue;
      this.logger.record(
        'ngOnChanges',
        `departmentFilter changed: ${prev} -> ${filterChange.currentValue}`
      );
    }
  }

  // 2. Runs once after first ngOnChanges — ideal for loading data & setting up subscriptions
  ngOnInit(): void {
    this.allStudents = [
      { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 92 },
      { id: 102, name: 'Priya Nair', department: 'ECE', marks: 85 },
      { id: 103, name: 'Rohan Verma', department: 'IT', marks: 79 },
      { id: 104, name: 'Sneha Reddy', department: 'CSE', marks: 96 }
    ];
    this.logger.record('ngOnInit', `Loaded ${this.allStudents.length} student records`);

    // RxJS interval subscription (cleaned up in ngOnDestroy)
    this.subscription = interval(3000).subscribe(() => {
      this.timerTicks++;
      this.logger.record('RxJS interval', `Heartbeat tick #${this.timerTicks}`);
    });

    // Native interval (also cleaned up in ngOnDestroy)
    this.nativeTimerId = setInterval(() => {
      // Keeps demonstration clear of both interval & Subscription cleanup
    }, 10000);
  }

  // 3. Runs during every change detection cycle
  ngDoCheck(): void {
    this.logger.record('ngDoCheck', `Custom check run (filter=${this.departmentFilter})`);
  }

  // 4. Runs once after projected <ng-content> is initialized
  ngAfterContentInit(): void {
    const label = this.projectedBadge?.nativeElement?.textContent?.trim() ?? 'none';
    this.logger.record('ngAfterContentInit', `Projected content initialized ("${label}")`);
  }

  // 5. Runs after every check of projected content
  ngAfterContentChecked(): void {
    this.logger.record('ngAfterContentChecked', 'Projected content checked');
  }

  // 6. Runs once after component view & @ViewChild references are initialized
  ngAfterViewInit(): void {
    const hasBanner = Boolean(this.summaryBanner?.nativeElement);
    this.logger.record('ngAfterViewInit', `View initialized (summaryBanner present: ${hasBanner})`);
  }

  // 7. Runs after every check of component view
  ngAfterViewChecked(): void {
    this.logger.record('ngAfterViewChecked', 'Component view checked');
  }

  // 8. Runs right before component is destroyed — clean up subscriptions & timers
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    if (this.nativeTimerId !== undefined) {
      clearInterval(this.nativeTimerId);
    }
    this.logger.record('ngOnDestroy', 'Unsubscribed RxJS interval and cleared setInterval timer');
  }

  get filteredStudents(): StudentRecord[] {
    if (this.departmentFilter === 'ALL') return this.allStudents;
    return this.allStudents.filter((s) => s.department === this.departmentFilter);
  }
}
