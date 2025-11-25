import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('@pages/landing/landing').then((m) => m.Landing) },
  { path: 'login', loadComponent: () => import('@pages/login/login').then((m) => m.Login) },
  {
    path: 'register',
    loadComponent: () => import('@pages/register/register').then((m) => m.Register),
  },
  {
    path: 'dashboard',
    loadComponent: () => import('@pages/dashboard/dashboard').then((m) => m.Dashboard),
    children: [
      {
        path: 'create-proposal',
        loadComponent: () =>
          import('@pages/dashboard/proposal/layout/layout').then((m) => m.Layout),
        children: [
          {
            path: 'create-new',
            loadComponent: () =>
              import('@pages/dashboard/proposal/create-new/create-new').then((m) => m.CreateNew),
          },
          {
            path: 'ai-draft-preview',
            loadComponent: () =>
              import('@pages/dashboard/proposal/ai-draft-preview/ai-draft-preview').then(
                (m) => m.AiDraftPreview,
              ),
          },
          {
            path: 'editor',
            loadComponent: () =>
              import('@pages/dashboard/proposal/editor/editor').then((m) => m.Editor),
          },
          {
            path: 'view',
            loadComponent: () => import('@pages/dashboard/proposal/view/view').then((m) => m.View),
          },
          {
            path: '**',
            redirectTo: 'create-new',
            pathMatch: 'full',
          },
        ],
      },
      {
        path: 'your-proposals',
        loadComponent: () =>
          import('@pages/dashboard/your-proposals/your-proposals').then((m) => m.YourProposals),
      },
      {
        path: 'templates',
        loadComponent: () =>
          import('@pages/dashboard/templates/templates').then((m) => m.Templates),
      },
      {
        path: 'billing-and-subscription',
        loadComponent: () =>
          import('@pages/dashboard/billing-and-subscription/billing-and-subscription').then(
            (m) => m.BillingAndSubscription,
          ),
      },
      {
        path: 'settings',
        loadComponent: () => import('@pages/dashboard/settings/settings').then((m) => m.Settings),
        children: [
          {
            path: 'branding',
            loadComponent: () =>
              import('@pages/dashboard/settings/branding/branding').then((m) => m.Branding),
          },
          {
            path: 'danger-zone',
            loadComponent: () =>
              import('@pages/dashboard/settings/danger-zone/danger-zone').then((m) => m.DangerZone),
          },
          {
            path: 'notifications',
            loadComponent: () =>
              import('@pages/dashboard/settings/notifications/notifications').then(
                (m) => m.Notifications,
              ),
          },
        ],
      },
      { path: '**', redirectTo: 'your-proposals', pathMatch: 'full' },
    ],
  },
  {
    path: 'not-found',
    loadComponent: () => import('@pages/not-found/not-found').then((m) => m.NotFound),
  },
  { path: '**', redirectTo: 'not-found', pathMatch: 'full' },
];
