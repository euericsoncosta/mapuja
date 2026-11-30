import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import type { SituacaoPrazo } from '../conteudo/situacao';
import { dataHoraBrasileira } from '../conteudo/situacao';
import { cores, espaco } from '../tema/tokens';

type Props = { situacao: SituacaoPrazo; inscricaoFim?: string | null; inscricaoInicio?: string | null };

type Config = { rotulo: string; frente: string; fundo: string; icone: keyof typeof Ionicons.glyphMap };

/** Rótulo do prazo. "Aberto" só existe para item verificado (garantido por situacaoPrazo). */
export function rotuloPrazo({ situacao, inscricaoFim, inscricaoInicio }: Props): string | null {
  switch (situacao) {
    case 'aberto':
      return inscricaoFim ? `Inscrições abertas até ${dataHoraBrasileira(inscricaoFim)}` : 'Inscrições abertas';
    case 'em_breve':
      return inscricaoInicio ? `Inscrições a partir de ${dataHoraBrasileira(inscricaoInicio)}` : 'Inscrições em breve';
    case 'encerrado':
      return 'Inscrições encerradas';
    case 'data_a_confirmar':
      return 'Data a confirmar: a data oficial ainda não saiu';
    default:
      return null; // guia (sem prazo) e item não confirmado não ganham selo de prazo
  }
}

function configPara(situacao: SituacaoPrazo): Omit<Config, 'rotulo'> {
  if (situacao === 'aberto') return { frente: cores.sucesso, fundo: cores.sucessoFundo, icone: 'calendar' };
  if (situacao === 'encerrado') return { frente: cores.cinzaTexto, fundo: cores.creme, icone: 'calendar-clear' };
  return { frente: cores.marinho, fundo: cores.azulClaro, icone: 'help-circle' };
}

/** Selo do prazo. A situação é dita em texto, nunca só pela cor. */
export function SeloPrazo(props: Props) {
  const rotulo = rotuloPrazo(props);
  if (!rotulo) return null;
  const c = configPara(props.situacao);
  return (
    <View
      accessible
      accessibilityLabel={`Prazo: ${rotulo}`}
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
    gap: espaco.xs,
    paddingHorizontal: espaco.s,
    paddingVertical: espaco.xs,
    borderRadius: 8,
    borderWidth: 1,
    maxWidth: '100%',
  },
  texto: { fontSize: 14, fontWeight: '700', flexShrink: 1 },
});
