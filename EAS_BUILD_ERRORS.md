# EAS Build Errors & Solutions

This document lists common EAS / Expo build issues and what this repo does about them.

---

## Current project — fixes applied (LimeCast)

| Topic | What we did |
|--------|-------------|
| **Android package** | `com.radiolimeltd.limecast` via `app.config.js` |
| **compile / target SDK 35** | `expo-build-properties` in `app.config.js` |
| **R8 minify + shrink resources** | `enableMinifyInReleaseBuilds`, `enableShrinkResourcesInReleaseBuilds` |
| **ProGuard rules** | Root `proguard-rules.pro` appended via `extraProguardRules` |
| **Debuggable** | EAS `production` uses **release** (`bundleRelease`); Android `release` is not debuggable by default |
| **`expo-build-properties` resolution** | Listed in `dependencies` (not only devDependencies) |
| **`@/` imports** | `babel.config.js` + `babel-plugin-module-resolver` in `dependencies`, `tsconfig` `baseUrl`, `experiments.tsconfigPaths` |
| **`app.json` + `app.config.js`** | `app.config.js` uses `({ config }) => ({ ...config, ... })` so Expo merges static config correctly |
| **Version code / `appVersionSource`** | `android.versionCode` in `app.config.js`; `eas.json` → `cli.appVersionSource`: `"local"` |
| **`NODE_ENV=production` in EAS** | Not set in `eas.json` `env` (avoids install-only-devDeps surprises) |
| **IDE / Cursor / sockets in archive** | `.easignore` excludes `.cursor/`, `.vscode/`, `*.sock`, logs |
| **Git** | Repository root is this app folder (`git rev-parse --show-toplevel` → `lime-cast`) |

### Sensitive / developer leakage (Android)

- Source was scanned for hardcoded LAN IPs, `localhost`, and device identifiers; none found in app code.
- Do **not** commit keystores, `.env` secrets, or Cursor/VS Code workspace paths you care about; `.gitignore` / `.easignore` help block common cases.
- **Production JS** is minified; `__DEV__` is false in release bundles (Metro).

### Build AAB (Play Store)

1. Install CLI: `npm i -g eas-cli` (or `npx eas-cli`).
2. Log in: `eas login`.
3. Link project (once): `eas init` — adds `extra.eas.projectId` to `app.json` (merge into config as needed).
4. Android credentials: `eas credentials` (first time).
5. Build:  
   `eas build --platform android --profile production`  
   Profile uses `buildType: "app-bundle"` → **`.aab`**.

Bump **`version`** in `app.json` and **`android.versionCode`** in `app.config.js` before each Play upload.

---

## Historical errors (reference)

### 1. EAS Credentials Permission Error
**Error:** `Entity not authorized` when running `eas credentials`  
**Solution:** Correct Expo account; set `projectId` via `eas init` under `extra.eas.projectId`.

### 2. Expo Build Properties Plugin Error
**Error:** `PluginError: Failed to resolve plugin for module "expo-build-properties"`  
**Solution:** Keep `expo-build-properties` in **`dependencies`**.

### 3. Path Alias Resolution Error
**Error:** `Unable to resolve module @/...`  
**Solution:** `babel-plugin-module-resolver` + `babel.config.js`, `baseUrl` in `tsconfig.json`, `experiments.tsconfigPaths: true`.

### 4. Blog Syntax Error
**Error:** `'import' and 'export' may only appear at the top level`  
**Solution:** Remove stray code blocks after refactors.

### 5. Expo Doctor / dependency warnings
**Solution:** `npx expo-doctor`; `npx expo install --fix` where appropriate; use `expo.install.exclude` for intentional newer packages.

### 6. NODE_ENV Production Warning
**Solution:** Do not set `env.NODE_ENV: "production"` in `eas.json` unless you intend devDependencies to be omitted on the worker.

### 7. Version Code Warning
**Error:** `android.versionCode` ignored when `appVersionSource` is `"remote"`  
**Solution:** Use `"local"` in `eas.json` and control `versionCode` in config.

### 8. Babel Plugin Module Resolver Missing
**Solution:** `babel-plugin-module-resolver` in **`dependencies`**.

---

## Key takeaways

- Build-time plugins used during EAS prebuild/bundle should live in **`dependencies`** when in doubt.
- Path aliases need **Babel + TypeScript + Metro** alignment (`tsconfigPaths` experiment).
- Prefer **`app.config.js` `({ config })`** when keeping **`app.json`**.
- Use **`.easignore`** so local IDE/agent files never enter the EAS upload tarball.
