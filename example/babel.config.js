const path = require('path');
const { getConfig } = require('react-native-builder-bob/babel-config');
const pkg = require('../package.json');

const root = path.resolve(__dirname, '..');

/**
 * Reanimated babel plugin setup.
 *
 * `slot-text-react-native` relies on `react-native-reanimated` (declared as a
 * peer dependency). Reanimated requires its worklets babel plugin to run last.
 *
 * In this Expo example we don't add it by hand: `babel-preset-expo`
 * automatically includes the worklets plugin (`react-native-worklets/plugin`)
 * when `react-native-reanimated` is installed, so the preset below is enough.
 *
 * Bare React Native consumers (no `babel-preset-expo`) must add it themselves,
 * as the LAST entry in their plugins array:
 *
 *   module.exports = {
 *     presets: ['module:@react-native/babel-preset'],
 *     plugins: ['react-native-worklets/plugin'], // reanimated >= 4
 *   };
 *
 * On reanimated 3.x the plugin is `react-native-reanimated/plugin` instead.
 */
module.exports = function (api) {
  api.cache(true);

  return getConfig(
    {
      presets: ['babel-preset-expo'],
    },
    { root, pkg }
  );
};
