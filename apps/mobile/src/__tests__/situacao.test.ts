import { dataBrasileira, hojeEmFortaleza, podeAparecerAberto, situacaoVerificacao } from '../conteudo/situacao';

describe('situação de verificação (PLANO 2.3)', () => {
  const base = { exemplo: false, verificado_em: '2026-11-01', validade_dias: 30 };
  it('EXEMPLO nunca aparece aberto', () => {
    const s = situacaoVerificacao({ ...base, exemplo: true }, '2026-11-02');
    expect(s).toBe('exemplo');
    expect(podeAparecerAberto(s)).toBe(false);
  });
  it('sem data de verificação: aguardando, nunca aberto', () => {
    const s = situacaoVerificacao({ ...base, verificado_em: null }, '2026-11-02');
    expect(s).toBe('aguardando');
    expect(podeAparecerAberto(s)).toBe(false);
  });
  it('dentro da validade: verificado (último dia incluso)', () => {
    expect(situacaoVerificacao(base, '2026-12-01')).toBe('verificado');
  });
  it('passou da validade: vencido, nunca aberto', () => {
    const s = situacaoVerificacao(base, '2026-12-02');
    expect(s).toBe('vencido');
    expect(podeAparecerAberto(s)).toBe(false);
  });
  it('data de hoje no fuso de Fortaleza (UTC-3)', () => {
    expect(hojeEmFortaleza(new Date('2026-12-01T02:30:00Z'))).toBe('2026-11-30');
    expect(hojeEmFortaleza(new Date('2026-12-01T03:00:00Z'))).toBe('2026-12-01');
  });
  it('formato brasileiro', () => {
    expect(dataBrasileira('2026-12-15')).toBe('15/12/2026');
  });
});
