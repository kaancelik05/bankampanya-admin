# Bankampanya Admin

Angular 20 admin panel for managing Bankampanya content shown in mobile experiences.

## Scope
This project manages:
- campaigns
- tracking items
- credit offers
- notifications
- assistant prompt content
- dashboard summary views

## Tech stack
- Angular 20
- TypeScript
- standalone components + lazy routes
- reactive forms
- service + mapper seam for backend integration

## Project structure
- `src/app/core` — layout, models, service layer, API seam
- `src/app/features` — feature pages such as dashboard, campaigns, credits, tracking, notifications, assistant
- `src/app/shared/ui` — reusable admin UI components

## Current backend integration status
This project is no longer only mock-driven.
It is wired to the live ASP.NET backend through:
- `AdminApiService`
- `admin-api.models.ts`
- `admin-data.mapper.ts`
- `AdminDataService`

## Verified domains
- dashboard hydrate
- campaigns list/get/update/publish
- credits create/list
- notifications create/list
- tracking list/get/update
- assistant prompts create/list/update

## Local development
Install dependencies:
```bash
npm install
```

Run the dev server:
```bash
npm start
```

Local URL:
- `http://localhost:4200`

## Build
```bash
npm run build
```

## Notes
- the service/mapping layer normalizes enum/date/backend DTO differences centrally
- the current architecture is designed so backend changes mostly affect service internals, not feature pages
- the admin panel is desktop-first and aligned with the Bankampanya product design language
