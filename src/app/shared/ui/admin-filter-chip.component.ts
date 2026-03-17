import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-admin-filter-chip',
  standalone: true,
  template: `
    <button class="filter-chip" [class.active]="active()" type="button" (click)="chipClick.emit()">
      {{ label() }}
    </button>
  `,
  styles: [
    `
      .filter-chip {
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--navy);
        border-radius: 999px;
        padding: 10px 14px;
        font-weight: 700;
        cursor: pointer;
      }

      .filter-chip.active {
        background: var(--primary);
        border-color: var(--primary);
        color: white;
      }
    `,
  ],
})
export class AdminFilterChipComponent {
  label = input.required<string>();
  active = input(false);
  chipClick = output<void>();
}
