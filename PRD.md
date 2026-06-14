# PRD: slot-text-react-native

> A React Native port of [`slot-text`](https://www.npmjs.com/package/slot-text) by Daniel Belyi —
> dependency-free, tactile, per-character "slot machine" text roll animations for tiny UI labels.

## Problem Statement

`slot-text` gives web developers a delightful, dependency-free way to animate short UI labels
(buttons, statuses, counters, commands) with a per-character "slot machine" roll — the classic
`Copy → Copied → Copy` microinteraction in one call. React Native developers have no equivalent.

The existing package is fundamentally a web-DOM utility: it relies on `document.createElement`,
`getComputedStyle`, `getBoundingClientRect`, CSS classes, and CSS transitions — none of which exist
in React Native. Its `slot-text/react` entry point is only a thin wrapper around the DOM engine, so
it works in `react-dom` (web) but breaks on iOS/Android native. A React Native developer who wants
this effect today must either embed a WebView (heavy, awkward for a single label) or hand-roll the
animation from scratch. There is no installable, well-documented, idiomatic RN library that delivers
the same tactile roll.

## Solution

A standalone, open-source, MIT-licensed npm package, `slot-text-react-native`, that brings the
slot-text aesthetic and API spirit to React Native. The animation concept ports cleanly even though
the implementation is entirely new: the package re-implements the per-character roll using
React Native primitives and `react-native-reanimated` (UI-thread animation with real springs).

Developers install the package, drop in a `<SlotText>` component, and get the same springy,
character-by-character roll — including the signature `chromatic()` rainbow color sweep and the
spam-safe `flash()` revert pattern. It is component-first (declarative, rolls when the `text` prop
changes) with an imperative `ref` escape hatch for `flash()`. It works in bare React Native and Expo,
on both the old and New (Fabric) architectures, and is accessible to screen readers out of the box.

## User Stories

1. As a React Native developer, I want to install a single npm package, so that I can add slot-machine text animations without building them from scratch.
2. As a React Native developer, I want a `<SlotText text="..." />` component that animates when the `text` prop changes, so that I can drive it declaratively from state like any other RN component.
3. As a React Native developer, I want the component to roll smoothly on the UI thread, so that the animation stays fluid even when the JS thread is busy.
4. As a React Native developer building a "Copy" button, I want a `flash("Copied")` method that rolls in new text and auto-reverts to the previous text, so that I can implement the classic `Copy → Copied → Copy` interaction in one call.
5. As a React Native developer, I want `flash()` to be spam-safe, so that repeated taps restart the revert timer instead of queuing extra rolls.
6. As a React Native developer, I want an explicit `set()`/prop change to cancel a pending `flash` revert, so that programmatic updates always win over a temporary flash.
7. As a React Native developer, I want to call `flash()` imperatively via a component ref, so that I can trigger temporary changes in response to events without lifting transient state.
8. As a React Native developer, I want to style the component with a standard `TextStyle` (`fontFamily`, `fontSize`, `color`, `fontWeight`), so that it looks consistent with my other `<Text>` elements.
9. As a React Native developer, I want the component to size the rolling cells and clip mask from my `fontSize`/`lineHeight`, so that text aligns correctly without manual measurement.
10. As a React Native developer using a font where the line box differs from the formula, I want the component to fall back to measuring layout, so that alignment still works when derivation is insufficient.
11. As a React Native developer, I want to choose the roll direction (`up`/`down`), so that the motion matches the semantics of my change (e.g. increment vs. decrement).
12. As a React Native developer, I want to tune the stagger between characters, so that I can control how quickly the roll cascades across the label.
13. As a React Native developer, I want to tune the per-character duration and exit timing, so that I can match the animation pacing to my app's feel.
14. As a React Native developer, I want the roll-in to use a spring with adjustable overshoot/bounce, so that the motion feels physical and native on device.
15. As a React Native developer, I want an optional spring config (`damping`, `stiffness`, `mass`), so that I can precisely tune the roll-in feel beyond a single bounce value.
16. As a React Native developer, I want per-character color control via a string or `(index, total) => string` function, so that I can color individual glyphs.
17. As a React Native developer, I want a built-in `chromatic()` helper, so that I can apply a rainbow per-character hue sweep without writing color math.
18. As a React Native developer, I want the tint to fade back to the base color (`colorFade`), so that a temporary highlight settles gracefully after the roll.
19. As a React Native developer, I want identical characters to be skipped (`skipUnchanged`) by default, so that only the characters that actually change animate.
20. As a React Native developer, I want to control interruption behavior (`interrupt: true` cuts off the in-flight roll; `interrupt: false` lets it finish then plays the latest, dropping duplicates), so that I can pick the right behavior for spam-prone buttons.
21. As a React Native developer, I want the library to work in Expo without extra native setup, so that I can use it in managed and bare Expo apps.
22. As a React Native developer, I want the library to work on both the old and New (Fabric) architecture, so that I don't have to migrate my app to adopt it.
23. As a React Native developer, I want `react-native-reanimated` declared as a peer dependency, so that my app controls its version and there's no duplicate-install conflict.
24. As a React Native developer, I want clear setup docs covering the Reanimated babel plugin, so that I can get the library running without guesswork.
25. As a screen-reader user, I want the animated label announced as a whole word (e.g. "Copied") rather than letter-by-letter, so that the interface remains understandable.
26. As a screen-reader user, I want the label's new value re-announced when it changes, so that I'm aware of state changes like "Copied".
27. As a user who has enabled "reduce motion", I want the text to change instantly instead of rolling, so that the app respects my accessibility preference.
28. As a React Native developer using monospace fonts, I want rock-solid alignment, so that numbers, statuses, and commands render crisply.
29. As a React Native developer using a proportional font, I want a documented best-effort/beta path, so that I know what to expect and can opt in knowingly.
30. As a React Native developer, I want TypeScript types for the component, its props/options, and the ref handle, so that I get autocomplete and type-safety.
31. As a React Native developer, I want a minimal, focused public API (`<SlotText>`, `chromatic()`, exported types), so that the surface is easy to learn and stays stable.
32. As a React Native developer evaluating the library, I want a README with quick start, an API table, an options table, and a demo GIF, so that I can judge fit in under a minute.
33. As a React Native developer, I want a runnable Expo example app showing the `Copy → Copied` flash and a chromatic demo, so that I can see and tweak the behavior locally.
34. As an open-source contributor, I want CI that runs lint, typecheck, tests, and build on pull requests, so that I can contribute with confidence that I haven't broken anything.
35. As a maintainer, I want a simple `prepublishOnly` build and manual `npm publish` flow, so that releasing v1 has low ceremony.
36. As a potential user, I want the README to credit the original `slot-text` and link it, so that I understand the lineage and can find the web version.
37. As a maintainer, I want the pure animation logic isolated from React Native rendering, so that I can unit-test diffing, stagger scheduling, flash/spam-safety, and color math without a running animation.
38. As a React Native developer, I want the component to clean up timers and animations on unmount, so that there are no leaks or "update after unmount" warnings.

## Implementation Decisions

### Distribution & identity
- **Standalone repository and unscoped npm package** named `slot-text-react-native`. Verify the name is free on npm before publishing. (The RN port shares no runtime code with the web version, so coupling them adds friction with no reuse.)
- Lives in its own git repo at a **sibling folder** to the web repo (`../slot-text-react-native`), not nested inside it, to avoid nested-git problems.
- **MIT license**, author **Viktor Rumenov**. README credits **Daniel Belyi** and links the original `slot-text` as the project this ports.
- Starting version **0.1.0** (signals pre-1.0/early).

### Animation backend & compatibility
- **`react-native-reanimated`** is the animation backend (UI-thread, native springs). Declared as a **peer dependency** (range `>=3.6 <5`) plus a dev dependency for the example app.
- Support **both old and New (Fabric) architecture**; target **RN `>=0.72`**; work out-of-the-box in **Expo**.
- Babel-plugin requirement documented in the README setup section.

### Public API
- **Component-first, declarative** primary API: `<SlotText text options style />`. It auto-rolls when the `text` prop changes.
- **Imperative `ref` handle** exposes `flash(text, options?)` for the spam-safe temporary-change pattern. The exported handle type is `SlotTextHandle`.
- **Styling** via a single standard RN `TextStyle` `style` prop. The component reads `fontSize`/`lineHeight` from it to size cells and the clip mask, and applies it to each character's `Text`.
- **Public exports:** `<SlotText>`, `SlotTextHandle` type, the props/options types, and `chromatic()`. No low-level DOM-style helpers (no RN equivalent), no `useSlotText` hook in v1.

### Rendering & motion model
- **Two-face swap** per cell (old glyph rolls out, new glyph rolls in — one step per change), matching the web version's identity; ~2 `Text` nodes per cell.
- **Cell height / vertical roll distance derived synchronously** from `lineHeight` (or `fontSize * 1.3` default) for no first-paint flicker; **async `onLayout` probe as fallback** when no `fontSize` is given.
- **Motion:** roll-**in** uses `withSpring` (the `bounce` option maps to overshoot via damping); roll-**out** uses `withTiming` with `duration`. The web `easing` option is replaced by an optional `spring` config (`{ damping, stiffness, mass }`).
- **Ported options:** `direction` (`up`/`down`), `stagger`, `duration`, `exitOffset`, `bounce`, `color` (`string | (index, total) => string`), `colorFade`, `skipUnchanged` (default true), `interrupt` (default true; `false` = let in-flight roll finish, then play latest, drop duplicates).

### Color
- **Full color parity** in v1: `color` (string or per-index function), animated `colorFade` (via `interpolateColor` on the UI thread back to the base color), and the **`chromatic()`** rainbow per-character hue-sweep helper.

### Font support
- **Monospace-first**: officially supported and recommended; equal cell widths, no async measurement needed, rock-solid.
- **Proportional fonts: documented best-effort / "beta"** via async measurement; clearly flagged with expected tradeoffs.

### Accessibility & motion preference
- Per-character cells are **hidden from assistive tech** (`accessibilityElementsHidden` / `importantForAccessibility="no-hide-descendants"`); the **container is accessible** with `accessibilityRole="text"` and `accessibilityLabel` set to the current full string, so screen readers announce the whole word and re-announce on change.
- **Respect reduced motion**: when `AccessibilityInfo.isReduceMotionEnabled()` is true, snap to the new text instantly instead of rolling.

### Internal architecture (deep modules)
- **`slot-core` (pure, framework-agnostic, deep module):** encapsulates all logic that does not depend on React Native rendering — character diffing, `skipUnchanged` resolution, per-character stagger scheduling, `flash` timer/revert + spam-safety state, `interrupt` resolution, and `chromatic()` / color resolution math. Simple, testable interface; rarely changes. This is the primary unit-tested surface.
- **`SlotText` component (shallow render layer):** consumes `slot-core`, owns the Reanimated shared values, renders the per-cell two-face layout, wires accessibility, derives/measures cell sizing, and exposes the imperative ref. Kept thin so most logic lives in the testable core.

### Build & tooling
- Scaffolded with **`create-react-native-library`** (sets up `react-native-builder-bob` for ESM+CJS+types, an **Expo example app**, TypeScript, lint, and GitHub Actions CI). Trim generated boilerplate.

### Release & CI
- **CI runs lint + typecheck + test + build** on PRs.
- **Manual publish** via `npm publish` with a `prepublishOnly` build (mirrors the web repo's simple flow). Automated releases deferred until the package has traction.

## Testing Decisions

**What makes a good test here:** tests assert **external behavior**, not implementation details. They exercise the public/observable contract (inputs → outputs, state transitions over time, rendered presence) and avoid asserting on private internals, exact animation frames, or Reanimated shared-value plumbing. Animation *correctness* (the actual motion/pixels) is verified **by hand in the Expo example app**, not via brittle frame assertions.

**Modules tested:**
- **`slot-core` (primary):** unit-tested with Jest. Covered behaviors:
  - Character diffing and `skipUnchanged` — only changed characters are marked to animate; identical characters are skipped.
  - Stagger scheduling — characters are scheduled with the configured inter-character delay.
  - `flash` timer/revert — rolls to new text then reverts to the previous text after the configured delay.
  - `flash` spam-safety — repeated `flash` calls restart the revert timer rather than queuing rolls.
  - `set`/prop-change cancels a pending revert.
  - `interrupt` resolution — `true` cuts off in-flight; `false` defers to after completion and drops duplicates.
  - `chromatic()` and color resolution — correct per-index color output for string and function inputs.
- **`SlotText` component (smoke):** `@testing-library/react-native` tests confirming it renders the given text, exposes a `flash` method on its ref, hides cells from accessibility while exposing a container `accessibilityLabel`, and cleans up on unmount without warnings.

**Prior art:** the framework-agnostic `slot-core` mirrors how the web `slot-text` repo separates pure logic from the DOM layer; component smoke tests follow standard `@testing-library/react-native` conventions generated by `create-react-native-library`.

## Out of Scope

- **True multi-glyph reel** (spinning through several intermediate characters before landing). v1 ships the two-face swap; reel mode is a possible v1.x option.
- **Full proportional-font parity** with synchronous exact-glyph measurement like the web version. v1 is monospace-first with proportional as documented beta.
- **`useSlotText` hook** and **low-level imperative per-cell animation helpers.** Possible later additions.
- **Automated release pipeline** (`release-it` / conventional changelog / publish-on-tag). v1 uses manual publish.
- **E2E tests** (Maestro/Detox). v1 relies on unit + smoke tests plus manual visual verification.
- **Pluggable animation backends** (e.g. an `Animated` fallback). v1 is Reanimated-only.
- **Recording the demo GIF** is a manual step performed by the maintainer on a simulator/device; the repo is prepared to host it in `assets/`.
- **Web/`react-dom` support.** That is the existing `slot-text` package; this package is RN-only (though it may run under react-native-web on web targets, that is not a supported guarantee).
- **Monorepo / shared-core package with the web version.** The two are independent repos.

## Further Notes

- The animation *concept* ports cleanly; the *code* does not — this is a clean-room reimplementation on RN primitives, not a fork of the web engine.
- Known per-character slot-animation tradeoffs (inherited from the technique, to be documented like the web README): lost kerning, no ligatures, joined scripts (Arabic/Devanagari) render isolated, ZWJ emoji sequences split into cells (single emoji fine), very tall display fonts may clip the roll mask.
- A demo GIF is critical for adoption (an animation library lives or dies on showing motion); README and `assets/` are structured around it even though recording is manual.
- **Publishing blocker noted during PRD creation:** the active `gh` account (`TamarawGuy`) has only READ permission on the existing `Danilaa1/slot-text` repo, the `ready-for-agent` label is not configured there, and the target `slot-text-react-native` repo does not exist yet. This PRD is captured to disk pending a decision on the issue-tracker destination.
