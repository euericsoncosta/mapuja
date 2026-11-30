import { StyleSheet, Text, View } from 'react-native';
import { interpretarMarkdown, type Trecho } from '../conteudo/markdown';
import { espaco, texto } from '../tema/tokens';

function Linha({ partes }: { partes: Trecho[] }) {
  return (
    <>
      {partes.map((p, i) => (
        <Text key={i} style={p.negrito ? styles.negrito : undefined}>
          {p.texto}
        </Text>
      ))}
    </>
  );
}

/** Mostra o corpo em Markdown simples do conteúdo. */
export function TextoMarkdown({ md }: { md: string }) {
  return (
    <View style={styles.caixa}>
      {interpretarMarkdown(md).map((b, i) => {
        if (b.tipo === 'titulo') {
          return (
            <Text key={i} accessibilityRole="header" style={texto.subtitulo}>
              <Linha partes={b.trechos} />
            </Text>
          );
        }
        if (b.tipo === 'paragrafo') {
          return (
            <Text key={i} style={texto.corpo}>
              <Linha partes={b.trechos} />
            </Text>
          );
        }
        return <ListaTexto key={i} ordenada={b.ordenada} itens={b.itens} />;
      })}
    </View>
  );
}

export function ListaTexto({ ordenada, itens }: { ordenada: boolean; itens: Trecho[][] }) {
  return (
    <View style={styles.lista}>
      {itens.map((partes, n) => (
        <View key={n} style={styles.itemLista}>
          <Text style={[texto.corpo, styles.marcador]}>{ordenada ? `${n + 1}.` : '•'}</Text>
          <Text style={[texto.corpo, styles.flex]}>
            <Linha partes={partes} />
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { gap: espaco.m },
  negrito: { fontWeight: '700' },
  lista: { gap: espaco.s },
  itemLista: { flexDirection: 'row', gap: espaco.s },
  marcador: { minWidth: 24, fontWeight: '700' },
  flex: { flex: 1 },
});
