import type { ItemConteudo } from '../conteudo/tipos';
import { DADOS_VAZIOS } from '../dados/esquema';
import { criarCompromisso, salvarItem } from '../dados/operacoes';
import { prazosDeSalvos, sugerirCompromisso } from '../dados/sugestao';

// Itens de teste fictícios (não são conteúdo do app).
function item(p: Partial<ItemConteudo> & { id: string }): ItemConteudo {
  return {
    arquivo: '', tipo: 'evento', categoria: 'enem', titulo: `Item ${p.id}`, resumo: '', publico: ['medio'], interesses: [],
    exemplo: false, fonte_url: 'https://x.test', fonte_nome: 'x', origem_referencia: 'teste', verificado_em: '2026-11-30',
    responsavel_cadastro: 'teste', validade_dias: 60, data_a_confirmar: false, inscricao_inicio: null,
    inscricao_fim: '2026-12-16T02:30:00Z', local: null, etapas: [], requisitos: [], destaque: false, corpo: '', ...p,
  };
}
const agora = new Date('2026-12-01T12:00:00-03:00');

describe('sugestão de compromisso', () => {
  it('item verificado com data: só rascunho, na data e hora de Fortaleza', () => {
    const s = sugerirCompromisso(item({ id: 'ok' }), agora);
    expect(s).toEqual({
      tipo: 'rascunho',
      rascunho: { titulo: 'Fim das inscrições: Item ok', tipo: 'inscricao', data: '2026-12-15', hora: '23:30', notas: '', itemId: 'ok' },
    });
  });
  it('não cria nada sem confirmação: sugerir não muda os dados', () => {
    const d = salvarItem(DADOS_VAZIOS, 'ok');
    sugerirCompromisso(item({ id: 'ok' }), agora);
    expect(d.agenda).toEqual([]);
    const s = sugerirCompromisso(item({ id: 'ok' }), agora);
    if (s.tipo !== 'rascunho') throw new Error('esperava rascunho');
    expect(criarCompromisso(d, s.rascunho, 'c1').agenda).toHaveLength(1); // só ao confirmar
  });
  it.each([
    ['EXEMPLO', { exemplo: true, verificado_em: null, inscricao_fim: '2099-03-15T23:59:00-03:00' }, /EXEMPLO/],
    ['data a confirmar', { data_a_confirmar: true, inscricao_fim: null }, /Data a confirmar/],
    ['aguardando verificação', { verificado_em: null }, /ainda não foi verificado/],
    ['verificação vencida', { verificado_em: '2026-01-01', validade_dias: 30 }, /venceu/],
    ['encerrado', { inscricao_fim: '2026-11-20T23:59:00-03:00' }, /encerradas/],
    ['guia', { tipo: 'guia' as const, inscricao_fim: null }, /Guia/],
  ])('%s: nenhuma data é inventada', (_nome, extra, motivo) => {
    const s = sugerirCompromisso(item({ id: 'x', ...extra }), agora);
    expect(s.tipo).toBe('indisponivel');
    if (s.tipo === 'indisponivel') expect(s.motivo).toMatch(motivo);
  });
});

describe('prazos de salvos na Agenda', () => {
  it('verificado com data, EXEMPLO marcado como fictício, "data a confirmar" sem data; o resto fora', () => {
    const itens = [
      item({ id: 'real' }),
      item({ id: 'exemplo', exemplo: true, verificado_em: null, inscricao_fim: '2099-03-15T23:59:00-03:00' }),
      item({ id: 'confirmar', data_a_confirmar: true, inscricao_fim: null }),
      item({ id: 'vencido', verificado_em: '2026-01-01', validade_dias: 30 }),
      item({ id: 'nao-salvo' }),
    ];
    let d = DADOS_VAZIOS;
    for (const id of ['real', 'exemplo', 'confirmar', 'vencido', 'sumiu']) d = salvarItem(d, id);
    expect(prazosDeSalvos(d, itens, agora)).toEqual([
      { itemId: 'real', titulo: 'Item real', data: '2026-12-15', hora: '23:30', ficticia: false },
      { itemId: 'exemplo', titulo: 'Item exemplo', data: '2099-03-15', hora: '23:59', ficticia: true },
      { itemId: 'confirmar', titulo: 'Item confirmar', data: null, hora: null, ficticia: false },
    ]);
  });
});
