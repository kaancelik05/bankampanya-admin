import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-form-page-header',
  standalone: true,
  template: `
    <div class="page-header">
      <div>
        <div class="eyebrow">{{ eyebrow() }}</div>
        <h2>{{ title() }}</h2>
        <p>{{ description() }}</p>
      </div>
      <div class="header-actions">
        <ng-content select="[header-actions]"></ng-content>
      </div>
    </div>
  `,
  styles: [
    `
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
      }

      .page-header > div:first-child {
        max-width: 680px;
      }

      .eyebrow {
        color: var(--primary);
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 8px;
      }

      h2 {
        margin: 0 0 8px;
        color: var(--navy);
        font-size: 30px;
        line-height: 1.12;
      }

      p {
        margin: 0;
        color: var(--text-muted);
        line-height: 1.6;
      }

      .header-actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        justify-content: flex-end;
      }

      @media (max-width: 960px) {
        .page-header {
          flex-direction: column;
        }

        .header-actions {
          width: 100%;
          justify-content: stretch;
        }

        .header-actions ::ng-deep > * {
          flex: 1;
        }
      }

      @media (max-width: 640px) {
        h2 {
          font-size: 24px;
        }

        .header-actions {
          display: grid;
          grid-template-columns: 1fr;
          width: 100%;
        }
      }
    `,
  ],
})
export class AdminFormPageHeaderComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
