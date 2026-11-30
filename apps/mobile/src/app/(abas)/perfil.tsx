import { router } from 'expo-router';
import { Text } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { EmConstrucao } from '../../componentes/Estados';
import { Tela } from '../../componentes/Tela';
import { texto } from '../../tema/tokens';

export default function Perfil() {
  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Perfil
      </Text>
      <EmConstrucao tela="Salvos, Meus interesses e Sobre" fase="Fase 2" />
      <Text style={texto.secundario}>Para conferir a base do app:</Text>
      <Botao
        rotulo="Ver estados da interface"
        dica="Abre a tela de demonstração de carregando, vazio, erro, sem conexão e selos"
        aoTocar={() => router.push('/estados')}
      />
    </Tela>
  );
}
