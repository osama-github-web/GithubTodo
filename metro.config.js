const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Add polyfill to suppress warnings early in the bundle
config.serializer = {
  ...config.serializer,
  getPolyfills: () => [
    ...require('expo/metro-config/build/polyfills/index.js'),
    path.resolve(__dirname, 'polyfill.js'),
  ],
};

module.exports = config;
