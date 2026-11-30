import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { Campo } from '../../componentes/Campo';
import { Tela } from '../../componentes/Tela';
import { useDados } from '../../dados/DadosContext';
import { criarObjetivo, novoId } from '../../dados/operacoes';
import { cores, texto } from '../../tema/tokens';

export default function NovoObjetivo() {
  const { aplicar } = useDados();
  const [titulo, setTitulo] = useState('');
  const [passos, setPassos] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  const criar = async () => {
    if (!titulo.trim()) return setErro('Escreva o objetivo.');
    const id = novoId();
    try {
      await aplicar((d) => criarObjetivo(d, titulo, passos.split('\n'), id));
      router.replace({ pathname: '/objetivo/[id]', params: { id } });
    } catch {
      setErro('Não foi possível guardar no aparelho. Tente de novo.');
    }
  };

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Novo objetivo
      </Text>
      <Campo
        rotulo="Objetivo"
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Ex.: Fazer o ENEM"
        maxLength={120}
      />
      <Campo
        rotulo="Passos (um por linha, opcional)"
        value={passos}
        onChangeText={setPassos}
        multiline
        placeholder={'Ver o guia\nSeparar documentos'}
      />
      <Text style={texto.legenda}>O progresso é calculado pelos passos concluídos. Fica só neste aparelho.</Text>
      {erro ? (
        <Text accessibilityRole="alert" style={styles.erro}>
          {erro}
        </Text>
      ) : null}
      <Botao rotulo="Criar objetivo" aoTocar={criar} />
    </Tela>
  );
}

const styles = StyleSheet.create({ erro: { ...texto.corpo, color: cores.erro, fontWeight: '700' } });
