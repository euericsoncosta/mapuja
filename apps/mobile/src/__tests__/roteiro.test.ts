// Confere, com o conteúdo EXEMPLO empacotado, o que docs/TESTES-FASE-2.md promete.
import { conteudo } from '../conteudo';
import {
  buscar,
  categoriaParaDescobrir,
  filtrar,
  FILTROS_VAZIOS,
  ordenarPorInteresse,
  proximosPrazos,
} from '../conteudo/busca';

const p = { etapa: 'medio' as const, interesses: ['olimpiadas', 'ciencias'] };
const itens = ordenarPorInteresse(conteudo.itens, p);

it('roteiro da Fase 2 bate com o conteúdo', () => {
  expect(conteudo.itens).toHaveLength(14);
  expect(itens.slice(0, 2).map((i) => i.categoria)).toEqual(['olimpiadas', 'olimpiadas']);
  expect(itens.filter((i) => i.destaque).length).toBeLessThanOrEqual(3);
  expect(proximosPrazos(itens).every((i) => i.exemplo && i.inscricao_fim!.startsWith('2099'))).toBe(true);
  expect(categoriaParaDescobrir(conteudo.categorias, itens, p.interesses)?.id).toBe('enem');
  expect(buscar(itens, 'estagio', conteudo.categorias).map((i) => i.categoria)).toEqual(['estagio', 'estagio']);
  expect(buscar(itens, 'CIÊNCIAS', conteudo.categorias)).toEqual(buscar(itens, 'ciencias', conteudo.categorias));
  expect(filtrar(itens, { ...FILTROS_VAZIOS, situacao: 'exemplo' })).toHaveLength(14);
  expect(conteudo.categorias.map((c) => c.id)).toEqual([
    'enem',
    'sisu-prouni',
    'uece',
    'olimpiadas',
    'estagio',
    'cursos',
    'faculdades',
  ]);
});
