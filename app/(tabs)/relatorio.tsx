import { Stack } from 'expo-router';

import { StyleSheet, View } from 'react-native';

import { ScreenContent } from '@/components/ScreenContent';

export default function Home() {
  return (

    
    <>
      <Stack.Screen options={{ title: 'Relatorio' }} />
      <View style={styles.container}>
        <ScreenContent path="app/(tabs)/relatorio.tsx" title="relatorio" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
});
