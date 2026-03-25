# Google Play Console Help — LimeCast (answers)

App: **LimeCast** (`com.radiolimeltd.limecast`)

## Your app's core functionality

### 1) Does your app function differently based on a user's geolocation or language? If yes, why?
**No.** The app does not use location APIs and has no locale/language-based feature gating. Content and UI are the same regardless of geolocation or device language (theme can follow system settings).

### 2) Have you uploaded all Proof of Permission for any intellectual property that appears in your app?
**Not applicable / Yes (where relevant).** The app’s branding, text, and imagery are owned/created for the app and/or used under appropriate licenses. It also uses common open‑source UI assets (e.g., Ionicons via Expo vector icons and Google Fonts via `@expo-google-fonts/*`) which do not require separate “proof of permission” uploads in typical cases.

## User Data, 3rd Party Code, and SDKs

### 3) What SDKs does your app use and why? (max 700 characters)
Built with **Expo + React Native** and **expo-router** for navigation. Uses: **React Navigation** (tabs/drawer UI), **AsyncStorage** (stores onboarding, theme, optional local profile on device), **expo-linking** (mailto link), **expo-web-browser** (in-app browser for external links), **expo-print** + **expo-sharing** (generate and share/save an order summary PDF), **expo-image** (images), **expo-haptics** (tactile feedback), and standard Expo modules (constants, fonts, system UI, status bar).

### 4) Explain how you ensure that any 3rd party code and SDKs used in your app comply with our policies. (max 700 characters)
We restrict dependencies to reputable libraries (Expo/React Navigation) and keep them updated. We review requested permissions and explicitly block sensitive Android permissions (camera, mic, location, broad storage/media). No advertising SDKs or behavioural analytics SDKs are included. Data such as theme, onboarding state, and the optional profile is stored locally via AsyncStorage and is not transmitted to a backend by the app. External actions (email/browser/share) use OS‑provided intents/sheets.

## Content and demo

### 5) Intellectual property
LimeCast content (brand name, logo, UI copy, service descriptions, show schedule, and blog entries) is provided for the app by **RADIOLIME LTD**. Third‑party open‑source components are used under their respective licenses (e.g., Ionicons/Expo, Google Fonts).

### 6) Please select the statement that applies to you
Select the option that matches: **“I own the rights to the content in my app or I have permission/licenses to use it.”**

### 7) Please upload a video demo of your app
We will upload a screen recording demonstrating: onboarding → Home → Shows → Blog (open an article) → Order flow (select services, add notes) → generate/share PDF summary → Settings (theme) → Profile (create/delete local profile) → Contact (opens mail app).

## Developer account and core functionality (repeat)

### 8) Did somebody register this developer account on your behalf? If so, please explain why. (max 700 characters)
**No.** The developer account was registered and is controlled by the app’s owner/publisher. No third party registered the account on our behalf.

### 9) Does your app function differently based on a user's geolocation or language? If yes, why?
**No.** Same answer as Q1.

### 10) Have you uploaded all Proof of Permission for any intellectual property that appears in your app?
**Not applicable / Yes (where relevant).** Same answer as Q2.

