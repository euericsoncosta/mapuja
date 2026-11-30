import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { cores, espaco, medidas } from '../tema/tokens';

type Props = { children: ReactNode; destaque?: boolean; estilo?: StyleProp<ViewStyle> };

/** Cartão: o limite é dado pela borda (D2), não pela sombra. Sem altura fixa. */
export function Cartao({ children, destaque, estilo }: Props) {
  return <View style={[styles.cartao, destaque && styles.destaque, estilo]}>{children}</View>;
}

const styles = StyleSheet.create({
  cartao: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: medidas.raioCartao,
    backgroundColor: cores.creme,
    padding: espaco.l,
    gap: espaco.s,
  },
  destaque: { backgroundColor: cores.azulClaro },
});
