import { router } from 'expo-router';
import { Text } from 'react-native';
import { Botao } from '../componentes/Botao';
import { Cartao } from '../componentes/Cartao';
import { CartaoItem } from '../componentes/CartaoItem';
import { confirmar } from '../componentes/confirmar';
import { EstadoVazio } from '../componentes/Estados';
import { Tela } from '../componentes/Tela';
import { conteudo, itensVisiveis } from '../conteudo';
import { useDados } from '../dados/DadosContext';
import { removerSalvo, resolverSalvos } from '../dados/operacoes';
import { texto } from '../tema/tokens';

export default function Salvos() {
  const { dados, aplicar } = useDados();
  const { disponiveis, ausentes } = resolverSalvos(dados, itensVisiveis(conteudo.itens, { desenvolvimento: __DEV__ }));
  const nomes = new Map(conteudo.categorias.map((c) => [c.id, c.nome]));

  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Salvos
      </Text>
      <Text style={texto.secundario}>Guardados só neste aparelho.</Text>
      {ausentes.length ? (
        <Cartao>
          <Text style={texto.corpo}>
            {ausentes.length === 1
              ? '1 conteúdo salvo não está mais nesta versão do app.'
              : `${ausentes.length} conteúdos salvos não estão mais nesta versão do app.`}{' '}
            Compromissos ligados a ele continuam na sua agenda.
          </Text>
          <Botao
            rotulo="Remover da lista"
            variante="secundario"
            aoTocar={async () => {
              if (await confirmar('Remover conteúdos indisponíveis?', 'Eles não estão mais no app.', 'Remover')) {
                aplicar((d) => ausentes.reduce((acc, id) => removerSalvo(acc, id), d)).catch(() => {});
              }
            }}
          />
        </Cartao>
      ) : null}
      {disponiveis.length === 0 ? (
        <EstadoVazio
          titulo="Nada salvo ainda"
          mensagem="Toque em Salvar num conteúdo para guardá-lo aqui."
          acao={{ rotulo: 'Ir para Explorar', aoTocar: () => router.navigate('/explorar') }}
        />
      ) : (
        disponiveis.map((item) => <CartaoItem key={item.id} item={item} nomeCategoria={nomes.get(item.categoria)} />)
      )}
    </Tela>
  );
}
