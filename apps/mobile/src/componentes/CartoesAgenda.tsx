import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { conteudo } from '../conteudo';
import { useDados } from '../dados/DadosContext';
import { formatarData, formatarHora } from '../dados/datas';
import { NOMES_TIPO, type Compromisso } from '../dados/esquema';
import { alternarConcluido } from '../dados/operacoes';
import type { PrazoSalvo } from '../dados/sugestao';
import { cores, espaco, medidas, texto } from '../tema/tokens';
import { Marcador } from './Marcador';

/** Compromisso criado pelo estudante: borda cheia, marcador de concluído e botão Editar. */
export function CartaoCompromisso({ c, mostrarData }: { c: Compromisso; mostrarData?: boolean }) {
  const { aplicar } = useDados();
  const itemSumiu = c.itemId !== null && !conteudo.itens.some((i) => i.id === c.itemId);
  const quando = [mostrarData ? formatarData(c.data) : null, c.hora ? formatarHora(c.hora) : 'Dia todo']
    .filter(Boolean)
    .join(' · ');
  return (
    <View style={styles.compromisso}>
      <Text style={texto.legenda}>
        {NOMES_TIPO[c.tipo]} · {quando}
      </Text>
      <Marcador
        rotulo={c.titulo}
        marcado={c.concluido}
        riscado
        aoTocar={() => aplicar((d) => alternarConcluido(d, c.id)).catch(() => {})}
      />
      {itemSumiu ? <Text style={texto.legenda}>O conteúdo ligado a este compromisso não está mais no app.</Text> : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Editar ${c.titulo}`}
        onPress={() => router.push({ pathname: '/compromisso/[id]', params: { id: c.id } })}
        style={styles.editar}
      >
        <Ionicons name="pencil" size={18} color={cores.laranjaEscuro} />
        <Text style={styles.textoEditar}>Editar</Text>
      </Pressable>
    </View>
  );
}

/** Prazo de conteúdo salvo: borda tracejada laranja e ícone de marcador, para não confundir com compromisso. */
export function CartaoPrazo({ p, mostrarData }: { p: PrazoSalvo; mostrarData?: boolean }) {
  const quando = p.data
    ? `${mostrarData ? `${formatarData(p.data)} ` : ''}${p.hora ? `às ${formatarHora(p.hora)}` : ''}`.trim()
    : 'Data a confirmar';
  const rotulo = `Prazo de conteúdo salvo${p.ficticia ? ' (data fictícia de EXEMPLO)' : ''}`;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${rotulo}: ${p.titulo}, ${quando}`}
      onPress={() => router.push({ pathname: '/item/[id]', params: { id: p.itemId } })}
      style={styles.prazo}
    >
      <View style={styles.linha}>
        <Ionicons name="bookmark" size={18} color={cores.laranjaEscuro} />
        <Text style={styles.rotuloPrazo}>{rotulo}</Text>
      </View>
      <Text style={styles.titulo}>{p.titulo}</Text>
      <Text style={texto.corpo}>{quando || 'Fim das inscrições'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  compromisso: {
    gap: espaco.xs,
    padding: espaco.m,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: medidas.raioCartao,
    backgroundColor: cores.creme,
  },
  editar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.xs,
    alignSelf: 'flex-end',
    minHeight: medidas.toqueMinimo,
    paddingHorizontal: espaco.s,
  },
  textoEditar: { fontSize: 16, fontWeight: '700', color: cores.laranjaEscuro },
  prazo: {
    gap: espaco.xs,
    padding: espaco.m,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: cores.laranjaEscuro,
    borderRadius: medidas.raioCartao,
    backgroundColor: cores.laranjaClaro,
    minHeight: medidas.toqueMinimo,
  },
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.xs },
  rotuloPrazo: { fontSize: 14, fontWeight: '700', color: cores.laranjaEscuro, flexShrink: 1 },
  titulo: { ...texto.corpo, fontWeight: '700' },
});
