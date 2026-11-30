import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { Cartao } from '../../componentes/Cartao';
import { EstadoErro } from '../../componentes/Estados';
import { Tela } from '../../componentes/Tela';
import { conteudo, itensVisiveis } from '../../conteudo';
import { useDados } from '../../dados/DadosContext';
import { formatarData, formatarHora } from '../../dados/datas';
import { NOMES_TIPO } from '../../dados/esquema';
import { criarCompromisso } from '../../dados/operacoes';
import { sugerirCompromisso } from '../../dados/sugestao';
import { cores, texto } from '../../tema/tokens';

/** Mostra o RASCUNHO do compromisso. Só cria depois de o estudante confirmar. */
export default function Sugestao() {
  const { itemId } = useLocalSearchParams<{ itemId: string }>();
  const { aplicar } = useDados();
  const item = itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ }).find((i) => i.id === itemId);
  const voltar = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (!item) {
    return (
      <Tela>
        <EstadoErro mensagem="Este conteúdo não está mais no app." rotuloAcao="Voltar" aoTentarDeNovo={voltar} />
      </Tela>
    );
  }
  const s = sugerirCompromisso(item);
  if (s.tipo === 'indisponivel') {
    return (
      <Tela>
        <Text accessibilityRole="header" style={texto.titulo}>
          Sem data para sugerir
        </Text>
        <Text style={texto.corpo}>{s.motivo}</Text>
        <Botao
          rotulo="Criar um compromisso meu"
          aoTocar={() => router.replace({ pathname: '/compromisso/novo', params: { itemId: item.id } })}
        />
        <Botao rotulo="Voltar" variante="secundario" aoTocar={voltar} />
      </Tela>
    );
  }
  const r = s.rascunho;
  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Rascunho do compromisso
      </Text>
      <Text style={texto.secundario}>Nada foi adicionado ainda. Confira e confirme.</Text>
      <Cartao>
        <Text style={styles.titulo}>{r.titulo}</Text>
        <Text style={texto.corpo}>Tipo: {NOMES_TIPO[r.tipo]}</Text>
        <Text style={texto.corpo}>
          Data: {formatarData(r.data)}
          {r.hora ? ` às ${formatarHora(r.hora)}` : ''} (horário de Fortaleza)
        </Text>
        <Text style={texto.legenda}>Data tirada da fonte verificada do conteúdo.</Text>
      </Cartao>
      <Botao
        rotulo="Confirmar e adicionar"
        aoTocar={async () => {
          await aplicar((d) => criarCompromisso(d, r)).catch(() => {});
          router.replace('/agenda');
        }}
      />
      <Botao
        rotulo="Editar antes de adicionar"
        variante="secundario"
        aoTocar={() =>
          router.replace({
            pathname: '/compromisso/novo',
            params: { ...r, hora: r.hora ?? undefined, itemId: r.itemId ?? undefined },
          })
        }
      />
      <Botao rotulo="Cancelar" variante="secundario" aoTocar={voltar} />
    </Tela>
  );
}

const styles = StyleSheet.create({ titulo: { ...texto.corpo, fontWeight: '700', fontSize: 18, color: cores.marinho } });
