import type { Categoria, ItemConteudo, Publico } from './tipos';
import { situacaoPrazo, situacaoVerificacao, type SituacaoPrazo, type SituacaoVerificacao } from './situacao';

/** Minúsculas e sem acento: "Estágio" -> "estagio". */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Busca sem acento e sem diferenciar maiúsculas, em título, resumo, corpo, etapas, requisitos e nome da categoria. */
export function buscar<T extends ItemConteudo>(itens: T[], termo: string, categorias: Categoria[] = []): T[] {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return itens;
  const nomeCategoria = new Map(categorias.map((c) => [c.id, c.nome]));
  return itens.filter((i) => {
    const alvo = normalizar(
      [i.titulo, i.resumo, i.corpo, ...i.etapas, ...i.requisitos, nomeCategoria.get(i.categoria) ?? ''].join(' '),
    );
    return palavras.every((p) => alvo.includes(p));
  });
}

/** Situação usada no filtro: a verificação manda; só item verificado mostra a situação do prazo. */
export type SituacaoFiltro = Exclude<SituacaoVerificacao, 'verificado'> | Exclude<SituacaoPrazo, 'nao_confirmado'>;

export function situacaoFiltro(item: ItemConteudo, agora: Date = new Date()): SituacaoFiltro {
  const v = situacaoVerificacao(item, undefined);
  if (v !== 'verificado') return v;
  const p = situacaoPrazo(item, agora);
  return p === 'nao_confirmado' ? 'data_a_confirmar' : p;
}

export const OPCOES_SITUACAO: { id: SituacaoFiltro; nome: string }[] = [
  { id: 'aberto', nome: 'Inscrições abertas' },
  { id: 'em_breve', nome: 'Em breve' },
  { id: 'data_a_confirmar', nome: 'Data a confirmar' },
  { id: 'encerrado', nome: 'Encerradas' },
  { id: 'sem_prazo', nome: 'Guias' },
  { id: 'vencido', nome: 'Verificação vencida' },
  { id: 'exemplo', nome: 'EXEMPLO' },
  { id: 'aguardando', nome: 'Aguardando verificação' },
];

export type Filtros = { categoria: string | null; etapa: Publico | null; situacao: SituacaoFiltro | null };
export const FILTROS_VAZIOS: Filtros = { categoria: null, etapa: null, situacao: null };

export function filtrar<T extends ItemConteudo>(itens: T[], f: Filtros, agora: Date = new Date()): T[] {
  return itens.filter(
    (i) =>
      (!f.categoria || i.categoria === f.categoria) &&
      (!f.etapa || i.publico.includes(f.etapa)) &&
      (!f.situacao || situacaoFiltro(i, agora) === f.situacao),
  );
}

export type Preferencias = { etapa: Publico | null; interesses: string[] };

/** Pontos de afinidade: 1 por interesse em comum e 1 se a etapa bate. */
export function afinidade(item: ItemConteudo, p: Preferencias): number {
  const interesses = item.interesses.filter((x) => p.interesses.includes(x)).length;
  return interesses + (p.etapa && item.publico.includes(p.etapa) ? 1 : 0);
}

/**
 * Ordena por afinidade (maior primeiro), mantendo a ordem original no empate.
 * Interesses só ordenam: a lista devolvida tem sempre os mesmos itens.
 */
export function ordenarPorInteresse<T extends ItemConteudo>(itens: T[], p: Preferencias): T[] {
  return itens
    .map((item, indice) => ({ item, indice, pontos: afinidade(item, p) }))
    .sort((a, b) => b.pontos - a.pontos || a.indice - b.indice)
    .map((x) => x.item);
}

/** Próximos prazos: itens com fim de inscrição no futuro, do mais próximo ao mais distante. */
export function proximosPrazos<T extends ItemConteudo>(itens: T[], agora: Date = new Date(), limite = 3): T[] {
  return itens
    .filter(
      (i) =>
        i.tipo !== 'guia' && !i.data_a_confirmar && i.inscricao_fim && Date.parse(i.inscricao_fim) > agora.getTime(),
    )
    .filter((i) => situacaoVerificacao(i) !== 'vencido')
    .sort((a, b) => Date.parse(a.inscricao_fim!) - Date.parse(b.inscricao_fim!))
    .slice(0, limite);
}

/** Interesse ligado a cada categoria, para o bloco de descoberta. */
const INTERESSE_DA_CATEGORIA: Record<string, string> = {
  enem: 'enem',
  'sisu-prouni': 'faculdades',
  uece: 'faculdades',
  olimpiadas: 'olimpiadas',
  estagio: 'estagios',
  cursos: 'cursos',
  faculdades: 'faculdades',
};

/** Descoberta: primeira categoria (com itens) fora dos interesses do estudante; se não houver, a primeira com itens. */
export function categoriaParaDescobrir(
  categorias: Categoria[],
  itens: ItemConteudo[],
  interesses: string[],
): Categoria | null {
  const comItens = categorias.filter((c) => itens.some((i) => i.categoria === c.id));
  return comItens.find((c) => !interesses.includes(INTERESSE_DA_CATEGORIA[c.id] ?? c.id)) ?? comItens[0] ?? null;
}
