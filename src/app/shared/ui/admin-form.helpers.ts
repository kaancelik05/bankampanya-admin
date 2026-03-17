export type AdminFormSubmitState = 'idle' | 'submitting' | 'success' | 'error';

export const createAdminSubmitMessage = (
  state: AdminFormSubmitState,
  messages: { success: string; error: string },
) => {
  switch (state) {
    case 'success':
      return messages.success;
    case 'error':
      return messages.error;
    default:
      return '';
  }
};
