import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { situacaoPrazo, situacaoVerificacao, dataBrasileira } from '../conteudo/situacao';
import type { ItemConteudo } from '../conteudo/tipos';
import { cores, espaco, medidas, texto } from '../tema/tokens';
import { BotaoSalvar } from './BotaoSalvar';
import { SeloPrazo } from './SeloPrazo';
import { SeloVerificacao } from './SeloVerificacao';

type Props = { item: ItemConteudo; nomeCategoria?: string; mostrarPrazo?: boolean };

/** Cartão de conteúdo que abre o detalhe. Selos sempre em texto. */
export function CartaoItem({ item, nomeCategoria, mostrarPrazo }: Props) {
  const verificacao = situacaoVerificacao(item);
  const prazo = situacaoPrazo(item);
  const dataFicticia = verificacao === 'exemplo' && mostrarPrazo && item.inscricao_fim;
  return (
    <View style={styles.cartao}>
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Abre o conteúdo completo"
        onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
        style={({ pressed }) => [styles.conteudo, pressed && styles.pressionado]}
      >
        <SeloVerificacao situacao={verificacao} verificadoEm={item.verificado_em} />
        <SeloPrazo situacao={prazo} inscricaoInicio={item.inscricao_inicio} inscricaoFim={item.inscricao_fim} />
        {nomeCategoria ? <Text style={texto.legenda}>{nomeCategoria}</Text> : null}
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={texto.secundario}>{item.resumo}</Text>
        {dataFicticia ? (
          <Text style={styles.ficticia}>Data fictícia de EXEMPLO: {dataBrasileira(item.inscricao_fim!)}</Text>
        ) : null}
        <View style={styles.rodape}>
          <Text style={styles.abrir}>Ver detalhes ›</Text>
        </View>
      </Pressable>
      <BotaoSalvar itemId={item.id} titulo={item.titulo} />
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: medidas.raioCartao,
    backgroundColor: cores.creme,
    padding: espaco.l,
    gap: espaco.m,
  },
  conteudo: { gap: espaco.s, minHeight: medidas.toqueMinimo, borderRadius: 8 },
  pressionado: { backgroundColor: cores.azulClaro },
  titulo: { ...texto.corpo, fontSize: 18, fontWeight: '700' },
  ficticia: { ...texto.legenda, color: cores.exemploTexto, fontWeight: '700' },
  rodape: { alignItems: 'flex-end' },
  abrir: { fontSize: 16, fontWeight: '700', color: cores.laranjaEscuro },
});
