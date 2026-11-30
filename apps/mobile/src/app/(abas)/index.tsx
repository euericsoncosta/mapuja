import { useMemo, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { CabecalhoBusca } from '../../componentes/CabecalhoBusca';
import { Cartao } from '../../componentes/Cartao';
import { EstadoVazio } from '../../componentes/Estados';
import { Mascote } from '../../componentes/Mascote';
import { SeloVerificacao } from '../../componentes/SeloVerificacao';
import { Tela } from '../../componentes/Tela';
import { conteudo, itensVisiveis, situacaoVerificacao } from '../../conteudo';
import { texto } from '../../tema/tokens';

function normalizar(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

export default function Inicio() {
  const [busca, setBusca] = useState('');
  const itens = useMemo(() => {
    const termo = normalizar(busca.trim());
    const visiveis = itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ });
    if (!termo) return visiveis;
    return visiveis.filter((i) => normalizar(`${i.titulo} ${i.resumo}`).includes(termo));
  }, [busca]);

  return (
    <Tela>
      <Mascote largura={110} />
      <CabecalhoBusca titulo="Olá!" subtitulo="Que bom te ver por aqui!" busca={busca} aoBuscar={setBusca} />
      <Text accessibilityRole="header" style={texto.subtitulo}>
        Conteúdo de demonstração
      </Text>
      <Text style={texto.secundario}>
        Os itens abaixo são EXEMPLOS fictícios, só para testar a base do app.
      </Text>
      {itens.length === 0 ? (
        <EstadoVazio titulo="Nada encontrado" mensagem={`Nenhum item com “${busca.trim()}”. Tente outra palavra.`} />
      ) : (
        itens.map((item) => (
          <Cartao key={item.id}>
            <SeloVerificacao situacao={situacaoVerificacao(item)} verificadoEm={item.verificado_em} />
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text style={texto.secundario}>{item.resumo}</Text>
          </Cartao>
        ))
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({ titulo: { ...texto.corpo, fontWeight: '700', fontSize: 18 } });
