import { useRef, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { TrueSheet } from '@lodev09/react-native-true-sheet';

const App = () => {
  const sheet = useRef<TrueSheet>(null);
  const [isMounted, setMounted] = useState(true);

  const dismissThenUnmount = () => {
    sheet.current?.dismiss();
    setTimeout(() => setMounted(false), 100);
  };

  return (
    <View style={{ flex: 1, paddingTop: 80, gap: 12 }}>
      <Button title="Mount" onPress={() => setMounted(true)} />
      <Button title="Present" onPress={() => sheet.current?.present()} />
      <Button title="Unmount" onPress={() => setMounted(false)} />
      <Button title="Dismiss then unmount" onPress={dismissThenUnmount} />
      {isMounted && (
        <TrueSheet ref={sheet} detents={['auto']} dimmed={false} backgroundColor="#1b2a49">
          <View style={{ padding: 24, gap: 12 }}>
            {['One', 'Two', 'Three', 'Four'].map((label) => (
              <View key={label} style={{ padding: 20, backgroundColor: '#f2c14e' }}>
                <Text>{label}</Text>
              </View>
            ))}
          </View>
        </TrueSheet>
      )}
    </View>
  );
};

export default App;
