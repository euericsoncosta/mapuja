import { Text } from 'react-native';
import { EmConstrucao } from '../../componentes/Estados';
import { Tela } from '../../componentes/Tela';
import { texto } from '../../tema/tokens';

export default function Explorar() {
  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Explorar
      </Text>
      <EmConstrucao tela="A Central de Conhecimentos (ENEM, SISU e Prouni, UECE, olimpíadas, estágio, cursos e faculdades)" fase="Fase 2" />
    </Tela>
  );
}
