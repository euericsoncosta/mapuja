import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DadosProvider } from '../dados/DadosContext';
import { cores } from '../tema/tokens';

export default function LayoutRaiz() {
  return (
    <DadosProvider>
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
        <Stack.Screen name="salvos" options={{ title: 'Salvos' }} />
        <Stack.Screen name="sugestao/[itemId]" options={{ title: 'Adicionar à agenda' }} />
        <Stack.Screen name="compromisso/novo" options={{ title: 'Novo compromisso' }} />
        <Stack.Screen name="compromisso/[id]" options={{ title: 'Editar compromisso' }} />
        <Stack.Screen name="objetivo/novo" options={{ title: 'Novo objetivo' }} />
        <Stack.Screen name="objetivo/[id]" options={{ title: 'Objetivo' }} />
        <Stack.Screen name="estados" options={{ title: 'Estados da interface' }} />
      </Stack>
    </DadosProvider>
  );
}
