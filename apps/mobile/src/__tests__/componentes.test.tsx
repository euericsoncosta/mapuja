import { fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { Botao } from '../componentes/Botao';
import { Campo } from '../componentes/Campo';
import { Mascote } from '../componentes/Mascote';
import { SeloVerificacao } from '../componentes/SeloVerificacao';
import { conteudo } from '../conteudo';
import { razaoContraste } from '../tema/contraste';
import { cores, medidas } from '../tema/tokens';

describe('Botao', () => {
  it('principal: rótulo marinho sobre laranja, contorno marinho e altura mínima', async () => {
    const aoTocar = jest.fn();
    await render(<Botao rotulo="Entrar" aoTocar={aoTocar} />);
    const botao = screen.getByRole('button', { name: 'Entrar' });
    const estiloBotao = StyleSheet.flatten(botao.props.style);
    const estiloTexto = StyleSheet.flatten(screen.getByTestId('botao-rotulo').props.style);
    expect(estiloBotao.backgroundColor).toBe(cores.laranja);
    expect(estiloBotao.borderColor).toBe(cores.marinho);
    expect(estiloBotao.borderWidth).toBe(1);
    expect(estiloBotao.minHeight).toBeGreaterThanOrEqual(medidas.toqueMinimo);
    expect(estiloTexto.color).toBe(cores.marinho);
    expect(estiloTexto.color).not.toBe(cores.branco);
    expect(razaoContraste(estiloTexto.color, estiloBotao.backgroundColor)).toBeGreaterThanOrEqual(4.5);
    await fireEvent.press(botao);
    expect(aoTocar).toHaveBeenCalledTimes(1);
  });

  it('secundário: rótulo laranja escuro com contraste 4,5:1', async () => {
    await render(<Botao rotulo="Ver" variante="secundario" aoTocar={() => {}} />);
    const estiloBotao = StyleSheet.flatten(screen.getByRole('button', { name: 'Ver' }).props.style);
    const estiloTexto = StyleSheet.flatten(screen.getByTestId('botao-rotulo').props.style);
    expect(razaoContraste(estiloTexto.color, estiloBotao.backgroundColor)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('Campo', () => {
  it('tem rótulo acessível, placeholder com contraste e altura mínima de toque', async () => {
    await render(<Campo rotulo="Buscar" placeholder="Buscar no Mapuja" />);
    const campo = screen.getByLabelText('Buscar');
    expect(razaoContraste(campo.props.placeholderTextColor, cores.creme)).toBeGreaterThanOrEqual(4.5);
    expect(StyleSheet.flatten(campo.props.style).minHeight).toBeGreaterThanOrEqual(48);
  });
});

describe('SeloVerificacao', () => {
  it.each([
    ['verificado', 'Verificado em 30/11/2026'],
    ['vencido', 'Verificação vencida: confira na fonte'],
    ['exemplo', 'EXEMPLO: não é informação real'],
    ['aguardando', 'Aguardando verificação (só aparece em desenvolvimento)'],
  ] as const)('%s é dito em texto', async (situacao, rotulo) => {
    await render(<SeloVerificacao situacao={situacao} verificadoEm="2026-11-30" />);
    expect(screen.getByText(rotulo)).toBeTruthy();
    expect(screen.getByLabelText(`Selo: ${rotulo}`)).toBeTruthy();
  });
});

describe('Mascote', () => {
  it('fica oculto para o leitor de tela', async () => {
    await render(<Mascote />);
    const m = screen.getByTestId('mascote', { includeHiddenElements: true });
    expect(m.props.accessibilityElementsHidden).toBe(true);
    expect(m.props.importantForAccessibility).toBe('no-hide-descendants');
    expect(screen.queryByTestId('mascote')).toBeNull();
  });
});

describe('conteúdo empacotado', () => {
  it('tem pelo menos 2 itens por categoria, todos EXEMPLO', async () => {
    for (const c of conteudo.categorias) {
      expect(conteudo.itens.filter((i) => i.categoria === c.id).length).toBeGreaterThanOrEqual(2);
    }
    expect(conteudo.itens.every((i) => i.exemplo)).toBe(true);
  });
});
