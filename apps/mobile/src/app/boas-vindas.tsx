import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Botao } from '../componentes/Botao';
import { Chip } from '../componentes/Chip';
import { Mascote } from '../componentes/Mascote';
import { Tela } from '../componentes/Tela';
import type { Publico } from '../conteudo/tipos';
import { ETAPAS, INTERESSES } from '../preferencias/opcoes';
import { usePreferencias } from '../preferencias/PreferenciasContext';
import { cores, espaco, texto } from '../tema/tokens';

/** Primeiro acesso em 2 passos: etapa de ensino e interesses. Fica só no aparelho; sem conta e sem dado pessoal. */
export default function BoasVindas() {
  const { editar } = useLocalSearchParams<{ editar?: string }>();
  const { preferencias, guardar } = usePreferencias();
  const [passo, setPasso] = useState<1 | 2>(1);
  const [etapa, setEtapa] = useState<Publico | null>(preferencias.etapa);
  const [interesses, setInteresses] = useState<string[]>(preferencias.interesses);
  const [erro, setErro] = useState<string | null>(null);

  const concluir = async (e: Publico | null, i: string[]) => {
    setErro(null);
    try {
      await guardar({ concluido: true, etapa: e, interesses: i });
      if (editar) router.back();
      else router.replace('/');
    } catch {
      setErro('Não foi possível guardar no aparelho. Tente de novo.');
    }
  };

  const alternar = (id: string) =>
    setInteresses((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));

  return (
    <Tela>
      <Mascote largura={96} />
      <Text style={texto.legenda}>Passo {passo} de 2</Text>
      {passo === 1 ? (
        <>
          <Text accessibilityRole="header" style={texto.titulo}>
            Em que etapa você está?
          </Text>
          <Text style={texto.secundario}>Serve só para ordenar o conteúdo. Fica guardado neste aparelho.</Text>
          <View accessibilityRole="radiogroup" style={styles.grade}>
            {ETAPAS.map((e) => (
              <Chip
                key={e.id}
                papel="radio"
                rotulo={e.nome}
                selecionado={etapa === e.id}
                aoTocar={() => setEtapa(e.id)}
              />
            ))}
            <Chip
              papel="radio"
              rotulo="Prefiro não dizer"
              selecionado={etapa === null}
              aoTocar={() => setEtapa(null)}
            />
          </View>
          <Botao rotulo="Continuar" aoTocar={() => setPasso(2)} />
        </>
      ) : (
        <>
          <Text accessibilityRole="header" style={texto.titulo}>
            Quais são seus interesses?
          </Text>
          <Text style={texto.secundario}>
            Escolha quantos quiser, ou nenhum. Eles só mudam a ordem: nenhum conteúdo fica escondido.
          </Text>
          <View style={styles.grade}>
            {INTERESSES.map((i) => (
              <Chip
                key={i.id}
                papel="checkbox"
                rotulo={i.nome}
                selecionado={interesses.includes(i.id)}
                aoTocar={() => alternar(i.id)}
              />
            ))}
          </View>
          {erro ? (
            <Text accessibilityRole="alert" style={[texto.corpo, { color: cores.erro }]}>
              {erro}
            </Text>
          ) : null}
          <Botao rotulo={editar ? 'Salvar escolhas' : 'Concluir'} aoTocar={() => concluir(etapa, interesses)} />
          <Botao rotulo="Voltar ao passo 1" variante="secundario" aoTocar={() => setPasso(1)} />
        </>
      )}
      {!editar ? (
        <Botao
          rotulo="Pular por agora"
          variante="secundario"
          dica="Entra no app sem escolher etapa nem interesses"
          aoTocar={() => concluir(null, [])}
        />
      ) : null}
    </Tela>
  );
}

const styles = StyleSheet.create({ grade: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s } });
