// Extends app.json with values that come from the environment (CI or a local shell).
module.exports = ({ config }) => {
  const mapsKey = process.env.GOOGLE_MAPS_API_KEY;
  const org = process.env.SENTRY_ORG;
  const project = process.env.SENTRY_PROJECT;
  const sentry = org && org !== 'none' ? { organization: org, project } : {};

  return {
    ...config,
    plugins: [...(config.plugins ?? []), ['@sentry/react-native/expo', sentry]],
    android: {
      ...config.android,
      package: 'com.waqt.alkhayr',
      versionCode: Number(process.env.BUILD_NUMBER ?? 1),
      ...(mapsKey ? { config: { googleMaps: { apiKey: mapsKey } } } : {}),
    },
  };
};
