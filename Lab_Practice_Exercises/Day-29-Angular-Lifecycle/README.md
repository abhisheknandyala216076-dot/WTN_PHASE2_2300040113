# Day 29 — Angular Lifecycle Methods

Complete demonstration of all **8 Angular lifecycle hooks** inside `StudentLifecycleComponent`, logged to both `console.log()` and a toggleable on-screen execution log panel.

## Lifecycle Hooks Implemented

| Order | Hook | Purpose in This Lab |
|---|---|---|
| 1 | `ngOnChanges` | Tracks every change to `@Input() departmentFilter` (`previousValue -> currentValue`). |
| 2 | `ngOnInit` | Loads initial student records and starts RxJS `interval` + native `setInterval`. |
| 3 | `ngDoCheck` | Runs custom change-detection logging on every cycle. |
| 4 | `ngAfterContentInit` | Reads projected `<ng-content>` badge via `@ContentChild`. |
| 5 | `ngAfterContentChecked` | Logs after every projected content check. |
| 6 | `ngAfterViewInit` | Verifies `@ViewChild('summaryBanner')` DOM element is ready. |
| 7 | `ngAfterViewChecked` | Logs after every component view check. |
| 8 | `ngOnDestroy` | Calls `subscription.unsubscribe()` and `clearInterval()` when unmounted. |

## How to Run

```bash
cd Day-29-Angular-Lifecycle
npm install
npm start       # http://localhost:4200
```

## Expected Output

- On initial load, the log panel (and DevTools console) displays the exact hook sequence from `constructor` through `ngAfterViewChecked`.
- Changing the Department dropdown triggers `ngOnChanges` followed by the check hooks.
- Clicking **Destroy Child Component** removes the component from the DOM and logs `ngOnDestroy` cleaning up resources.
- Clicking **Mount Child Component** re-creates the component from scratch.
