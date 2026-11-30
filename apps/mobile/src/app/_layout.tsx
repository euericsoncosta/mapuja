import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PreferenciasProvider } from '../preferencias/PreferenciasContext';
import { cores } from '../tema/tokens';

export default function LayoutRaiz() {
  return (
    <PreferenciasProvider>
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
        <Stack.Screen name="item/[id]" options={{ title: 'Conteúdo' }} />
        <Stack.Screen name="boas-vindas" options={{ title: 'Suas escolhas' }} />
        <Stack.Screen name="estados" options={{ title: 'Estados da interface' }} />
      </Stack>
    </PreferenciasProvider>
  );
}
