import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CartaoItem } from '../../componentes/CartaoItem';
import { CabecalhoBusca } from '../../componentes/CabecalhoBusca';
import { Chip } from '../../componentes/Chip';
import { EstadoErro, EstadoVazio } from '../../componentes/Estados';
import { Tela } from '../../componentes/Tela';
import { useDados } from '../../dados/DadosContext';
import { router } from 'expo-router';
import { conteudo, itensVisiveis } from '../../conteudo';
import {
  buscar,
  filtrar,
  FILTROS_VAZIOS,
  OPCOES_SITUACAO,
  ordenarPorInteresse,
  situacaoFiltro,
  type Filtros,
} from '../../conteudo/busca';
import { ETAPAS } from '../../preferencias/opcoes';
import { usePreferencias } from '../../preferencias/PreferenciasContext';
import { cores, espaco, medidas, texto } from '../../tema/tokens';

const ICONES: Record<string, keyof typeof Ionicons.glyphMap> = {
  enem: 'document-text-outline',
  'sisu-prouni': 'school-outline',
  uece: 'business-outline',
  olimpiadas: 'trophy-outline',
  estagio: 'briefcase-outline',
  cursos: 'book-outline',
  faculdades: 'library-outline',
};

export default function Explorar() {
  const params = useLocalSearchParams<{ q?: string; categoria?: string }>();
  const { preferencias } = usePreferencias();
  const { dados } = useDados();
  const [busca, setBusca] = useState(params.q ?? '');
  const [filtros, setFiltros] = useState<Filtros>({ ...FILTROS_VAZIOS, categoria: params.categoria ?? null });

  // Quando a Início manda uma busca ou categoria, aplica aqui.
  useEffect(() => {
    if (params.q !== undefined) setBusca(params.q);
  }, [params.q]);
  useEffect(() => {
    if (params.categoria !== undefined) setFiltros((f) => ({ ...f, categoria: params.categoria ?? null }));
  }, [params.categoria]);

  const base = useMemo(
    () => ordenarPorInteresse(itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ }), preferencias),
    [preferencias],
  );
  const resultado = useMemo(() => filtrar(buscar(base, busca, conteudo.categorias), filtros), [base, busca, filtros]);
  const nomes = new Map(conteudo.categorias.map((c) => [c.id, c.nome]));
  const situacoesPresentes = new Set(base.map((i) => situacaoFiltro(i)));
  const opcoesSituacao = OPCOES_SITUACAO.filter((o) => situacoesPresentes.has(o.id) || filtros.situacao === o.id);
  const algumFiltro = Boolean(busca.trim() || filtros.categoria || filtros.etapa || filtros.situacao);

  const limpar = () => {
    setBusca('');
    setFiltros(FILTROS_VAZIOS);
  };
  const alternar = <K extends keyof Filtros>(chave: K, valor: Filtros[K]) =>
    setFiltros((f) => ({ ...f, [chave]: f[chave] === valor ? null : valor }));

  if (conteudo.categorias.length === 0) {
    return (
      <Tela>
        <EstadoErro
          mensagem="As categorias não foram carregadas."
          aoTentarDeNovo={limpar}
          rotuloAcao="Limpar filtros"
        />
      </Tela>
    );
  }

  return (
    <Tela>
      <CabecalhoBusca
        titulo="Explorar"
        subtitulo="Busca sem acento: “estagio” acha “Estágio”."
        busca={busca}
        aoBuscar={setBusca}
      />
      <Chip
        rotulo={`Meus salvos (${dados.salvos.length})`}
        selecionado={false}
        aoTocar={() => router.push('/salvos')}
      />

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Categorias
      </Text>
      <View style={styles.grade}>
        {conteudo.categorias.map((c) => {
          const ativa = filtros.categoria === c.id;
          return (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              accessibilityState={{ selected: ativa }}
              accessibilityLabel={`Categoria ${c.nome}`}
              onPress={() => alternar('categoria', c.id)}
              style={[styles.categoria, ativa && styles.categoriaAtiva]}
            >
              <Ionicons name={ICONES[c.id] ?? 'folder-outline'} size={28} color={ativa ? cores.creme : cores.marinho} />
              <Text style={[styles.nomeCategoria, { color: ativa ? cores.creme : cores.marinho }]}>
                {ativa ? `✓ ${c.nome}` : c.nome}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Etapa de ensino
      </Text>
      <View style={styles.chips}>
        {ETAPAS.map((e) => (
          <Chip
            key={e.id}
            rotulo={e.nome}
            selecionado={filtros.etapa === e.id}
            aoTocar={() => alternar('etapa', e.id)}
          />
        ))}
      </View>

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Situação
      </Text>
      <View style={styles.chips}>
        {opcoesSituacao.map((o) => (
          <Chip
            key={o.id}
            rotulo={o.nome}
            selecionado={filtros.situacao === o.id}
            aoTocar={() => alternar('situacao', o.id)}
          />
        ))}
      </View>

      <View style={styles.resumo}>
        <Text accessibilityLiveRegion="polite" style={[texto.corpo, styles.flex]}>
          {resultado.length === 1 ? '1 item' : `${resultado.length} itens`}
        </Text>
        {algumFiltro ? <Chip rotulo="Limpar filtros" selecionado={false} aoTocar={limpar} /> : null}
      </View>

      {resultado.length === 0 ? (
        <EstadoVazio
          titulo="Nada encontrado"
          mensagem="Nenhum item com essa busca e esses filtros."
          acao={{ rotulo: 'Limpar filtros', aoTocar: limpar }}
        />
      ) : (
        resultado.map((item) => <CartaoItem key={item.id} item={item} nomeCategoria={nomes.get(item.categoria)} />)
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s },
  categoria: {
    flexGrow: 1,
    flexBasis: 140,
    minHeight: 88,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.xs,
    padding: espaco.m,
    borderRadius: medidas.raioCartao,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.creme,
  },
  categoriaAtiva: { backgroundColor: cores.marinho, borderColor: cores.marinho },
  nomeCategoria: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s },
  resumo: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: espaco.s },
  flex: { flexGrow: 1 },
});
