import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatarData } from '../dados/datas';
import { NOMES_TIPO, TIPOS_COMPROMISSO, type Compromisso, type TipoCompromisso } from '../dados/esquema';
import { validarCompromisso, type Validacao } from '../dados/operacoes';
import { cores, espaco, texto } from '../tema/tokens';
import { Botao } from './Botao';
import { Campo } from './Campo';
import { Chip } from './Chip';

type Inicial = Partial<Pick<Compromisso, 'titulo' | 'tipo' | 'data' | 'hora' | 'notas' | 'itemId'>>;
type Props = {
  inicial: Inicial;
  rotuloSalvar: string;
  aoSalvar: (v: Extract<Validacao, { ok: true }>['valor']) => Promise<void>;
};

/** Formulário de compromisso. Datas e horas no horário de Fortaleza. */
export function FormCompromisso({ inicial, rotuloSalvar, aoSalvar }: Props) {
  const [titulo, setTitulo] = useState(inicial.titulo ?? '');
  const [tipo, setTipo] = useState<TipoCompromisso>(inicial.tipo ?? 'pessoal');
  const [dataTexto, setDataTexto] = useState(inicial.data ? formatarData(inicial.data) : '');
  const [horaTexto, setHoraTexto] = useState(inicial.hora ?? '');
  const [notas, setNotas] = useState(inicial.notas ?? '');
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGravar, setErroGravar] = useState(false);

  const salvar = async () => {
    const v = validarCompromisso({ titulo, tipo, dataTexto, horaTexto, notas, itemId: inicial.itemId ?? null });
    if (!v.ok) return setErros(v.erros);
    setErros({});
    setErroGravar(false);
    try {
      await aoSalvar(v.valor);
    } catch {
      setErroGravar(true);
    }
  };

  const erro = (campo: string) =>
    erros[campo] ? (
      <Text accessibilityRole="alert" style={styles.erro}>
        {erros[campo]}
      </Text>
    ) : null;

  return (
    <View style={styles.caixa}>
      <Campo
        rotulo="Título"
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Ex.: Estudar para a prova"
        maxLength={120}
      />
      {erro('titulo')}
      <Text style={styles.rotulo}>Tipo</Text>
      <View accessibilityRole="radiogroup" style={styles.grade}>
        {TIPOS_COMPROMISSO.map((t) => (
          <Chip key={t} papel="radio" rotulo={NOMES_TIPO[t]} selecionado={tipo === t} aoTocar={() => setTipo(t)} />
        ))}
      </View>
      {erro('tipo')}
      <Campo
        rotulo="Data (DD/MM/AAAA)"
        value={dataTexto}
        onChangeText={setDataTexto}
        placeholder="15/12/2026"
        keyboardType="numbers-and-punctuation"
      />
      {erro('data')}
      <Campo
        rotulo="Hora (opcional, HH:MM)"
        value={horaTexto}
        onChangeText={setHoraTexto}
        placeholder="14:30"
        keyboardType="numbers-and-punctuation"
      />
      {erro('hora')}
      <Text style={texto.legenda}>Horário de Fortaleza.</Text>
      <Campo
        rotulo="Anotações (opcional)"
        value={notas}
        onChangeText={setNotas}
        multiline
        placeholder="Fica só neste aparelho"
      />
      {erroGravar ? (
        <Text accessibilityRole="alert" style={styles.erro}>
          Não foi possível guardar no aparelho. Tente de novo.
        </Text>
      ) : null}
      <Botao rotulo={rotuloSalvar} aoTocar={salvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { gap: espaco.m },
  rotulo: { ...texto.corpo, fontWeight: '700' },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s },
  erro: { ...texto.corpo, color: cores.erro, fontWeight: '700' },
});
