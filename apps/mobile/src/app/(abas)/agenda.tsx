import { Text } from 'react-native';
import { EmConstrucao } from '../../componentes/Estados';
import { Tela } from '../../componentes/Tela';
import { texto } from '../../tema/tokens';

export default function Agenda() {
  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Agenda
      </Text>
      <EmConstrucao tela="A agenda e os objetivos" fase="Fase 3" />
    </Tela>
  );
}
