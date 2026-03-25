module.exports = function (api) {
  try {
    api.cache(true);
  } catch {
    // Metro's transform worker may pre-configure caching in some code paths
  }
  return {
    presets: ['babel-preset-expo'],
  };
};
