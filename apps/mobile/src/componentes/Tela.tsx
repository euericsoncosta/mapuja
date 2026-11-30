import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cores, espaco, medidas } from '../tema/tokens';

/** Contêiner de tela: rolagem só vertical, margens laterais e fundo creme. */
export function Tela({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.area} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: cores.creme },
  conteudo: { paddingHorizontal: medidas.margemLateral, paddingVertical: espaco.xl, gap: espaco.l },
});
