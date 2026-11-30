import { render, screen } from '@testing-library/react-native';
import { SeloPrazo, rotuloPrazo } from '../componentes/SeloPrazo';
import { itensVisiveis, situacaoPrazo, situacaoVerificacao } from '../conteudo/situacao';

const agora = new Date('2026-12-01T12:00:00-03:00');
const base = {
  tipo: 'evento' as const,
  exemplo: false,
  verificado_em: '2026-11-30',
  validade_dias: 30,
  data_a_confirmar: false,
  inscricao_inicio: null as string | null,
  inscricao_fim: null as string | null,
};

describe('P12, regra 1: "aguardando verificação" some em release', () => {
  const itens = [
    { ...base, id: 'verificado' },
    { ...base, id: 'aguardando', verificado_em: null },
    { ...base, id: 'exemplo', exemplo: true },
  ];
  it('em desenvolvimento aparece', () => {
    expect(itensVisiveis(itens, { desenvolvimento: true, hoje: '2026-12-01' }).map((i) => i.id)).toEqual([
      'verificado',
      'aguardando',
      'exemplo',
    ]);
  });
  it('em release fica oculto; o resto continua', () => {
    expect(itensVisiveis(itens, { desenvolvimento: false, hoje: '2026-12-01' }).map((i) => i.id)).toEqual([
      'verificado',
      'exemplo',
    ]);
  });
  it('aguardando nunca aparece como aberto, mesmo com data', () => {
    const item = { ...base, verificado_em: null, inscricao_fim: '2026-12-15T23:59:00-03:00' };
    expect(situacaoVerificacao(item, '2026-12-01')).toBe('aguardando');
    expect(situacaoPrazo(item, agora)).toBe('nao_confirmado');
  });
});

describe('P12, regra 2: "data a confirmar"', () => {
  const item = { ...base, data_a_confirmar: true };
  it('item verificado sem data oficial fica "data a confirmar", nunca aberto', () => {
    expect(situacaoPrazo(item, agora)).toBe('data_a_confirmar');
  });
  it('aparece em release', () => {
    expect(itensVisiveis([item], { desenvolvimento: false, hoje: '2026-12-01' })).toHaveLength(1);
  });
  it('o selo não mostra data nenhuma', async () => {
    await render(<SeloPrazo situacao="data_a_confirmar" />);
    const texto = 'Data a confirmar: a data oficial ainda não saiu';
    expect(screen.getByText(texto)).toBeTruthy();
    expect(texto).not.toMatch(/\d/);
  });
});

describe('situação do prazo', () => {
  it('aberto, em breve e encerrado só para item verificado', () => {
    const comData = {
      ...base,
      inscricao_inicio: '2026-11-20T08:00:00-03:00',
      inscricao_fim: '2026-12-15T23:59:00-03:00',
    };
    expect(situacaoPrazo(comData, agora)).toBe('aberto');
    expect(situacaoPrazo(comData, new Date('2026-11-19T12:00:00-03:00'))).toBe('em_breve');
    expect(situacaoPrazo({ ...comData, validade_dias: 60 }, new Date('2026-12-16T00:00:00-03:00'))).toBe('encerrado');
    expect(situacaoPrazo({ ...comData, exemplo: true }, agora)).toBe('nao_confirmado');
    expect(situacaoPrazo({ ...comData, verificado_em: '2026-01-01' }, agora)).toBe('nao_confirmado'); // vencido
    expect(situacaoPrazo({ ...comData, tipo: 'guia' }, agora)).toBe('sem_prazo');
  });
  it('rótulo com data e hora no formato brasileiro (horário de Fortaleza)', () => {
    expect(rotuloPrazo({ situacao: 'aberto', inscricaoFim: '2026-12-15T23:59:00-03:00' })).toBe(
      'Inscrições abertas até 15/12/2026 às 23h59',
    );
    expect(rotuloPrazo({ situacao: 'aberto', inscricaoFim: '2026-12-16T02:59:00Z' })).toBe(
      'Inscrições abertas até 15/12/2026 às 23h59',
    );
    expect(rotuloPrazo({ situacao: 'nao_confirmado' })).toBeNull();
  });
});
