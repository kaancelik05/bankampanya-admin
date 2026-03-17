import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login-page.component').then((m) => m.LoginPageComponent),
  },
  {
    path: '',
    loadComponent: () => import('./core/layout/admin-shell.component').then((m) => m.AdminShellComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard-page.component').then((m) => m.DashboardPageComponent),
      },
      {
        path: 'campaigns',
        loadComponent: () => import('./features/campaigns/campaigns-page.component').then((m) => m.CampaignsPageComponent),
      },
      {
        path: 'campaigns/new',
        loadComponent: () => import('./features/campaigns/campaign-form-page.component').then((m) => m.CampaignFormPageComponent),
      },
      {
        path: 'campaigns/:id',
        loadComponent: () => import('./features/campaigns/campaign-form-page.component').then((m) => m.CampaignFormPageComponent),
      },
      {
        path: 'tracking',
        loadComponent: () => import('./features/tracking/tracking-page.component').then((m) => m.TrackingPageComponent),
      },
      {
        path: 'tracking/new',
        loadComponent: () => import('./features/tracking/tracking-form-page.component').then((m) => m.TrackingFormPageComponent),
      },
      {
        path: 'tracking/:id',
        loadComponent: () => import('./features/tracking/tracking-form-page.component').then((m) => m.TrackingFormPageComponent),
      },
      {
        path: 'credits',
        loadComponent: () => import('./features/credits/credits-page.component').then((m) => m.CreditsPageComponent),
      },
      {
        path: 'credits/new',
        loadComponent: () => import('./features/credits/credit-form-page.component').then((m) => m.CreditFormPageComponent),
      },
      {
        path: 'credits/:id',
        loadComponent: () => import('./features/credits/credit-form-page.component').then((m) => m.CreditFormPageComponent),
      },
      {
        path: 'notifications',
        loadComponent: () => import('./features/notifications/notifications-page.component').then((m) => m.NotificationsPageComponent),
      },
      {
        path: 'notifications/new',
        loadComponent: () => import('./features/notifications/notification-form-page.component').then((m) => m.NotificationFormPageComponent),
      },
      {
        path: 'notifications/:id',
        loadComponent: () => import('./features/notifications/notification-form-page.component').then((m) => m.NotificationFormPageComponent),
      },
      {
        path: 'assistant-content',
        loadComponent: () => import('./features/assistant/assistant-content-page.component').then((m) => m.AssistantContentPageComponent),
      },
      {
        path: 'assistant-content/new',
        loadComponent: () => import('./features/assistant/assistant-prompt-form-page.component').then((m) => m.AssistantPromptFormPageComponent),
      },
      {
        path: 'assistant-content/:id',
        loadComponent: () => import('./features/assistant/assistant-prompt-form-page.component').then((m) => m.AssistantPromptFormPageComponent),
      },
      {
        path: 'users',
        loadComponent: () => import('./features/users/users-page.component').then((m) => m.UsersPageComponent),
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings-page.component').then((m) => m.SettingsPageComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
