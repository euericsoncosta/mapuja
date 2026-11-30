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

export function EstadoVazio({
  titulo,
  mensagem,
  acao,
}: {
  titulo: string;
  mensagem: string;
  acao?: { rotulo: string; aoTocar: () => void };
}) {
  return (
    <View style={styles.caixa}>
      <Ionicons name="search" size={32} color={cores.marinho} accessibilityElementsHidden importantForAccessibility="no" />
      <Text style={[texto.subtitulo, styles.centro]}>{titulo}</Text>
      <Text style={[texto.secundario, styles.centro]}>{mensagem}</Text>
      {acao ? <Botao rotulo={acao.rotulo} variante="secundario" aoTocar={acao.aoTocar} /> : null}
    </View>
  );
}

export function EstadoErro({
  mensagem,
  aoTentarDeNovo,
  rotuloAcao = 'Tentar de novo',
}: {
  mensagem: string;
  aoTentarDeNovo: () => void;
  rotuloAcao?: string;
}) {
  return (
    <View style={styles.caixa}>
      <Ionicons name="alert-circle" size={32} color={cores.erro} accessibilityElementsHidden importantForAccessibility="no" />
      <Text accessibilityRole="alert" style={[texto.subtitulo, styles.centro, { color: cores.erro }]}>
        Algo deu errado
      </Text>
      <Text style={[texto.secundario, styles.centro]}>{mensagem}</Text>
      <Botao rotulo={rotuloAcao} aoTocar={aoTentarDeNovo} />
    </View>
  );
}

const MENSAGEM_SEM_CONEXAO = 'Sem conexão. O conteúdo salvo no aparelho continua disponível.';

/** Aviso informativo: o conteúdo do app funciona sem internet. */
export function AvisoSemConexao({ mensagem = MENSAGEM_SEM_CONEXAO }: { mensagem?: string }) {
  return (
    <View style={styles.aviso} accessible accessibilityRole="alert" accessibilityLabel={mensagem}>
      <Ionicons name="cloud-offline" size={20} color={cores.marinho} />
      <Text style={[texto.corpo, styles.flex]}>{mensagem}</Text>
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
