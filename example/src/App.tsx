import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SlotText } from 'slot-text-react-native';

export default function App() {
  const [label, setLabel] = useState('Copy');
  const [count, setCount] = useState(0);
  const revertTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Declarative Copy -> Copied -> Copy. (Once the imperative roll lands, this
  // becomes a one-liner via the `flash()` ref method.)
  const onCopy = () => {
    setLabel('Copied');
    clearTimeout(revertTimer.current);
    revertTimer.current = setTimeout(() => setLabel('Copy'), 1000);
  };

  useEffect(() => () => clearTimeout(revertTimer.current), []);

  return (
    <View style={styles.container}>
      <Text style={styles.caption}>Tap to change the text</Text>

      {/* Flash pattern: rolls in "Copied", reverts after 1s */}
      <Pressable style={styles.button} onPress={onCopy}>
        <SlotText text={label} style={styles.label} />
      </Pressable>

      {/* Declarative demo: updates when the `text` prop changes */}
      <Pressable style={styles.button} onPress={() => setCount((c) => c + 1)}>
        <SlotText text={String(count).padStart(3, '0')} style={styles.label} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  caption: {
    color: '#9aa5b1',
    fontSize: 14,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#1f2933',
  },
  label: {
    fontFamily: 'Courier',
    fontSize: 28,
    color: '#ffffff',
  },
});
