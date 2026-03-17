import { Component, computed, input } from '@angular/core';
import { AdminFormSubmitState, createAdminSubmitMessage } from './admin-form.helpers';

@Component({
  selector: 'app-admin-form-status-banner',
  standalone: true,
  template: `
    @if (message()) {
      <div class="submit-banner" [class.success]="state() === 'success'" [class.error]="state() === 'error'">
        {{ message() }}
      </div>
    }
  `,
  styles: [
    `
      .submit-banner {
        padding: 14px 16px;
        border-radius: 16px;
        font-weight: 700;
        border: 1px solid var(--border);
      }

      .submit-banner.success {
        background: #ecfdf3;
        color: #166534;
        border-color: #b7ebc6;
      }

      .submit-banner.error {
        background: #fff5f5;
        color: #b42318;
        border-color: #f3c0c0;
      }
    `,
  ],
})
export class AdminFormStatusBannerComponent {
  readonly state = input<AdminFormSubmitState>('idle');
  readonly successMessage = input('');
  readonly errorMessage = input('');

  protected readonly message = computed(() =>
    createAdminSubmitMessage(this.state(), {
      success: this.successMessage(),
      error: this.errorMessage(),
    }),
  );
}
