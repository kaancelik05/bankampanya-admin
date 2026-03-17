import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-empty-state',
  standalone: true,
  template: `<div class="empty-state">{{ message() }}</div>`,
  styles: [
    `
      .empty-state {
        padding: 28px 20px;
        color: var(--text-muted);
        font-weight: 700;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-xl);
      }
    `,
  ],
})
export class AdminEmptyStateComponent {
  message = input.required<string>();
}
