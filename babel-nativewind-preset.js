/**
 * NativeWind v4 ships a Babel preset via `react-native-css-interop/babel`.
 * That preset includes `react-native-worklets/plugin` for Reanimated 4+.
 *
 * This app is on React Native 0.76 + Reanimated 3.x, so we must not load that
 * plugin (it is either missing or incompatible and breaks Metro bundling).
 */
module.exports = function nativewindPreset(api, options) {
    const presetFactory = require('react-native-css-interop/babel');
    const preset = presetFactory(api, options) || {};

    const plugins = Array.isArray(preset.plugins) ? preset.plugins : [];
    const filteredPlugins = plugins.filter(
        (p) => !(typeof p === 'string' && p === 'react-native-worklets/plugin'),
    );

    return {
        ...preset,
        plugins: filteredPlugins,
    };
};
