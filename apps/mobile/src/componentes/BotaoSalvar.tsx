import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useDados } from '../dados/DadosContext';
import { estaSalvo, removerSalvo, salvarItem } from '../dados/operacoes';
import { cores, espaco, medidas } from '../tema/tokens';
import { confirmar } from './confirmar';

/** Salvar / remover dos salvos. Remover pede confirmação. Fica só no aparelho. */
export function BotaoSalvar({ itemId, titulo }: { itemId: string; titulo: string }) {
  const { dados, aplicar } = useDados();
  const salvo = estaSalvo(dados, itemId);
  const tocar = async () => {
    if (!salvo) return aplicar((d) => salvarItem(d, itemId)).catch(() => {});
    if (await confirmar('Remover dos salvos?', titulo, 'Remover'))
      aplicar((d) => removerSalvo(d, itemId)).catch(() => {});
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: salvo }}
      accessibilityLabel={salvo ? `Salvo. Remover ${titulo} dos salvos` : `Salvar ${titulo}`}
      onPress={tocar}
      style={({ pressed }) => [styles.botao, salvo ? styles.salvo : styles.livre, pressed && styles.pressionado]}
    >
      <Ionicons name={salvo ? 'bookmark' : 'bookmark-outline'} size={20} color={salvo ? cores.creme : cores.marinho} />
      <Text style={[styles.texto, { color: salvo ? cores.creme : cores.marinho }]}>{salvo ? 'Salvo' : 'Salvar'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.xs,
    minHeight: medidas.toqueMinimo,
    minWidth: medidas.toqueMinimo,
    paddingHorizontal: espaco.l,
    borderRadius: medidas.raioPilula,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  livre: { backgroundColor: cores.creme, borderColor: cores.marinho },
  salvo: { backgroundColor: cores.marinho, borderColor: cores.marinho },
  pressionado: { opacity: 0.85 },
  texto: { fontSize: 16, fontWeight: '700' },
});
