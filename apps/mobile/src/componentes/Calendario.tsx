import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DIAS_SEMANA, DIAS_SEMANA_CURTOS, dataPorExtenso, nomeDoMes, semanasDoMes } from '../dados/datas';
import { cores, espaco, medidas } from '../tema/tokens';

type Props = {
  mes: string; // "AAAA-MM"
  selecionado: string;
  hoje: string;
  /** Quantidade de compromissos e de prazos por data. */
  marcas: Map<string, { compromissos: number; prazos: number }>;
  aoEscolher: (data: string) => void;
  aoMudarMes: (delta: number) => void;
};

/**
 * Mês em grade de 7 colunas. Cada dia tem no mínimo 48 dp de altura; a grade usa a largura toda
 * (margem lateral menor) para que cada coluna também chegue perto de 48 dp numa tela de 360 dp.
 */
export function Calendario({ mes, selecionado, hoje, marcas, aoEscolher, aoMudarMes }: Props) {
  return (
    <View style={styles.caixa}>
      <View style={styles.topo}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mês anterior"
          onPress={() => aoMudarMes(-1)}
          style={styles.seta}
        >
          <Ionicons name="chevron-back" size={24} color={cores.marinho} />
        </Pressable>
        <Text accessibilityRole="header" style={styles.mes}>
          {nomeDoMes(mes)}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Próximo mês"
          onPress={() => aoMudarMes(1)}
          style={styles.seta}
        >
          <Ionicons name="chevron-forward" size={24} color={cores.marinho} />
        </Pressable>
      </View>
      <View style={styles.semana} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {DIAS_SEMANA_CURTOS.map((d, i) => (
          <Text key={i} style={styles.cabecalhoDia} accessibilityLabel={DIAS_SEMANA[i]}>
            {d}
          </Text>
        ))}
      </View>
      {semanasDoMes(mes).map((semana, i) => (
        <View key={i} style={styles.semana}>
          {semana.map((data, j) => {
            if (!data) return <View key={j} style={styles.dia} />;
            const m = marcas.get(data);
            const ativo = data === selecionado;
            const eHoje = data === hoje;
            const partes = [dataPorExtenso(data)];
            if (eHoje) partes.push('hoje');
            if (m?.compromissos) partes.push(`${m.compromissos} compromisso${m.compromissos > 1 ? 's' : ''}`);
            if (m?.prazos) partes.push(`${m.prazos} prazo${m.prazos > 1 ? 's' : ''} de salvos`);
            return (
              <Pressable
                key={j}
                accessibilityRole="button"
                accessibilityState={{ selected: ativo }}
                accessibilityLabel={partes.join(', ')}
                onPress={() => aoEscolher(data)}
                style={[styles.dia, ativo && styles.diaAtivo, eHoje && !ativo && styles.diaHoje]}
              >
                <Text style={[styles.numero, { color: ativo ? cores.creme : cores.marinho }]}>
                  {Number(data.slice(8))}
                </Text>
                <View style={styles.pontos}>
                  {m?.compromissos ? (
                    <View style={[styles.ponto, { backgroundColor: ativo ? cores.creme : cores.marinho }]} />
                  ) : null}
                  {m?.prazos ? (
                    <View style={[styles.pontoPrazo, { borderColor: ativo ? cores.creme : cores.laranjaEscuro }]} />
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { marginHorizontal: -(medidas.margemLateral - espaco.s), gap: 2 },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seta: {
    minWidth: medidas.toqueMinimo,
    minHeight: medidas.toqueMinimo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mes: { fontSize: 18, fontWeight: '700', color: cores.marinho, flexShrink: 1, textAlign: 'center' },
  semana: { flexDirection: 'row' },
  cabecalhoDia: { flex: 1, textAlign: 'center', fontSize: 14, fontWeight: '700', color: cores.cinzaTexto },
  dia: { flex: 1, minHeight: medidas.toqueMinimo, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  diaAtivo: { backgroundColor: cores.marinho },
  diaHoje: { borderWidth: 2, borderColor: cores.laranjaEscuro },
  numero: { fontSize: 16, fontWeight: '700' },
  pontos: { flexDirection: 'row', gap: 3, minHeight: 7 },
  ponto: { width: 7, height: 7, borderRadius: 4 },
  pontoPrazo: { width: 7, height: 7, borderRadius: 1, borderWidth: 2 },
});
