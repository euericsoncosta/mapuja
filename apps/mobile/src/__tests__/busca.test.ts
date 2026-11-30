import {
  afinidade,
  buscar,
  categoriaParaDescobrir,
  filtrar,
  FILTROS_VAZIOS,
  normalizar,
  ordenarPorInteresse,
  proximosPrazos,
  situacaoFiltro,
} from '../conteudo/busca';
import type { ItemConteudo } from '../conteudo/tipos';

// Itens de teste fictícios (não são conteúdo do app).
function item(p: Partial<ItemConteudo> & { id: string }): ItemConteudo {
  return {
    arquivo: `${p.id}.md`,
    tipo: 'guia',
    categoria: 'enem',
    titulo: p.id,
    resumo: '',
    publico: ['medio'],
    interesses: [],
    exemplo: false,
    fonte_url: 'https://x.test',
    fonte_nome: 'Teste',
    origem_referencia: 'teste',
    verificado_em: '2026-11-30',
    responsavel_cadastro: 'teste',
    validade_dias: 365,
    data_a_confirmar: false,
    inscricao_inicio: null,
    inscricao_fim: null,
    local: null,
    etapas: [],
    requisitos: [],
    destaque: false,
    corpo: '',
    ...p,
  };
}

const agora = new Date('2026-12-01T12:00:00-03:00');
const itens = [
  item({
    id: 'estagio-ti',
    categoria: 'estagio',
    tipo: 'oportunidade',
    titulo: 'Estágio em Tecnologia',
    publico: ['jovem_adulto'],
    interesses: ['estagios', 'tecnologia'],
    inscricao_fim: '2026-12-20T23:59:00-03:00',
  }),
  item({
    id: 'olimpiada',
    categoria: 'olimpiadas',
    tipo: 'evento',
    titulo: 'Olimpíada de Ciências',
    publico: ['fundamental', 'medio'],
    interesses: ['olimpiadas', 'ciencias'],
    data_a_confirmar: true,
  }),
  item({
    id: 'enem-guia',
    categoria: 'enem',
    titulo: 'Guia do ENEM',
    resumo: 'Inscrição e preparação',
    interesses: ['enem'],
  }),
  item({
    id: 'exemplo',
    categoria: 'cursos',
    titulo: 'Curso de exemplo',
    exemplo: true,
    verificado_em: null,
    interesses: ['cursos'],
    tipo: 'evento',
    inscricao_fim: '2099-01-01T00:00:00-03:00',
  }),
  item({
    id: 'encerrado',
    categoria: 'enem',
    tipo: 'evento',
    titulo: 'Evento encerrado',
    inscricao_fim: '2026-11-01T23:59:00-03:00',
  }),
];

describe('busca sem acento', () => {
  it('normaliza acentos e maiúsculas', () => {
    expect(normalizar('  ESTÁGIO Ciências ')).toBe('estagio ciencias');
  });
  it.each([
    ['estagio', ['estagio-ti']],
    ['ESTÁGIO', ['estagio-ti']],
    ['ciencias', ['olimpiada']],
    ['olimpiada ciencias', ['olimpiada']],
    ['inscricao', ['enem-guia']],
    ['nada-disso', []],
  ])('"%s"', (termo, esperado) => {
    expect(buscar(itens, termo).map((i) => i.id)).toEqual(esperado);
  });
  it('acha pelo nome da categoria', () => {
    expect(buscar(itens, 'olimpiadas', [{ id: 'olimpiadas', nome: 'Olimpíadas' }]).map((i) => i.id)).toEqual([
      'olimpiada',
    ]);
  });
  it('busca vazia devolve tudo', () => {
    expect(buscar(itens, '   ')).toHaveLength(itens.length);
  });
});

describe('filtros', () => {
  const ids = (f: Partial<typeof FILTROS_VAZIOS>) =>
    filtrar(itens, { ...FILTROS_VAZIOS, ...f }, agora).map((i) => i.id);
  it('sem filtro, tudo', () => expect(ids({})).toHaveLength(itens.length));
  it('por categoria', () => expect(ids({ categoria: 'enem' })).toEqual(['enem-guia', 'encerrado']));
  it('por etapa de ensino', () => expect(ids({ etapa: 'fundamental' })).toEqual(['olimpiada']));
  it.each([
    ['aberto', ['estagio-ti']],
    ['data_a_confirmar', ['olimpiada']],
    ['sem_prazo', ['enem-guia']],
    ['exemplo', ['exemplo']],
    ['encerrado', ['encerrado']],
  ] as const)('por situação: %s', (situacao, esperado) => expect(ids({ situacao })).toEqual(esperado));
  it('combinados', () => expect(ids({ categoria: 'enem', situacao: 'encerrado' })).toEqual(['encerrado']));
  it('EXEMPLO nunca cai em "aberto"', () => {
    expect(situacaoFiltro(itens[3], agora)).toBe('exemplo');
  });
});

describe('ordenação por interesse: só ordena, nunca esconde', () => {
  it('itens com mais afinidade vêm primeiro', () => {
    const p = { etapa: 'jovem_adulto' as const, interesses: ['tecnologia', 'estagios'] };
    expect(afinidade(itens[0], p)).toBe(3);
    expect(ordenarPorInteresse(itens, p)[0].id).toBe('estagio-ti');
  });
  it.each([
    [{ etapa: null, interesses: [] }],
    [{ etapa: 'fundamental' as const, interesses: ['olimpiadas'] }],
    [{ etapa: 'medio' as const, interesses: ['enem', 'cursos', 'arte_cultura'] }],
  ])('mesmos itens, só em outra ordem (%o)', (p) => {
    const ordenado = ordenarPorInteresse(itens, p);
    expect(ordenado).toHaveLength(itens.length);
    expect([...ordenado.map((i) => i.id)].sort()).toEqual([...itens.map((i) => i.id)].sort());
  });
  it('sem preferências, mantém a ordem original', () => {
    expect(ordenarPorInteresse(itens, { etapa: null, interesses: [] }).map((i) => i.id)).toEqual(
      itens.map((i) => i.id),
    );
  });
});

describe('Início: prazos próximos e descoberta', () => {
  it('prazos futuros em ordem, sem encerrados nem "data a confirmar"', () => {
    expect(proximosPrazos(itens, agora).map((i) => i.id)).toEqual(['estagio-ti', 'exemplo']);
  });
  it('descoberta sugere categoria fora dos interesses, sem esconder nada', () => {
    const categorias = [
      { id: 'enem', nome: 'ENEM' },
      { id: 'olimpiadas', nome: 'Olimpíadas' },
      { id: 'faculdades', nome: 'Faculdades' }, // sem itens: não é sugerida
    ];
    expect(categoriaParaDescobrir(categorias, itens, ['enem'])?.id).toBe('olimpiadas');
    expect(categoriaParaDescobrir(categorias, itens, [])?.id).toBe('enem');
    expect(categoriaParaDescobrir(categorias, itens, ['enem', 'olimpiadas'])?.id).toBe('enem');
  });
});
