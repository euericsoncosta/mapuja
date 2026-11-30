import type { ItemConteudo } from './tipos';

/**
 * Situação de verificação de um item (PLANO 2.3).
 * - exemplo: item fictício, nunca aparece como aberto.
 * - aguardando: item real ainda sem verificado_em. Só aparece em desenvolvimento;
 *   em build de release fica oculto (P12, regra 1). Nunca aparece como aberto.
 * - vencido: hoje passou de verificado_em + validade_dias. Nunca aparece como aberto.
 * - verificado: verificado e dentro da validade.
 */
export type SituacaoVerificacao = 'exemplo' | 'aguardando' | 'vencido' | 'verificado';

/**
 * Situação do prazo (PLANO 2.3).
 * - sem_prazo: guia.
 * - data_a_confirmar: item verificado cuja data oficial ainda não saiu (P12, regra 2). Nunca aberto.
 * - aberto / em_breve / encerrado: só para item verificado e dentro da validade.
 * - nao_confirmado: item EXEMPLO, aguardando ou vencido. Datas não valem; nunca aberto.
 */
export type SituacaoPrazo = 'sem_prazo' | 'data_a_confirmar' | 'aberto' | 'em_breve' | 'encerrado' | 'nao_confirmado';

const DIA_MS = 24 * 60 * 60 * 1000;
const FUSO_FORTALEZA_MS = -3 * 60 * 60 * 1000; // UTC-3, sem horário de verão

/** Data de hoje (AAAA-MM-DD) no fuso America/Fortaleza. */
export function hojeEmFortaleza(agora: Date = new Date()): string {
  return new Date(agora.getTime() + FUSO_FORTALEZA_MS).toISOString().slice(0, 10);
}

type BaseVerificacao = Pick<ItemConteudo, 'exemplo' | 'verificado_em' | 'validade_dias'>;

export function situacaoVerificacao(item: BaseVerificacao, hoje: string = hojeEmFortaleza()): SituacaoVerificacao {
  if (item.exemplo) return 'exemplo';
  if (!item.verificado_em) return 'aguardando';
  const verificado = Date.parse(`${item.verificado_em}T00:00:00Z`);
  const dataHoje = Date.parse(`${hoje}T00:00:00Z`);
  const diasPassados = Math.floor((dataHoje - verificado) / DIA_MS);
  return diasPassados > item.validade_dias ? 'vencido' : 'verificado';
}

/** Só item verificado e dentro da validade pode aparecer como "aberto". */
export function podeAparecerAberto(situacao: SituacaoVerificacao): boolean {
  return situacao === 'verificado';
}

type BasePrazo = BaseVerificacao &
  Pick<ItemConteudo, 'tipo' | 'data_a_confirmar' | 'inscricao_inicio' | 'inscricao_fim'>;

export function situacaoPrazo(item: BasePrazo, agora: Date = new Date()): SituacaoPrazo {
  if (item.tipo === 'guia') return 'sem_prazo';
  if (!podeAparecerAberto(situacaoVerificacao(item, hojeEmFortaleza(agora)))) return 'nao_confirmado';
  if (item.data_a_confirmar || !item.inscricao_fim) return 'data_a_confirmar';
  const t = agora.getTime();
  if (item.inscricao_inicio && t < Date.parse(item.inscricao_inicio)) return 'em_breve';
  if (t > Date.parse(item.inscricao_fim)) return 'encerrado';
  return 'aberto';
}

/**
 * Itens que o estudante pode ver. Em release, "aguardando verificação" some (P12, regra 1).
 * `desenvolvimento` vem de __DEV__ no app.
 */
export function itensVisiveis<T extends BaseVerificacao>(
  itens: T[],
  opcoes: { desenvolvimento: boolean; hoje?: string },
): T[] {
  if (opcoes.desenvolvimento) return itens;
  return itens.filter((i) => situacaoVerificacao(i, opcoes.hoje) !== 'aguardando');
}

/** "2026-12-15" ou "2026-12-15T23:59:00-03:00" -> "15/12/2026" (no fuso de Fortaleza, se houver hora). */
export function dataBrasileira(iso: string): string {
  const dia = iso.length > 10 ? hojeEmFortaleza(new Date(iso)) : iso.slice(0, 10);
  const [a, m, d] = dia.split('-');
  return `${d}/${m}/${a}`;
}

/** "2026-12-15T23:59:00-03:00" -> "15/12/2026 às 23h59" (horário de Fortaleza). */
export function dataHoraBrasileira(iso: string): string {
  const local = new Date(Date.parse(iso) + FUSO_FORTALEZA_MS).toISOString();
  const [a, m, d] = local.slice(0, 10).split('-');
  return `${d}/${m}/${a} às ${local.slice(11, 13)}h${local.slice(14, 16)}`;
}
