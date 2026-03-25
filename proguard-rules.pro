# LimeCast (com.radiolimeltd.limecast) — R8 / ProGuard append rules for release minify.
# Applied via expo-build-properties `android.extraProguardRules`.

# --- React Native ---
-keep,allowobfuscation @interface com.facebook.proguard.annotations.DoNotStrip
-keep,allowobfuscation @interface com.facebook.proguard.annotations.KeepGettersAndSetters
-keep @com.facebook.proguard.annotations.DoNotStrip class *
-keepclassmembers class * {
    @com.facebook.proguard.annotations.DoNotStrip *;
}
-keepclassmembers class * {
    @com.facebook.common.internal.DoNotStrip *;
}
-keep class com.facebook.react.turbomodule.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.uimanager.** { *; }

# --- Hermes ---
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }

# --- Expo modules ---
-keep class expo.modules.** { *; }
-keepclassmembers class * {
  @expo.modules.core.interfaces.DoNotStrip *;
}
-keep @expo.modules.core.interfaces.DoNotStrip class *

# --- Reanimated & worklets ---
-keep class com.swmansion.reanimated.** { *; }
-keep class com.swmansion.worklets.** { *; }

# --- Gesture handler ---
-keep class com.swmansion.gesturehandler.** { *; }

# --- App ---
-keep class com.radiolimeltd.limecast.** { *; }

# --- OkHttp / Okio (RN networking) ---
-dontwarn okhttp3.**
-dontwarn okio.**

# --- AndroidX ---
-keep class androidx.** { *; }
-dontwarn androidx.**

# Stack traces (optional; remove -keepattributes LineNumberTable for smaller APK)
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile
