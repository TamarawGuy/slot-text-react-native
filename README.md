# slot-text-react-native

> Dependency-free, tactile per-character "slot machine" text roll animations for tiny UI labels in React Native.

A React Native port of [`slot-text`](https://www.npmjs.com/package/slot-text) by
[Daniel Belyi](https://github.com/Danilaa1). The web original is a DOM utility; this is a
clean-room reimplementation on React Native primitives and
[`react-native-reanimated`](https://docs.swmansion.com/react-native-reanimated/) (UI-thread
springs), so the springy `Copy → Copied → Copy` microinteraction works on iOS, Android, and Expo.

> [!NOTE]
> **Pre-release (`0.1.0`).** The public API is `<SlotText>` + `chromatic()`. The per-character
> roll animation is still being built — at this version `<SlotText>` renders and updates its text
> and exposes the imperative `flash` handle, without the animated roll yet.

## Installation

```sh
npm install slot-text-react-native react-native-reanimated
```

`react-native-reanimated` is a **peer dependency** (`>=3.6 <5`) — your app controls its version.
Follow Reanimated's own [installation guide](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/).

### Babel setup (required by Reanimated)

Reanimated needs its worklets babel plugin, and it must be the **last** plugin in the list.

- **Expo:** `babel-preset-expo` adds the plugin automatically once
  `react-native-reanimated` is installed — nothing else to do.
- **Bare React Native:**

  ```js
  // babel.config.js
  module.exports = {
    presets: ['module:@react-native/babel-preset'],
    plugins: ['react-native-worklets/plugin'], // reanimated >= 4
    // On reanimated 3.x use 'react-native-reanimated/plugin' instead.
  };
  ```

## Usage

```tsx
import { useRef } from 'react';
import { Pressable } from 'react-native';
import { SlotText, type SlotTextHandle } from 'slot-text-react-native';

function CopyButton() {
  const ref = useRef<SlotTextHandle>(null);

  return (
    <Pressable onPress={() => ref.current?.flash('Copied')}>
      <SlotText ref={ref} text="Copy" style={{ fontFamily: 'Courier', fontSize: 24 }} />
    </Pressable>
  );
}
```

`<SlotText>` rolls when its `text` prop changes (declarative), and the `flash(text)` ref method
rolls in temporary text and auto-reverts — the spam-safe `Copy → Copied → Copy` pattern.

Monospace fonts are first-class; proportional fonts are documented best-effort/beta.

## Example app

A runnable Expo example lives in [`example/`](example/) and doubles as the manual visual-test
harness:

```sh
yarn
yarn example start   # then press i / a, or open in Expo Go
```

## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## Credits

- Ported from [`slot-text`](https://www.npmjs.com/package/slot-text) by
  [Daniel Belyi](https://github.com/Danilaa1) — the project this brings to React Native.
- Scaffolded with [create-react-native-library](https://github.com/callstack/react-native-builder-bob).

## License

MIT © [Viktor Rumenov](https://github.com/TamarawGuy)
