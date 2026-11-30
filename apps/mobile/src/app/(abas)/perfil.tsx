import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Botao } from '../../componentes/Botao';
import { Cartao } from '../../componentes/Cartao';
import { SeloPrazo } from '../../componentes/SeloPrazo';
import { SeloVerificacao } from '../../componentes/SeloVerificacao';
import { confirmar } from '../../componentes/confirmar';
import { Tela } from '../../componentes/Tela';
import { useDados } from '../../dados/DadosContext';
import { useState } from 'react';
import { cores } from '../../tema/tokens';
import { INTERESSES, nomeEtapa } from '../../preferencias/opcoes';
import { usePreferencias } from '../../preferencias/PreferenciasContext';
import { espaco, texto } from '../../tema/tokens';

export default function Perfil() {
  const { preferencias } = usePreferencias();
  const { dados, apagarTudo } = useDados();
  const [erroApagar, setErroApagar] = useState(false);
  const apagar = async () => {
    const ok = await confirmar(
      'Apagar meus dados deste aparelho?',
      'Isto apaga suas escolhas, salvos, agenda e objetivos. Não dá para desfazer.',
      'Apagar tudo',
    );
    if (!ok) return;
    try {
      setErroApagar(false);
      await apagarTudo();
    } catch {
      setErroApagar(true);
    }
  };
  const interesses = INTERESSES.filter((i) => preferencias.interesses.includes(i.id)).map((i) => i.nome);

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Perfil
      </Text>

      <Botao rotulo={`Meus salvos (${dados.salvos.length})`} aoTocar={() => router.push('/salvos')} />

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
          <Text style={texto.secundario}>
            O curador conferiu na fonte oficial, e a verificação está dentro da validade.
          </Text>
          <SeloVerificacao situacao="vencido" />
          <Text style={texto.secundario}>A verificação passou da validade. Confira na fonte antes de usar.</Text>
          <SeloPrazo situacao="data_a_confirmar" />
          <Text style={texto.secundario}>Conferido, mas a data oficial ainda não saiu. O app nunca inventa data.</Text>
          <SeloVerificacao situacao="exemplo" />
          <Text style={texto.secundario}>Texto fictício para testar o app. Não é informação real.</Text>
        </View>
      </Cartao>

      <Cartao>
        <Text accessibilityRole="header" style={texto.subtitulo}>
          Meus dados
        </Text>
        <Text style={texto.secundario}>
          Escolhas, salvos, agenda e objetivos ficam só neste aparelho. Nada é enviado para a internet.
        </Text>
        {erroApagar ? (
          <Text accessibilityRole="alert" style={[texto.corpo, { color: cores.erro, fontWeight: '700' }]}>
            Não foi possível apagar. Tente de novo.
          </Text>
        ) : null}
        <Botao rotulo="Apagar meus dados deste aparelho" variante="secundario" aoTocar={apagar} />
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
