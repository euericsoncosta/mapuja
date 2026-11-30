import type { ItemConteudo } from './tipos';

/**
 * Situação de verificação de um item (PLANO 2.3).
 * - exemplo: item fictício, nunca aparece como aberto.
 * - aguardando: cadastrado pelo curador, ainda sem data de verificação. Nunca aparece como aberto.
 * - vencido: hoje passou de verificado_em + validade_dias. Nunca aparece como aberto.
 * - verificado: verificado e dentro da validade.
 */
export type SituacaoVerificacao = 'exemplo' | 'aguardando' | 'vencido' | 'verificado';

const DIA_MS = 24 * 60 * 60 * 1000;

/** Data de hoje (AAAA-MM-DD) no fuso America/Fortaleza (UTC-3, sem horário de verão). */
export function hojeEmFortaleza(agora: Date = new Date()): string {
  return new Date(agora.getTime() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function situacaoVerificacao(
  item: Pick<ItemConteudo, 'exemplo' | 'verificado_em' | 'validade_dias'>,
  hoje: string = hojeEmFortaleza(),
): SituacaoVerificacao {
  if (item.exemplo) return 'exemplo';
  if (!item.verificado_em) return 'aguardando';
  const verificado = Date.parse(`${item.verificado_em}T00:00:00Z`);
  const dataHoje = Date.parse(`${hoje}T00:00:00Z`);
  const diasPassados = Math.floor((dataHoje - verificado) / DIA_MS);
  return diasPassados > item.validade_dias ? 'vencido' : 'verificado';
}

/** Só item verificado e dentro da validade pode aparecer como "aberto" (Fase 2). */
export function podeAparecerAberto(situacao: SituacaoVerificacao): boolean {
  return situacao === 'verificado';
}

/** "2026-12-15" -> "15/12/2026" */
export function dataBrasileira(iso: string): string {
  const [a, m, d] = iso.slice(0, 10).split('-');
  return `${d}/${m}/${a}`;
}
