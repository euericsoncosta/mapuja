import { StyleSheet, Text, View } from 'react-native';
import { cores, espaco, texto } from '../tema/tokens';

/** Progresso em texto e em barra (a barra é decorativa; o texto diz tudo). */
export function BarraProgresso({ feitos, total, porcento }: { feitos: number; total: number; porcento: number }) {
  const rotulo = total ? `${feitos} de ${total} passos (${porcento}%)` : 'Nenhum passo ainda';
  return (
    <View style={styles.caixa} accessible accessibilityLabel={`Progresso: ${rotulo}`}>
      <View style={styles.trilho}>
        <View style={[styles.cheio, { width: `${porcento}%` }]} />
      </View>
      <Text style={texto.legenda}>{rotulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { gap: espaco.xs },
  trilho: {
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: cores.marinho,
    backgroundColor: cores.creme,
    overflow: 'hidden',
  },
  cheio: { height: '100%', backgroundColor: cores.marinho },
});
