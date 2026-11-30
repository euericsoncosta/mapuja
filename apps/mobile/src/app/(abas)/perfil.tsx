import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { Cartao } from '../../componentes/Cartao';
import { SeloPrazo } from '../../componentes/SeloPrazo';
import { SeloVerificacao } from '../../componentes/SeloVerificacao';
import { Tela } from '../../componentes/Tela';
import { INTERESSES, nomeEtapa } from '../../preferencias/opcoes';
import { usePreferencias } from '../../preferencias/PreferenciasContext';
import { espaco, texto } from '../../tema/tokens';

export default function Perfil() {
  const { preferencias } = usePreferencias();
  const interesses = INTERESSES.filter((i) => preferencias.interesses.includes(i.id)).map((i) => i.nome);

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Perfil
      </Text>

      <Cartao>
        <Text accessibilityRole="header" style={texto.subtitulo}>
          Minhas escolhas
        </Text>
        <Text style={texto.corpo}>Etapa: {nomeEtapa(preferencias.etapa)}</Text>
        <Text style={texto.corpo}>Interesses: {interesses.length ? interesses.join(', ') : 'nenhum escolhido'}</Text>
        <Text style={texto.legenda}>Guardado só neste aparelho. Sem conta e sem dado pessoal.</Text>
        <Botao
          rotulo="Alterar etapa e interesses"
          aoTocar={() => router.push({ pathname: '/boas-vindas', params: { editar: '1' } })}
        />
      </Cartao>

      <Cartao>
        <Text accessibilityRole="header" style={texto.subtitulo}>
          Como ler os selos
        </Text>
        <View style={styles.selos}>
          <SeloVerificacao situacao="verificado" />
          <Text style={texto.secundario}>O curador conferiu na fonte oficial, e a verificação está dentro da validade.</Text>
          <SeloVerificacao situacao="vencido" />
          <Text style={texto.secundario}>A verificação passou da validade. Confira na fonte antes de usar.</Text>
          <SeloPrazo situacao="data_a_confirmar" />
          <Text style={texto.secundario}>Conferido, mas a data oficial ainda não saiu. O app nunca inventa data.</Text>
          <SeloVerificacao situacao="exemplo" />
          <Text style={texto.secundario}>Texto fictício para testar o app. Não é informação real.</Text>
        </View>
      </Cartao>

      {__DEV__ ? (
        <Cartao>
          <Text accessibilityRole="header" style={texto.subtitulo}>
            Só em desenvolvimento
          </Text>
          <Botao rotulo="Ver estados da interface" variante="secundario" aoTocar={() => router.push('/estados')} />
        </Cartao>
      ) : null}
    </Tela>
  );
}

const styles = StyleSheet.create({ selos: { gap: espaco.s } });
