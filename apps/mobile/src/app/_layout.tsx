import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { cores } from '../tema/tokens';

export default function LayoutRaiz() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: cores.marinho,
          headerStyle: { backgroundColor: cores.creme },
          contentStyle: { backgroundColor: cores.creme },
          headerBackButtonDisplayMode: 'minimal',
        }}
      >
        <Stack.Screen name="(abas)" options={{ headerShown: false }} />
        <Stack.Screen name="estados" options={{ title: 'Estados da interface' }} />
      </Stack>
    </>
  );
}
