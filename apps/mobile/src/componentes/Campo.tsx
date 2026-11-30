import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { cores, espaco, medidas, texto } from '../tema/tokens';

type Props = Omit<TextInputProps, 'style' | 'placeholderTextColor'> & {
  rotulo: string;
  /** Se verdadeiro, o rótulo existe só para o leitor de tela. */
  rotuloOculto?: boolean;
};

/** Campo de texto: contorno com contraste 3:1 (D2) e placeholder com 4,5:1 (D6). */
export function Campo({ rotulo, rotuloOculto, ...resto }: Props) {
  return (
    <View style={styles.caixa}>
      {!rotuloOculto && <Text style={styles.rotulo}>{rotulo}</Text>}
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.cinzaTexto}
        style={styles.campo}
        {...resto}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { gap: espaco.xs },
  rotulo: { ...texto.corpo, fontWeight: '700' },
  campo: {
    minHeight: medidas.toqueMinimo,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: medidas.raioCampo,
    backgroundColor: cores.creme,
    paddingHorizontal: espaco.l,
    paddingVertical: espaco.m,
    fontSize: 16,
    color: cores.marinho,
  },
});
