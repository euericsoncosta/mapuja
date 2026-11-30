import { Pressable, StyleSheet, Text } from 'react-native';
import { cores, espaco, medidas } from '../tema/tokens';

type Props = {
  rotulo: string;
  selecionado: boolean;
  aoTocar: () => void;
  /** "radio" para escolha única, "checkbox" para várias. */
  papel?: 'radio' | 'checkbox' | 'button';
};

/** Opção selecionável (filtro, etapa, interesse). Alvo mínimo de 48 dp; quebra linha, nunca rola para o lado. */
export function Chip({ rotulo, selecionado, aoTocar, papel = 'button' }: Props) {
  const estado = papel === 'button' ? { selected: selecionado } : { checked: selecionado };
  return (
    <Pressable
      accessibilityRole={papel}
      accessibilityState={estado}
      accessibilityLabel={rotulo}
      onPress={aoTocar}
      style={({ pressed }) => [
        styles.chip,
        selecionado ? styles.ligado : styles.desligado,
        pressed && styles.pressionado,
      ]}
    >
      <Text testID="chip-rotulo" style={[styles.texto, { color: selecionado ? cores.creme : cores.marinho }]}>
        {selecionado ? `✓ ${rotulo}` : rotulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: medidas.toqueMinimo,
    minWidth: medidas.toqueMinimo,
    paddingHorizontal: espaco.l,
    paddingVertical: espaco.s,
    borderRadius: medidas.raioPilula,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: '100%',
  },
  ligado: { backgroundColor: cores.marinho, borderColor: cores.marinho },
  desligado: { backgroundColor: cores.creme, borderColor: cores.borda },
  pressionado: { opacity: 0.85 },
  texto: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
