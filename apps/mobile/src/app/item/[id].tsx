import { router, Stack, useLocalSearchParams } from 'expo-router';
import type { ReactNode } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { BotaoSalvar } from '../../componentes/BotaoSalvar';
import { useDados } from '../../dados/DadosContext';
import { estaSalvo } from '../../dados/operacoes';
import { AvisoSemConexao, EstadoErro } from '../../componentes/Estados';
import { SeloPrazo } from '../../componentes/SeloPrazo';
import { SeloVerificacao } from '../../componentes/SeloVerificacao';
import { Tela } from '../../componentes/Tela';
import { ListaTexto, TextoMarkdown } from '../../componentes/TextoMarkdown';
import { useSemConexao } from '../../componentes/useSemConexao';
import { conteudo, itensVisiveis } from '../../conteudo';
import { trechos } from '../../conteudo/markdown';
import { dataBrasileira, dataHoraBrasileira, situacaoPrazo, situacaoVerificacao } from '../../conteudo/situacao';
import type { ItemConteudo } from '../../conteudo/tipos';
import { ETAPAS } from '../../preferencias/opcoes';
import { cores, espaco, medidas, texto } from '../../tema/tokens';

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <View style={styles.secao}>
      <Text accessibilityRole="header" style={texto.subtitulo}>
        {titulo}
      </Text>
      {children}
    </View>
  );
}

function Datas({ item }: { item: ItemConteudo }) {
  if (item.tipo === 'guia') return null;
  const verificacao = situacaoVerificacao(item);
  const prazo = situacaoPrazo(item);
  let aviso: string | null = null;
  if (verificacao === 'exemplo') aviso = 'Datas fictícias de EXEMPLO. Não valem para nada real.';
  else if (verificacao === 'vencido') aviso = 'A verificação venceu: as datas podem ter mudado. Confira na fonte.';
  else if (verificacao === 'aguardando') aviso = 'Ainda não verificado pelo curador.';

  return (
    <Secao titulo="Datas">
      {prazo === 'data_a_confirmar' ? (
        <Text style={texto.corpo}>A data oficial ainda não foi divulgada. Acompanhe pela fonte abaixo.</Text>
      ) : item.inscricao_fim ? (
        <>
          {aviso ? <Text style={[texto.corpo, styles.aviso]}>{aviso}</Text> : null}
          {item.inscricao_inicio ? (
            <Text style={texto.corpo}>Início das inscrições: {dataHoraBrasileira(item.inscricao_inicio)}</Text>
          ) : null}
          <Text style={texto.corpo}>Fim das inscrições: {dataHoraBrasileira(item.inscricao_fim)}</Text>
          <Text style={texto.legenda}>Horário de Fortaleza.</Text>
        </>
      ) : (
        <Text style={texto.corpo}>Sem data informada.{aviso ? ` ${aviso}` : ''}</Text>
      )}
    </Secao>
  );
}

export default function Detalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const semConexao = useSemConexao();
  const { dados } = useDados();
  const item = itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ }).find((i) => i.id === id);

  if (!item) {
    return (
      <Tela>
        <EstadoErro
          mensagem="Este conteúdo não foi encontrado. Ele pode ter sido removido ou ainda não foi verificado."
          rotuloAcao="Voltar"
          aoTentarDeNovo={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      </Tela>
    );
  }

  const verificacao = situacaoVerificacao(item);
  const categoria = conteudo.categorias.find((c) => c.id === item.categoria)?.nome ?? item.categoria;
  const publico = item.publico.map((p) => ETAPAS.find((e) => e.id === p)?.nome ?? p).join(', ');
  const abrirFonte = () => {
    if (item.fonte_url) Linking.openURL(item.fonte_url).catch(() => {});
  };

  return (
    <Tela>
      <Stack.Screen options={{ title: categoria }} />
      <SeloVerificacao situacao={verificacao} verificadoEm={item.verificado_em} />
      <SeloPrazo
        situacao={situacaoPrazo(item)}
        inscricaoInicio={item.inscricao_inicio}
        inscricaoFim={item.inscricao_fim}
      />
      <Text accessibilityRole="header" style={texto.titulo}>
        {item.titulo}
      </Text>
      <Text style={texto.secundario}>{item.resumo}</Text>
      <Text style={texto.legenda}>Para: {publico}</Text>
      <BotaoSalvar itemId={item.id} titulo={item.titulo} />
      {estaSalvo(dados, item.id) && item.tipo !== 'guia' ? (
        <Botao
          rotulo="Adicionar à agenda"
          variante="secundario"
          dica="Mostra um rascunho do compromisso antes de adicionar"
          aoTocar={() => router.push({ pathname: '/sugestao/[itemId]', params: { itemId: item.id } })}
        />
      ) : null}

      <Secao titulo="Explicação">
        <TextoMarkdown md={item.corpo} />
      </Secao>

      {item.etapas.length ? (
        <Secao titulo="Etapas">
          <ListaTexto ordenada itens={item.etapas.map((e) => trechos(e))} />
        </Secao>
      ) : null}

      {item.requisitos.length ? (
        <Secao titulo="Requisitos">
          <ListaTexto ordenada={false} itens={item.requisitos.map((r) => trechos(r))} />
        </Secao>
      ) : null}

      <Datas item={item} />

      <Secao titulo="Fonte">
        {item.fonte_url ? (
          <>
            <Text style={texto.corpo}>{item.fonte_nome ?? 'Fonte oficial'}</Text>
            {semConexao ? (
              <AvisoSemConexao mensagem="Sem conexão. O link da fonte precisa de internet; o resto desta página funciona offline." />
            ) : null}
            <Botao
              rotulo={verificacao === 'exemplo' ? 'Abrir fonte (site de exemplo)' : 'Abrir fonte oficial'}
              variante="secundario"
              dica={`Abre ${item.fonte_url} no navegador`}
              aoTocar={abrirFonte}
            />
          </>
        ) : (
          <Text style={texto.corpo}>
            Sem link público. Origem informada pelo curador: {item.origem_referencia ?? 'não informada'}.
          </Text>
        )}
        {item.origem_referencia && item.fonte_url ? (
          <Text style={texto.legenda}>Origem: {item.origem_referencia}</Text>
        ) : null}
        <Text style={[texto.corpo, styles.verificacao]}>
          {verificacao === 'exemplo'
            ? 'Última verificação: não verificado (item EXEMPLO).'
            : item.verificado_em
              ? `Última verificação: ${dataBrasileira(item.verificado_em)}${item.responsavel_cadastro ? `, por ${item.responsavel_cadastro}` : ''}.`
              : 'Última verificação: ainda não verificado.'}
        </Text>
      </Secao>
    </Tela>
  );
}

const styles = StyleSheet.create({
  secao: {
    gap: espaco.s,
    paddingTop: espaco.m,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
  },
  aviso: {
    color: cores.exemploTexto,
    fontWeight: '700',
    backgroundColor: cores.exemploFundo,
    padding: espaco.s,
    borderRadius: 8,
  },
  verificacao: { fontWeight: '700', minHeight: medidas.toqueMinimo / 2 },
});
