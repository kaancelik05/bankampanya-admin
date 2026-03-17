import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-status-pill',
  standalone: true,
  template: `
    <span class="pill" [class.success]="tone() === 'success'" [class.warning]="tone() === 'warning'" [class.neutral]="tone() === 'neutral'">
      {{ label() }}
    </span>
  `,
  styles: [
    `
      .pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 76px;
        padding: 8px 10px;
        border-radius: 999px;
        font-style: normal;
        font-size: 12px;
        font-weight: 800;
      }

      .pill.success {
        background: #eaf9ef;
        color: var(--success);
      }

      .pill.warning {
        background: var(--primary-soft);
        color: var(--primary);
      }

      .pill.neutral {
        background: var(--surface-alt);
        color: var(--navy);
      }
    `,
  ],
})
export class AdminStatusPillComponent {
  label = input.required<string>();
  tone = input<'success' | 'warning' | 'neutral'>('neutral');
}
