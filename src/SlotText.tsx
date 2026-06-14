import { forwardRef, useImperativeHandle } from 'react';
import { Text } from 'react-native';
import type { SlotTextHandle, SlotTextProps } from './types';

/**
 * Placeholder implementation: renders the text statically and exposes the
 * imperative `flash` handle. The per-character roll animation lands in a later
 * slice; this exists so the build graph (types, ESM/CJS output, example app)
 * is real end-to-end.
 */
export const SlotText = forwardRef<SlotTextHandle, SlotTextProps>(
  function SlotTextRender({ text, style, accessibilityLabel }, ref) {
    useImperativeHandle(
      ref,
      () => ({
        flash: () => {
          // No-op until the animation core is implemented.
        },
      }),
      []
    );

    return (
      <Text
        accessibilityRole="text"
        accessibilityLabel={accessibilityLabel ?? text}
        style={style}
      >
        {text}
      </Text>
    );
  }
);

SlotText.displayName = 'SlotText';
