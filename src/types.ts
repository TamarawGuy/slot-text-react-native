import type { StyleProp, TextStyle } from 'react-native';

/** Direction the characters roll when the text changes. */
export type SlotTextDirection = 'up' | 'down';

/** Fine-grained spring tuning for the roll-in motion. */
export interface SlotTextSpringConfig {
  damping?: number;
  stiffness?: number;
  mass?: number;
}

/**
 * Per-character color. Either a single color string applied to every glyph, or
 * a resolver called once per character: `(index, total) => color`.
 */
export type SlotTextColor = string | ((index: number, total: number) => string);

/** Animation/behavior options shared by the `<SlotText>` prop API and `flash()`. */
export interface SlotTextOptions {
  /** Roll direction. @default 'up' */
  direction?: SlotTextDirection;
  /** Inter-character delay (ms) for the cascade. */
  stagger?: number;
  /** Per-character roll-in duration (ms). */
  duration?: number;
  /** Extra vertical offset (px) applied to the outgoing glyph. */
  exitOffset?: number;
  /** Spring overshoot, mapped to damping. */
  bounce?: number;
  /** Precise spring config; overrides `bounce` when provided. */
  spring?: SlotTextSpringConfig;
  /** Per-character color (string or resolver). */
  color?: SlotTextColor;
  /** Fade the tint back to the base color after the roll. */
  colorFade?: boolean;
  /** Skip characters that did not change. @default true */
  skipUnchanged?: boolean;
  /** Cut off an in-flight roll (`true`) vs. let it finish then play the latest (`false`). @default true */
  interrupt?: boolean;
}

/** Props for the `<SlotText>` component. */
export interface SlotTextProps extends SlotTextOptions {
  /** The text to display. The component rolls when this changes. */
  text: string;
  /** Standard RN text style; `fontSize`/`lineHeight` drive cell sizing. */
  style?: StyleProp<TextStyle>;
  /** Overrides the screen-reader label (defaults to the current `text`). */
  accessibilityLabel?: string;
}

/** Imperative handle exposed via `ref`. */
export interface SlotTextHandle {
  /** Roll to `text`, then auto-revert to the previous value. Spam-safe. */
  flash: (text: string, options?: SlotTextOptions) => void;
}
