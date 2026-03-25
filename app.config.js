const fs = require('fs');
const path = require('path');

/**
 * Dynamic Expo config: Android SDK 35, R8/ProGuard, merges on top of app.json.
 */
module.exports = ({ config }) => {
  const rulesPath = path.join(__dirname, 'proguard-rules.pro');
  const extraProguardRules = fs.existsSync(rulesPath) ? fs.readFileSync(rulesPath, 'utf8') : '';

  const plugins = config.plugins || [];
  const withoutBuildProps = plugins.filter(
    (p) => !(Array.isArray(p) && p[0] === 'expo-build-properties')
  );

  return {
    ...config,
    name: 'LimeCast',
    slug: config.slug || 'lime-cast',
    plugins: [
      ...withoutBuildProps,
      [
        'expo-build-properties',
        {
          android: {
            compileSdkVersion: 35,
            targetSdkVersion: 35,
            buildToolsVersion: '35.0.0',
            minSdkVersion: 24,
            enableMinifyInReleaseBuilds: true,
            enableShrinkResourcesInReleaseBuilds: true,
            extraProguardRules,
            /** Reduces dev-oriented networking tooling in release pipelines */
            networkInspector: false,
          },
        },
      ],
    ],
    android: {
      ...config.android,
      package: 'com.radiolimeltd.limecast',
      versionCode: config.android?.versionCode ?? 1,
    },
  };
};
