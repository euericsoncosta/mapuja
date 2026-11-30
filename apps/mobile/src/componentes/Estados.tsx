import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { cores, espaco, texto } from '../tema/tokens';
import { Botao } from './Botao';

export function EstadoCarregando({ mensagem = 'Carregando…' }: { mensagem?: string }) {
  return (
    <View style={styles.caixa} accessible accessibilityRole="progressbar" accessibilityLabel={mensagem}>
      <ActivityIndicator size="large" color={cores.marinho} />
      <Text style={texto.secundario}>{mensagem}</Text>
    </View>
  );
}

export function EstadoVazio({ titulo, mensagem }: { titulo: string; mensagem: string }) {
  return (
    <View style={styles.caixa}>
      <Ionicons name="search" size={32} color={cores.marinho} accessibilityElementsHidden importantForAccessibility="no" />
      <Text style={[texto.subtitulo, styles.centro]}>{titulo}</Text>
      <Text style={[texto.secundario, styles.centro]}>{mensagem}</Text>
    </View>
  );
}

export function EstadoErro({ mensagem, aoTentarDeNovo }: { mensagem: string; aoTentarDeNovo: () => void }) {
  return (
    <View style={styles.caixa}>
      <Ionicons name="alert-circle" size={32} color={cores.erro} accessibilityElementsHidden importantForAccessibility="no" />
      <Text accessibilityRole="alert" style={[texto.subtitulo, styles.centro, { color: cores.erro }]}>
        Algo deu errado
      </Text>
      <Text style={[texto.secundario, styles.centro]}>{mensagem}</Text>
      <Botao rotulo="Tentar de novo" aoTocar={aoTentarDeNovo} />
    </View>
  );
}

/** Aviso informativo: o conteúdo do app funciona sem internet. */
export function AvisoSemConexao() {
  return (
    <View style={styles.aviso} accessible accessibilityRole="alert" accessibilityLabel="Sem conexão. O conteúdo salvo no aparelho continua disponível.">
      <Ionicons name="cloud-offline" size={20} color={cores.marinho} />
      <Text style={[texto.corpo, styles.flex]}>Sem conexão. O conteúdo salvo no aparelho continua disponível.</Text>
    </View>
  );
}

export function EmConstrucao({ tela, fase }: { tela: string; fase: string }) {
  return (
    <View style={styles.caixa}>
      <Ionicons name="construct" size={32} color={cores.marinho} accessibilityElementsHidden importantForAccessibility="no" />
      <Text style={[texto.subtitulo, styles.centro]}>Em construção</Text>
      <Text style={[texto.secundario, styles.centro]}>
        {tela} chega na {fase}.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { alignItems: 'center', justifyContent: 'center', gap: espaco.m, paddingVertical: espaco.xxl },
  centro: { textAlign: 'center' },
  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.s,
    padding: espaco.m,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cores.marinho,
    backgroundColor: cores.azulClaro,
  },
  flex: { flex: 1 },
});
