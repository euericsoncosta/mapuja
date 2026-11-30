import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import type { SituacaoVerificacao } from '../conteudo/situacao';
import { dataBrasileira } from '../conteudo/situacao';
import { cores, espaco } from '../tema/tokens';

type Props = { situacao: SituacaoVerificacao; verificadoEm?: string | null };

const config: Record<
  SituacaoVerificacao,
  { rotulo: string; frente: string; fundo: string; icone: keyof typeof Ionicons.glyphMap }
> = {
  verificado: { rotulo: 'Verificado', frente: cores.sucesso, fundo: cores.sucessoFundo, icone: 'checkmark-circle' },
  vencido: {
    rotulo: 'Verificação vencida: confira na fonte',
    frente: cores.erro,
    fundo: cores.erroFundo,
    icone: 'alert-circle',
  },
  exemplo: {
    rotulo: 'EXEMPLO: não é informação real',
    frente: cores.exemploTexto,
    fundo: cores.exemploFundo,
    icone: 'flask',
  },
  aguardando: {
    rotulo: 'Aguardando verificação (só aparece em desenvolvimento)',
    frente: cores.marinho,
    fundo: cores.azulClaro,
    icone: 'time',
  },
};

/** Selo de verificação. A situação é dita em texto, nunca só pela cor. */
export function SeloVerificacao({ situacao, verificadoEm }: Props) {
  const c = config[situacao];
  const rotulo =
    situacao === 'verificado' && verificadoEm ? `${c.rotulo} em ${dataBrasileira(verificadoEm)}` : c.rotulo;
  return (
    <View
      accessible
      accessibilityLabel={`Selo: ${rotulo}`}
      style={[styles.selo, { backgroundColor: c.fundo, borderColor: c.frente }]}
    >
      <Ionicons name={c.icone} size={18} color={c.frente} />
      <Text style={[styles.texto, { color: c.frente }]}>{rotulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  selo: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexWrap: 'wrap',
    gap: espaco.xs,
    paddingHorizontal: espaco.s,
    paddingVertical: espaco.xs,
    borderRadius: 8,
    borderWidth: 1,
    maxWidth: '100%',
  },
  texto: { fontSize: 14, fontWeight: '700', flexShrink: 1 },
});
