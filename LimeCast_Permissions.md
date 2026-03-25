# LimeCast — Android permissions

## How to verify the definitive list

The **only authoritative list** is the **merged `AndroidManifest.xml`** from your **release** build (or the manifest generated after `npx expo prebuild` for the same configuration you ship). Dependency updates can add or remove entries. Before each Play submission, open the merged manifest or use **Android Studio > Merged Manifest** and reconcile this document.

## Permissions the app is designed to avoid

The project configuration explicitly **blocks** several sensitive permissions from being merged where Expo’s tooling respects `android.blockedPermissions` in `app.json`, including:

- `READ_EXTERNAL_STORAGE`  
- `WRITE_EXTERNAL_STORAGE`  
- `READ_MEDIA_IMAGES`  
- `READ_MEDIA_VIDEO`  
- `READ_MEDIA_AUDIO`  
- `ACCESS_MEDIA_LOCATION`  
- `RECORD_AUDIO`  
- `CAMERA`  
- `ACCESS_FINE_LOCATION`  
- `ACCESS_COARSE_LOCATION`  

The app does **not** use these for its core features (no camera capture, no microphone recording, no location tracking, no broad media-library access for the described flows).

## Permissions commonly present in Expo / React Native release builds

Many production APKs/AABs still declare **non-dangerous** or **install-time** permissions, for example:

- **`INTERNET`** — Used by the operating system and libraries for normal network access (updates, asset loading where applicable, WebView or linking behaviour). On modern Android this is usually **not** shown as a runtime prompt.  
- **`ACCESS_NETWORK_STATE`** — Sometimes added by dependencies to check connectivity.  
- **`VIBRATE`** — May appear if haptic feedback is used (`expo-haptics`).  

Exact names depend on the merged manifest.

## Dangerous / runtime permissions

For the described LimeCast build, **no broad dangerous permission** should be required for the main user journeys (browse, order flow, PDF via system share/print, mailto link). If Play Console or the merged manifest shows a dangerous permission you did not expect, trace it to a **dependency** or **config plugin** and either remove it or declare it accurately in **Data safety** and **App content**.

## iOS (if you ship on the App Store later)

iOS permission strings appear only for APIs that need them (camera, microphone, location, etc.). With the current feature set, you should **not** need usage-description keys for camera, mic, or photo library unless you add features that call those APIs.

## Summary

- **Designed:** No location, camera, microphone, or media-library access for core app logic; optional local profile and preferences only on device.  
- **Verify:** Always confirm **`INTERNET`** and any other lines in the **final merged manifest** for the build you upload to Google Play.
