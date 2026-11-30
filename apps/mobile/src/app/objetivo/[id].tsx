import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BarraProgresso } from '../../componentes/BarraProgresso';
import { Botao } from '../../componentes/Botao';
import { Campo } from '../../componentes/Campo';
import { confirmar } from '../../componentes/confirmar';
import { EstadoErro } from '../../componentes/Estados';
import { Marcador } from '../../componentes/Marcador';
import { Tela } from '../../componentes/Tela';
import { useDados } from '../../dados/DadosContext';
import {
  adicionarPasso,
  alternarPasso,
  editarObjetivo,
  editarPasso,
  excluirObjetivo,
  progresso,
  removerPasso,
  renomearObjetivo,
} from '../../dados/operacoes';
import { cores, espaco, medidas, texto } from '../../tema/tokens';

export default function ObjetivoDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dados, aplicar } = useDados();
  const o = dados.objetivos.find((x) => x.id === id);
  const [titulo, setTitulo] = useState(o?.titulo ?? '');
  const [novoPasso, setNovoPasso] = useState('');
  const [editando, setEditando] = useState<{ id: string; texto: string } | null>(null);
  const voltar = () => (router.canGoBack() ? router.back() : router.replace('/agenda'));

  if (!o) {
    return (
      <Tela>
        <EstadoErro
          mensagem="Este objetivo não existe mais neste aparelho."
          rotuloAcao="Voltar"
          aoTentarDeNovo={voltar}
        />
      </Tela>
    );
  }
  const mudar = (f: Parameters<typeof editarObjetivo>[2]) => aplicar((d) => editarObjetivo(d, o.id, f)).catch(() => {});

  return (
    <Tela>
      <Campo
        rotulo="Objetivo"
        value={titulo}
        onChangeText={setTitulo}
        onEndEditing={() => titulo.trim() && mudar((x) => renomearObjetivo(x, titulo))}
        maxLength={120}
      />
      <BarraProgresso {...progresso(o)} />

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Passos
      </Text>
      {o.passos.length === 0 ? (
        <Text style={texto.secundario}>Nenhum passo ainda. Acrescente o primeiro abaixo.</Text>
      ) : null}
      {o.passos.map((p) =>
        editando?.id === p.id ? (
          <View key={p.id} style={styles.edicao}>
            <Campo
              rotulo="Editar passo"
              value={editando.texto}
              onChangeText={(t) => setEditando({ id: p.id, texto: t })}
            />
            <Botao
              rotulo="Salvar passo"
              aoTocar={() => {
                mudar((x) => editarPasso(x, p.id, editando.texto));
                setEditando(null);
              }}
            />
          </View>
        ) : (
          <View key={p.id} style={styles.passo}>
            <View style={styles.flex}>
              <Marcador
                rotulo={p.texto}
                marcado={p.feito}
                riscado
                aoTocar={() => mudar((x) => alternarPasso(x, p.id))}
              />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Editar passo ${p.texto}`}
              onPress={() => setEditando({ id: p.id, texto: p.texto })}
              style={styles.icone}
            >
              <Ionicons name="pencil" size={22} color={cores.marinho} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remover passo ${p.texto}`}
              onPress={async () =>
                (await confirmar('Remover passo?', p.texto, 'Remover')) && mudar((x) => removerPasso(x, p.id))
              }
              style={styles.icone}
            >
              <Ionicons name="trash-outline" size={22} color={cores.erro} />
            </Pressable>
          </View>
        ),
      )}
      <Campo rotulo="Novo passo" value={novoPasso} onChangeText={setNovoPasso} placeholder="Ex.: Ler o guia" />
      <Botao
        rotulo="Adicionar passo"
        variante="secundario"
        aoTocar={() => {
          if (!novoPasso.trim()) return;
          mudar((x) => adicionarPasso(x, novoPasso));
          setNovoPasso('');
        }}
      />
      <Botao
        rotulo="Excluir objetivo"
        variante="secundario"
        aoTocar={async () => {
          if (await confirmar('Excluir objetivo?', `${o.titulo} e todos os passos`, 'Excluir')) {
            await aplicar((d) => excluirObjetivo(d, o.id)).catch(() => {});
            voltar();
          }
        }}
      />
    </Tela>
  );
}

const styles = StyleSheet.create({
  passo: { flexDirection: 'row', alignItems: 'center', gap: espaco.xs },
  edicao: { gap: espaco.s },
  flex: { flex: 1 },
  icone: {
    minWidth: medidas.toqueMinimo,
    minHeight: medidas.toqueMinimo,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
