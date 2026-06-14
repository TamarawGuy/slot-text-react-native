/**
 * Workaround for a React Native 0.83 jest-preset bug.
 *
 * The preset's `jest/mockComponent.js` helper reads
 * `RealComponent.prototype.constructor` to decide on a base class. RN's newer
 * `component(...)` definitions (e.g. `<Text>`) compile to arrow functions with
 * no `prototype`, so the default mock throws `Cannot read properties of
 * undefined (reading 'constructor')` the moment a test renders `<Text>`.
 *
 * We replace just the `<Text>` mock with a minimal host-component stand-in that
 * forwards props (including accessibility props), which is all our smoke tests
 * need. Remove this once the upstream preset guards against arrow components.
 */
jest.mock('react-native/Libraries/Text/Text', () => {
  const React = require('react');
  const MockText = React.forwardRef((props, ref) =>
    React.createElement('Text', { ...props, ref })
  );
  MockText.displayName = 'Text';
  return { __esModule: true, default: MockText };
});
