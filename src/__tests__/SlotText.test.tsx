import { createRef } from 'react';
import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import { SlotText } from '../SlotText';
import type { SlotTextHandle } from '../types';

describe('<SlotText />', () => {
  it('renders the given text', async () => {
    await render(<SlotText text="Copy" />);
    expect(screen.getByText('Copy')).toBeTruthy();
  });

  it('exposes a flash method on its ref', async () => {
    const ref = createRef<SlotTextHandle>();
    await render(<SlotText ref={ref} text="Copy" />);
    expect(typeof ref.current?.flash).toBe('function');
  });

  it('labels the container for screen readers with the current text', async () => {
    await render(<SlotText text="Copied" />);
    expect(screen.getByLabelText('Copied')).toBeTruthy();
  });
});
