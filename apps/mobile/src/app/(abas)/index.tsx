import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { CartaoItem } from '../../componentes/CartaoItem';
import { Campo } from '../../componentes/Campo';
import { AvisoSemConexao, EstadoErro, EstadoVazio } from '../../componentes/Estados';
import { Mascote } from '../../componentes/Mascote';
import { Tela } from '../../componentes/Tela';
import { useSemConexao } from '../../componentes/useSemConexao';
import { conteudo, itensVisiveis } from '../../conteudo';
import { categoriaParaDescobrir, ordenarPorInteresse, proximosPrazos } from '../../conteudo/busca';
import { usePreferencias } from '../../preferencias/PreferenciasContext';
import { cores, espaco, medidas, texto } from '../../tema/tokens';

export default function Inicio() {
  const { preferencias } = usePreferencias();
  const semConexao = useSemConexao();
  const [busca, setBusca] = useState('');
  const nomes = useMemo(() => new Map(conteudo.categorias.map((c) => [c.id, c.nome])), []);

  const itens = useMemo(
    () => ordenarPorInteresse(itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ }), preferencias),
    [preferencias],
  );
  const destaques = itens.filter((i) => i.destaque).slice(0, 3);
  const prazos = proximosPrazos(itens);
  const descobrir = categoriaParaDescobrir(conteudo.categorias, itens, preferencias.interesses);
  const exemploDescoberta = descobrir ? itens.find((i) => i.categoria === descobrir.id) : undefined;

  const pesquisar = () => {
    const q = busca.trim();
    if (q) router.navigate({ pathname: '/explorar', params: { q } });
  };

  if (conteudo.categorias.length === 0) {
    return (
      <Tela>
        <EstadoErro
          mensagem="O conteúdo do app não foi carregado. Feche e abra o app de novo."
          rotuloAcao="Abrir Explorar"
          aoTentarDeNovo={() => router.navigate('/explorar')}
        />
      </Tela>
    );
  }

  return (
    <Tela>
      <Mascote largura={110} />
      <Text accessibilityRole="header" style={texto.titulo}>
        Olá!
      </Text>
      <Text style={texto.secundario}>Que bom te ver por aqui!</Text>
      {semConexao ? (
        <AvisoSemConexao mensagem="Sem conexão. Todo o conteúdo funciona offline; só os links das fontes precisam de internet." />
      ) : null}

      <Campo
        rotulo="Buscar no Mapuja"
        rotuloOculto
        placeholder="Buscar no Mapuja"
        value={busca}
        onChangeText={setBusca}
        onSubmitEditing={pesquisar}
        returnKeyType="search"
        autoCorrect={false}
      />
      {busca.trim() ? <Botao rotulo={`Buscar “${busca.trim()}”`} aoTocar={pesquisar} /> : null}

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Destaques
      </Text>
      {destaques.length ? (
        destaques.map((item) => <CartaoItem key={item.id} item={item} nomeCategoria={nomes.get(item.categoria)} />)
      ) : (
        <EstadoVazio titulo="Sem destaques agora" mensagem="Quando o curador marcar destaques, eles aparecem aqui." />
      )}

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Prazos próximos
      </Text>
      {prazos.length ? (
        prazos.map((item) => (
          <CartaoItem key={item.id} item={item} nomeCategoria={nomes.get(item.categoria)} mostrarPrazo />
        ))
      ) : (
        <EstadoVazio titulo="Nenhum prazo próximo" mensagem="Quando houver inscrições com data, elas aparecem aqui." />
      )}

      {descobrir ? (
        <View style={styles.descoberta}>
          <Text accessibilityRole="header" style={texto.subtitulo}>
            Para descobrir: {descobrir.nome}
          </Text>
          <Text style={texto.corpo}>
            {exemploDescoberta
              ? `Que tal conhecer algo novo? Por exemplo: ${exemploDescoberta.titulo}`
              : 'Que tal conhecer algo novo?'}
          </Text>
          <Botao
            rotulo={`Ver ${descobrir.nome}`}
            aoTocar={() => router.navigate({ pathname: '/explorar', params: { categoria: descobrir.id } })}
          />
        </View>
      ) : null}
    </Tela>
  );
}

const styles = StyleSheet.create({
  descoberta: {
    gap: espaco.m,
    padding: espaco.l,
    borderRadius: medidas.raioCartao,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.azulClaro,
  },
});
