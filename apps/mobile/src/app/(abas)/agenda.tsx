import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BarraProgresso } from '../../componentes/BarraProgresso';
import { Botao } from '../../componentes/Botao';
import { Calendario } from '../../componentes/Calendario';
import { CartaoCompromisso, CartaoPrazo } from '../../componentes/CartoesAgenda';
import { Chip } from '../../componentes/Chip';
import { EstadoVazio } from '../../componentes/Estados';
import { Tela } from '../../componentes/Tela';
import { conteudo, itensVisiveis } from '../../conteudo';
import { useDados } from '../../dados/DadosContext';
import { dataPorExtenso, hoje as hojeFortaleza, mesDe, somarMeses } from '../../dados/datas';
import { compromissosDoDia, progresso } from '../../dados/operacoes';
import { prazosDeSalvos } from '../../dados/sugestao';
import { cores, espaco, medidas, texto } from '../../tema/tokens';

export default function Agenda() {
  const { dados } = useDados();
  const hoje = hojeFortaleza();
  const [aba, setAba] = useState<'agenda' | 'objetivos'>('agenda');
  const [dia, setDia] = useState(hoje);
  const [mes, setMes] = useState(mesDe(hoje));

  const prazos = useMemo(
    () => prazosDeSalvos(dados, itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ })),
    [dados],
  );
  const marcas = useMemo(() => {
    const m = new Map<string, { compromissos: number; prazos: number }>();
    const somar = (data: string, chave: 'compromissos' | 'prazos') => {
      const atual = m.get(data) ?? { compromissos: 0, prazos: 0 };
      atual[chave] += 1;
      m.set(data, atual);
    };
    dados.agenda.forEach((c) => somar(c.data, 'compromissos'));
    prazos.forEach((p) => p.data && somar(p.data, 'prazos'));
    return m;
  }, [dados, prazos]);

  const doDia = compromissosDoDia(dados, dia);
  const prazosDoDia = prazos.filter((p) => p.data === dia);
  const proximosPrazos = prazos.filter((p) => !p.data || p.data >= hoje);

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Meu planejamento
      </Text>
      <Text style={texto.secundario}>Tudo fica só neste aparelho.</Text>
      <View accessibilityRole="tablist" style={styles.abas}>
        <Chip rotulo="Agenda" selecionado={aba === 'agenda'} aoTocar={() => setAba('agenda')} />
        <Chip rotulo="Objetivos" selecionado={aba === 'objetivos'} aoTocar={() => setAba('objetivos')} />
      </View>

      {aba === 'agenda' ? (
        <>
          <Calendario
            mes={mes}
            selecionado={dia}
            hoje={hoje}
            marcas={marcas}
            aoEscolher={setDia}
            aoMudarMes={(n) => setMes((m) => somarMeses(m, n))}
          />
          {mes !== mesDe(hoje) || dia !== hoje ? (
            <Chip
              rotulo="Voltar para hoje"
              selecionado={false}
              aoTocar={() => {
                setMes(mesDe(hoje));
                setDia(hoje);
              }}
            />
          ) : null}

          <Text accessibilityRole="header" style={texto.subtitulo}>
            {dia === hoje ? 'Hoje' : dataPorExtenso(dia)}
          </Text>
          {doDia.length === 0 && prazosDoDia.length === 0 ? (
            <EstadoVazio titulo="Dia livre" mensagem="Nenhum compromisso nem prazo de salvos neste dia." />
          ) : null}
          {doDia.length ? <Text style={styles.secao}>Seus compromissos</Text> : null}
          {doDia.map((c) => (
            <CartaoCompromisso key={c.id} c={c} />
          ))}
          {prazosDoDia.length ? <Text style={styles.secao}>Prazos dos seus salvos</Text> : null}
          {prazosDoDia.map((p) => (
            <CartaoPrazo key={p.itemId} p={p} />
          ))}
          <Botao
            rotulo="Novo compromisso"
            aoTocar={() => router.push({ pathname: '/compromisso/novo', params: { data: dia } })}
          />

          <Text accessibilityRole="header" style={texto.subtitulo}>
            Próximos prazos dos seus salvos
          </Text>
          {proximosPrazos.length ? (
            proximosPrazos.map((p) => <CartaoPrazo key={p.itemId} p={p} mostrarData />)
          ) : (
            <EstadoVazio
              titulo="Nenhum prazo de salvos"
              mensagem="Salve conteúdos com data para ver os prazos aqui. Eles aparecem separados dos seus compromissos."
            />
          )}
        </>
      ) : (
        <>
          {dados.objetivos.length === 0 ? (
            <EstadoVazio
              titulo="Nenhum objetivo ainda"
              mensagem="Crie um objetivo e divida em passos. O progresso aparece aqui."
            />
          ) : (
            dados.objetivos.map((o) => (
              <Pressable
                key={o.id}
                accessibilityRole="button"
                accessibilityHint="Abre o objetivo e seus passos"
                onPress={() => router.push({ pathname: '/objetivo/[id]', params: { id: o.id } })}
                style={styles.objetivo}
              >
                <Text style={styles.tituloObjetivo}>{o.titulo}</Text>
                <BarraProgresso {...progresso(o)} />
              </Pressable>
            ))
          )}
          <Botao rotulo="Novo objetivo" aoTocar={() => router.push('/objetivo/novo')} />
        </>
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({
  abas: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s },
  secao: { ...texto.corpo, fontWeight: '700' },
  objetivo: {
    gap: espaco.s,
    padding: espaco.l,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: medidas.raioCartao,
    minHeight: medidas.toqueMinimo,
  },
  tituloObjetivo: { ...texto.corpo, fontSize: 18, fontWeight: '700' },
});
