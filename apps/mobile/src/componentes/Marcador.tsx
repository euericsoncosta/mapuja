import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { cores, espaco, medidas, texto } from '../tema/tokens';

type Props = { rotulo: string; marcado: boolean; aoTocar: () => void; riscado?: boolean };

/** Caixa de seleção (concluído, passo feito). Estado dito pelo ícone e pelo leitor de tela, não só pela cor. */
export function Marcador({ rotulo, marcado, aoTocar, riscado }: Props) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: marcado }}
      accessibilityLabel={rotulo}
      onPress={aoTocar}
      style={styles.linha}
    >
      <Ionicons name={marcado ? 'checkbox' : 'square-outline'} size={28} color={cores.marinho} />
      <Text style={[texto.corpo, styles.flex, riscado && marcado && styles.riscado]}>{rotulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.s, minHeight: medidas.toqueMinimo },
  flex: { flex: 1 },
  riscado: { textDecorationLine: 'line-through', color: cores.cinzaTexto },
});
