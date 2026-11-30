import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Alert, Text } from 'react-native';
import { BotaoSalvar } from '../componentes/BotaoSalvar';
import { DadosProvider, useDados } from '../dados/DadosContext';
import { CHAVE } from '../dados/esquema';

beforeEach(() => AsyncStorage.clear());

function Contagem() {
  const { estado, dados } = useDados();
  return <Text testID="contagem">{estado.tipo === 'pronto' ? `salvos:${dados.salvos.length}` : estado.tipo}</Text>;
}

/** Simula a resposta do estudante na caixa de confirmação. */
function responderConfirmacao(confirma: boolean) {
  return jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, botoes) => {
    const b = botoes?.find((x) => (confirma ? x.style === 'destructive' : x.style === 'cancel'));
    b?.onPress?.();
  });
}

describe('botão Salvar (com gravação no aparelho)', () => {
  it('salva, pede confirmação para remover, e só remove se confirmar', async () => {
    await render(
      <DadosProvider>
        <Contagem />
        <BotaoSalvar itemId="exemplo-enem-guia" titulo="Guia" />
      </DadosProvider>,
    );
    await waitFor(() => expect(screen.getByTestId('contagem').props.children).toBe('salvos:0'));

    await fireEvent.press(screen.getByRole('button', { name: 'Salvar Guia' }));
    await waitFor(() => expect(screen.getByTestId('contagem').props.children).toBe('salvos:1'));
    expect(JSON.parse((await AsyncStorage.getItem(CHAVE))!).salvos[0].itemId).toBe('exemplo-enem-guia');

    const nao = responderConfirmacao(false);
    await fireEvent.press(screen.getByRole('button', { name: 'Salvo. Remover Guia dos salvos' }));
    expect(nao).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('contagem').props.children).toBe('salvos:1');
    nao.mockRestore();

    const sim = responderConfirmacao(true);
    await fireEvent.press(screen.getByRole('button', { name: 'Salvo. Remover Guia dos salvos' }));
    await waitFor(() => expect(screen.getByTestId('contagem').props.children).toBe('salvos:0'));
    sim.mockRestore();
  });

  it('erro de leitura mostra estado de erro', async () => {
    await AsyncStorage.setItem(CHAVE, JSON.stringify({ versao: 99 }));
    await render(
      <DadosProvider>
        <Contagem />
      </DadosProvider>,
    );
    await waitFor(() => expect(screen.getByTestId('contagem').props.children).toBe('erro'));
  });
});
