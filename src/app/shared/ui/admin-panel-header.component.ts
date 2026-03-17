import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-panel-header',
  standalone: true,
  template: `
    <div class="panel-head" [class.compact]="compact()">
      <div>
        @if (eyebrow()) {
          <div class="panel-eyebrow">{{ eyebrow() }}</div>
        }
        <h3>{{ title() }}</h3>
      </div>
      @if (actionLabel()) {
        <button type="button">{{ actionLabel() }}</button>
      }
    </div>
  `,
  styles: [
    `
      .panel-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        margin-bottom: 18px;
      }

      .panel-head.compact {
        margin-bottom: 16px;
      }

      .panel-eyebrow {
        color: #ffb06a;
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: .08em;
        margin-bottom: 8px;
      }

      h3 {
        margin: 0;
        color: var(--navy);
        font-size: 22px;
      }

      button {
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--navy);
        border-radius: 14px;
        padding: 10px 14px;
        font-weight: 700;
      }
    `,
  ],
})
export class AdminPanelHeaderComponent {
  eyebrow = input('');
  title = input.required<string>();
  actionLabel = input('');
  compact = input(false);
}
