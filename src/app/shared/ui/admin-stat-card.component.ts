import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-stat-card',
  standalone: true,
  template: `
    <div class="stat-card" [class.accent]="accent()">
      <div class="label">{{ label() }}</div>
      <strong>{{ value() }}</strong>
      @if (meta()) {
        <span>{{ meta() }}</span>
      }
    </div>
  `,
  styles: [
    `
      .stat-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-xl);
        padding: 20px;
        box-shadow: var(--shadow-card);
        display: grid;
        gap: 8px;
      }

      .stat-card.accent {
        background: linear-gradient(180deg, #fff7f0 0%, var(--surface) 100%);
      }

      .label {
        color: var(--text-muted);
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: .06em;
      }

      strong {
        font-size: 28px;
        color: var(--navy);
      }

      span {
        color: var(--text-muted);
        font-weight: 700;
      }
    `,
  ],
})
export class AdminStatCardComponent {
  label = input.required<string>();
  value = input.required<string | number>();
  meta = input<string>('');
  accent = input(false);
}
