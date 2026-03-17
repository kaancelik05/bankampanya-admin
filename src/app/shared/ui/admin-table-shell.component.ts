import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-table-shell',
  standalone: true,
  template: `
    <div class="table-card">
      <div class="table-head table-row" [style.gridTemplateColumns]="columns()">
        @for (header of headers(); track header) {
          <span>{{ header }}</span>
        }
      </div>
      <div class="table-body">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [
    `
      .table-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-xl);
        overflow: hidden;
        box-shadow: var(--shadow-card);
      }

      .table-row {
        display: grid;
        gap: 12px;
        padding: 18px 20px;
        align-items: center;
      }

      .table-head {
        color: var(--text-muted);
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: .06em;
        background: var(--surface-alt);
      }
    `,
  ],
})
export class AdminTableShellComponent {
  headers = input.required<string[]>();
  columns = input.required<string>();
}
