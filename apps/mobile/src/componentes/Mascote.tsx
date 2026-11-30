import { Image, StyleSheet, View } from 'react-native';

type Props = { largura?: number };

/**
 * Mascote (PROVISÓRIO: vetorizado da imagem; aprovado como provisório em 30/11/2026).
 * Decorativo: oculto para leitor de tela e nunca o único portador de informação.
 */
export function Mascote({ largura = 120 }: Props) {
  return (
    <View
      testID="mascote"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.caixa}
    >
      <Image
        source={require('../../assets/mascote/mascote.png')}
        style={{ width: largura, height: largura * PROPORCAO }}
        resizeMode="contain"
      />
    </View>
  );
}

/** altura / largura do desenho (viewBox 1347 x 893). */
const PROPORCAO = 893 / 1347;

const styles = StyleSheet.create({ caixa: { alignSelf: 'center' } });
