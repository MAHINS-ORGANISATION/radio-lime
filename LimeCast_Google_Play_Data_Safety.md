# LimeCast — Google Play Data safety form (guidance)

Use this as a checklist when completing the Data safety section in Play Console. Wording must match your **final** merged Android manifest and any future changes (for example if you add analytics or a backend). If in doubt, consult [Google Play policy for data safety](https://support.google.com/googleplay/android-developer/answer/10787469).

## Data collection and sharing (high level)

The LimeCast app is built so that **optional information the user enters** (profile fields, theme, onboarding state) is **stored on the device** for app functionality. The app **does not** embed third-party advertising or analytics SDKs that send user behaviour to RADIOLIME LTD.

For each Play Console data category, answer based on whether data is **transmitted off the device to your servers** or to third parties. If it is **only stored locally** and never sent to you, many categories can be answered as **not collected** for developer or third-party use. Always follow the form’s definitions (Google treats “collected” as transmitted off-device in most cases).

## Suggested answers by category (typical build, local-only profile)

### Location

- **Approximate location:** Not collected (app does not request location; location permissions are not used for this purpose).
- **Precise location:** Not collected.

### Personal info

If the user creates a **local profile** (name, email, phone, organisation) and that data **never leaves the device** except when the user themselves uses the system share sheet or another app:

- **Name, Email address, Phone number, Other user contact info:**  
  - Either **Not collected** (if you confirm nothing is transmitted to RADIOLIME LTD), **or** if Play’s questionnaire requires disclosure for on-device storage, use **Collected**, mark **Processed on device**, **Not shared**, purpose **App functionality** (PDF and in-app display), and **Users can request deletion** (delete profile in app or clear app data).

- **User IDs:** Not collected by the app for cross-app tracking (no account system in-app).

### Financial info

- **Not collected** (no in-app payments in this product as described).

### Health and fitness

- **Not collected.**

### Messages

- **Not collected** (no in-app messaging to your servers).

### Photos and videos

- **Not collected** (app does not read the photo library for core features; avoid declaring collection unless your shipped manifest or behaviour changes).

### Audio files

- **Not collected.**

### Files and docs

- **Not collected** by the developer for remote storage; order summaries are generated locally and may be shared only via the user’s chosen app (system share / print). If Play asks about files, describe **on-device generation** and **no upload to your backend** if true.

### Calendar

- **Not collected.**

### Contacts

- **Not collected.**

### App activity

- **Not collected** for analytics or advertising (no in-app analytics SDK in the described build). Do not claim “none” if you later add Firebase Analytics, crash reporting to your own server, etc.

### Web browsing

- **Not collected** for browsing history inside the app (in-app browser use for links is between the user and the site opened).

### App info and performance

- **Crash logs / Diagnostics:** If you rely **only** on Google Play’s pre-launch or Vitals data and do not integrate a custom crash SDK that sends data to you, you generally **do not** declare that as app-collected data in the same way; confirm current Play guidance. If you add Firebase Crashlytics or similar, declare **Collected**, purpose **Analytics** or **App functionality**, and list sharing.

### Device or other IDs

- **Not collected** for advertising ID or cross-app tracking in the described build. If the merged manifest or a dependency adds behaviour, update the form.

## Data security

- **In transit:** If the app only uses HTTPS for normal OS/store traffic and you do not operate your own API in this app, you can still indicate that data you **do** handle is encrypted in transit where applicable. If **no data is sent to you**, say so in the narrative where the form allows.
- **Users can request deletion:** Yes, for on-device data (in-app profile deletion and/or Android **Clear storage**).

## Optional: Data types you should **not** claim unless true

Do not declare categories your **shipped** app and backend do not use (for example health data, precise location, payment card numbers).

## Disclaimer

This file is **guidance only**, not legal advice. RADIOLIME LTD remains responsible for accurate Play Console declarations and for updating them when the app, SDKs, or backend change.
