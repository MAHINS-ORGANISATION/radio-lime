/* eslint-env node */
/**
 * Extends static app.json for EAS/Android: package name, SDK 35, R8, path aliases.
 * Uses Expo's ({ config }) contract so app.json remains the source of truth.
 */
const fs = require('fs');
const path = require('path');

const proguardPath = path.join(__dirname, 'proguard-rules.pro');
const extraProguardRules = fs.readFileSync(proguardPath, 'utf8');

module.exports = ({ config }) => {
  const basePlugins = (config.plugins || []).filter(
    (p) => p !== 'expo-build-properties' && !(Array.isArray(p) && p[0] === 'expo-build-properties')
  );

  const plugins = [
    ...basePlugins,
    [
      'expo-build-properties',
      {
        android: {
          compileSdkVersion: 35,
          targetSdkVersion: 35,
          buildToolsVersion: '35.0.0',
          enableMinifyInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
          networkInspector: false,
          extraProguardRules,
        },
      },
    ],
  ];

  return {
    ...config,
    android: {
      ...config.android,
      package: 'com.radiolimeltd.limecast',
      /** Increment for each Play Console upload. */
      versionCode: 1,
    },
    plugins,
    experiments: {
      ...config.experiments,
      tsconfigPaths: true,
    },
    extra: {
      ...config.extra,
      eas: {
        ...config.extra?.eas,
      },
    },
  };
};
