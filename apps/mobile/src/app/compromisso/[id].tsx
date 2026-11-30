import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { AvisoInfo, EstadoErro } from '../../componentes/Estados';
import { Botao } from '../../componentes/Botao';
import { confirmar } from '../../componentes/confirmar';
import { FormCompromisso } from '../../componentes/FormCompromisso';
import { Tela } from '../../componentes/Tela';
import { conteudo } from '../../conteudo';
import { useDados } from '../../dados/DadosContext';
import { editarCompromisso, excluirCompromisso } from '../../dados/operacoes';
import { texto } from '../../tema/tokens';

export default function EditarCompromisso() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dados, aplicar } = useDados();
  const c = dados.agenda.find((x) => x.id === id);
  const voltar = () => (router.canGoBack() ? router.back() : router.replace('/agenda'));

  if (!c) {
    return (
      <Tela>
        <EstadoErro
          mensagem="Este compromisso não existe mais neste aparelho."
          rotuloAcao="Voltar"
          aoTentarDeNovo={voltar}
        />
      </Tela>
    );
  }
  const itemSumiu = c.itemId !== null && !conteudo.itens.some((i) => i.id === c.itemId);

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Editar compromisso
      </Text>
      {itemSumiu ? (
        <AvisoInfo mensagem="O conteúdo ligado a este compromisso não está mais no app. Seu compromisso continua guardado." />
      ) : null}
      <FormCompromisso
        inicial={c}
        rotuloSalvar="Salvar alterações"
        aoSalvar={async (v) => {
          await aplicar((d) => editarCompromisso(d, c.id, v));
          voltar();
        }}
      />
      <Botao
        rotulo="Excluir compromisso"
        variante="secundario"
        aoTocar={async () => {
          if (await confirmar('Excluir compromisso?', c.titulo, 'Excluir')) {
            await aplicar((d) => excluirCompromisso(d, c.id)).catch(() => {});
            voltar();
          }
        }}
      />
    </Tela>
  );
}
