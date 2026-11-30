import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { cores, espaco, medidas, textoSobre } from '../tema/tokens';

type Props = {
  rotulo: string;
  aoTocar: () => void;
  variante?: 'principal' | 'secundario';
  dica?: string;
  estilo?: StyleProp<ViewStyle>;
};

/**
 * Botão do tema Mapuja.
 * Principal: fundo laranja, rótulo MARINHO (D1) e contorno marinho de 1 dp (D3).
 * Secundário: fundo laranja-claro, rótulo laranja-escuro (D4), contorno na cor da borda (D2).
 * Sempre recebe uma ação: botão sem função não existe no app.
 */
export function Botao({ rotulo, aoTocar, variante = 'principal', dica, estilo }: Props) {
  const principal = variante === 'principal';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityHint={dica}
      onPress={aoTocar}
      style={({ pressed }) => [
        styles.base,
        principal ? styles.principal : styles.secundario,
        pressed && styles.pressionado,
        estilo,
      ]}
    >
      <Text
        testID="botao-rotulo"
        style={[styles.rotulo, { color: principal ? textoSobre.laranja : textoSobre.laranjaClaro }]}
      >
        {rotulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: medidas.alturaBotao,
    minWidth: medidas.toqueMinimo,
    borderRadius: medidas.raioPilula,
    paddingHorizontal: espaco.xl,
    paddingVertical: espaco.m,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: medidas.contornoBotao,
  },
  principal: { backgroundColor: cores.laranja, borderColor: cores.marinho },
  secundario: { backgroundColor: cores.laranjaClaro, borderColor: cores.borda },
  pressionado: { opacity: 0.85 },
  rotulo: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
