import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-toolbar',
  standalone: true,
  template: `
    <div class="toolbar-card">
      <div class="toolbar-left">
        <ng-content select="[toolbar-left]"></ng-content>
      </div>
      <div class="toolbar-right">
        <ng-content select="[toolbar-right]"></ng-content>
      </div>
    </div>
  `,
  styles: [
    `
      .toolbar-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-card);
        padding: 20px;
        display: flex;
        justify-content: space-between;
        gap: 20px;
        align-items: flex-start;
      }

      .toolbar-left {
        display: grid;
        gap: 14px;
        flex: 1;
      }

      .toolbar-right {
        display: flex;
        gap: 10px;
      }
    `,
  ],
})
export class AdminToolbarComponent {}
