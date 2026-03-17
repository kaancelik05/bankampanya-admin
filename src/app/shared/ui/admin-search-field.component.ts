import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-admin-search-field',
  standalone: true,
  template: `
    <div class="search-field">
      <span>⌕</span>
      <input [value]="value()" (input)="valueChange.emit($any($event.target).value)" [placeholder]="placeholder()" />
    </div>
  `,
  styles: [
    `
      .search-field {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px 16px;
        border: 1px solid var(--border);
        border-radius: 16px;
        background: var(--surface-alt);
      }

      .search-field span {
        color: var(--primary);
        font-weight: 900;
      }

      .search-field input {
        border: none;
        outline: none;
        background: transparent;
        width: 100%;
        color: var(--navy);
      }
    `,
  ],
})
export class AdminSearchFieldComponent {
  value = input('');
  placeholder = input('Ara');
  valueChange = output<string>();
}
