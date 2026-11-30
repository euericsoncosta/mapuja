import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Botao } from '../componentes/Botao';
import { Campo } from '../componentes/Campo';
import { Cartao } from '../componentes/Cartao';
import { AvisoSemConexao, EstadoCarregando, EstadoErro, EstadoVazio } from '../componentes/Estados';
import { SeloPrazo } from '../componentes/SeloPrazo';
import { SeloVerificacao } from '../componentes/SeloVerificacao';
import { Tela } from '../componentes/Tela';
import { espaco, texto } from '../tema/tokens';

type Estado = 'carregando' | 'vazio' | 'erro' | 'semConexao';

const opcoes: { id: Estado; rotulo: string }[] = [
  { id: 'carregando', rotulo: 'Carregando' },
  { id: 'vazio', rotulo: 'Vazio' },
  { id: 'erro', rotulo: 'Erro' },
  { id: 'semConexao', rotulo: 'Sem conexão' },
];

/** Tela de demonstração dos estados e componentes base (Fase 1). */
export default function Estados() {
  const [estado, setEstado] = useState<Estado>('carregando');
  const [nome, setNome] = useState('');

  // "Tentar de novo" volta para carregando; depois de 2 s mostra o estado vazio.
  useEffect(() => {
    if (estado !== 'carregando') return;
    const t = setTimeout(() => setEstado('vazio'), 2000);
    return () => clearTimeout(t);
  }, [estado]);

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.subtitulo}>
        Escolha um estado
      </Text>
      <View style={styles.grade}>
        {opcoes.map((o) => (
          <Botao
            key={o.id}
            rotulo={estado === o.id ? `${o.rotulo} (atual)` : o.rotulo}
            variante={estado === o.id ? 'principal' : 'secundario'}
            aoTocar={() => setEstado(o.id)}
            estilo={styles.opcao}
          />
        ))}
      </View>

      <Cartao>
        {estado === 'carregando' && <EstadoCarregando />}
        {estado === 'vazio' && (
          <EstadoVazio titulo="Nada por aqui" mensagem="Quando houver itens, eles aparecem nesta lista." />
        )}
        {estado === 'erro' && (
          <EstadoErro
            mensagem="Não foi possível abrir o conteúdo. (Erro de demonstração.)"
            aoTentarDeNovo={() => setEstado('carregando')}
          />
        )}
        {estado === 'semConexao' && <AvisoSemConexao />}
      </Cartao>

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Selos de verificação
      </Text>
      <SeloVerificacao situacao="verificado" verificadoEm="2026-11-30" />
      <SeloVerificacao situacao="vencido" />
      <SeloVerificacao situacao="exemplo" />
      <SeloVerificacao situacao="aguardando" />
      <SeloPrazo situacao="data_a_confirmar" />

      <Text accessibilityRole="header" style={texto.subtitulo}>
        Campo
      </Text>
      <Campo rotulo="Campo de teste" placeholder="Digite algo" value={nome} onChangeText={setNome} />
      <Text style={texto.secundario}>{nome ? `Você digitou: ${nome}` : 'Nada digitado ainda.'}</Text>
    </Tela>
  );
}

const styles = StyleSheet.create({
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s },
  opcao: { flexGrow: 1, flexBasis: 140 },
});
