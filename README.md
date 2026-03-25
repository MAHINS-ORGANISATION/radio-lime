# Radio Lime (LimeCast)

Studio companion app for **RADIOLIME LTD**, built with [Expo](https://expo.dev) (SDK 54), React Native, and [Expo Router](https://docs.expo.dev/router/introduction/). Android package: `com.radiolimeltd.limecast`.

## Repository

Source of truth for this codebase: **[MAHINS-ORGANISATION / radio-lime](https://github.com/MAHINS-ORGANISATION/radio-lime)**.

## Requirements

- Node.js (LTS recommended)
- npm

## Quick start

```bash
npm install
npx expo start
```

Use the Expo CLI prompts to open Android, iOS, or web. For device testing, follow [Expo’s workflow docs](https://docs.expo.dev/workflow/overview/).

## Scripts

| Command | Description |
|--------|-------------|
| `npm start` | Start the Expo dev server |
| `npm run android` | Start with Android target |
| `npm run ios` | Start with iOS target |
| `npm run web` | Start for web |
| `npm run lint` | Run ESLint |
| `npm run eas:android` | EAS production Android build (requires [EAS CLI](https://docs.expo.dev/build/setup/) and Expo account) |

## Project layout

- `app/` — file-based routes (screens, tabs, onboarding)
- `components/` — shared UI
- `constants/` — copy, theme, and static assets mapping
- `lib/` — storage helpers, PDF generation
- `app.config.js` — dynamic Expo config (Android package, SDK 35, ProGuard)
- `eas.json` — EAS build profiles

## Security and signing

This repository may include a packaged keystore archive for organization backup (`@radiolime__lime-cast.jks.zip`). **Treat it as highly sensitive:** use a **private** repository, limit org/repo access, and never fork or mirror publicly. Prefer [EAS credentials](https://docs.expo.dev/app-signing/app-credentials/) or a dedicated secrets store for production signing. Rotate keys if the archive is ever exposed. Do not commit Play service account JSON or ad-hoc `credentials.json` unless your org explicitly approves and secures the repo.

## Store and policy copy

Markdown drafts for Play Console and policies live in the repo root (`LimeCast_*.md`). Regenerate or edit them before publication if features change.

## Contributing

Use feature branches, keep commits focused, and run `npm run lint` before opening a pull request. Follow the organization’s review and access policies.

## License

Copyright is held by the publishing organization. All rights reserved unless the organization adds an explicit open-source license.
