import { StyleSheet, Text, View } from 'react-native';
import { espaco, texto } from '../tema/tokens';
import { Campo } from './Campo';

type Props = {
  titulo: string;
  subtitulo?: string;
  busca: string;
  aoBuscar: (valor: string) => void;
};

/** Cabeçalho de tela com título e busca no topo (decisão 6). */
export function CabecalhoBusca({ titulo, subtitulo, busca, aoBuscar }: Props) {
  return (
    <View style={styles.caixa}>
      <Text accessibilityRole="header" style={texto.titulo}>
        {titulo}
      </Text>
      {subtitulo ? <Text style={texto.secundario}>{subtitulo}</Text> : null}
      <Campo
        rotulo="Buscar no Mapuja"
        rotuloOculto
        placeholder="Buscar no Mapuja"
        value={busca}
        onChangeText={aoBuscar}
        returnKeyType="search"
        autoCorrect={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({ caixa: { gap: espaco.m } });
