import { situacaoPrazo, situacaoVerificacao } from '../conteudo/situacao';
import type { ItemConteudo } from '../conteudo/tipos';
import { paraFortaleza } from './datas';
import type { Compromisso, DadosLocais } from './esquema';

export type Rascunho = Omit<Compromisso, 'id' | 'criadoEm' | 'concluido'>;
export type Sugestao = { tipo: 'rascunho'; rascunho: Rascunho } | { tipo: 'indisponivel'; motivo: string };

/**
 * Sugestão de compromisso a partir de um item salvo. Só devolve um RASCUNHO:
 * nada é criado até o estudante confirmar. Nunca usa data de EXEMPLO, de item
 * não verificado, vencido ou com "data a confirmar".
 */
export function sugerirCompromisso(item: ItemConteudo, agora: Date = new Date()): Sugestao {
  if (item.tipo === 'guia') return { tipo: 'indisponivel', motivo: 'Guia não tem prazo.' };
  const v = situacaoVerificacao(item, paraFortaleza(agora).data);
  if (v === 'exemplo') {
    return {
      tipo: 'indisponivel',
      motivo:
        'Item EXEMPLO: a data é fictícia, então o app não cria compromisso com ela. Se quiser, crie um compromisso seu com a data que escolher.',
    };
  }
  if (v === 'aguardando') return { tipo: 'indisponivel', motivo: 'Este item ainda não foi verificado pelo curador.' };
  if (v === 'vencido')
    return { tipo: 'indisponivel', motivo: 'A verificação deste item venceu. Confira a data na fonte.' };
  const p = situacaoPrazo(item, agora);
  if (p === 'data_a_confirmar') {
    return { tipo: 'indisponivel', motivo: 'Data a confirmar: a data oficial ainda não saiu. Acompanhe pela fonte.' };
  }
  if (p === 'encerrado') return { tipo: 'indisponivel', motivo: 'As inscrições já foram encerradas.' };
  if (!item.inscricao_fim) return { tipo: 'indisponivel', motivo: 'Este item não tem data.' };
  const { data, hora } = paraFortaleza(item.inscricao_fim);
  const prefixo = 'Fim das inscrições: ';
  return {
    tipo: 'rascunho',
    rascunho: {
      titulo: `${prefixo}${item.titulo}`.slice(0, 80),
      tipo: 'inscricao',
      data,
      hora,
      notas: '',
      itemId: item.id,
    },
  };
}

export type PrazoSalvo = {
  itemId: string;
  titulo: string;
  /** null = data a confirmar */
  data: string | null;
  hora: string | null;
  ficticia: boolean;
};

/**
 * Prazos dos itens salvos, para a Agenda (separados dos compromissos do estudante).
 * Verificado: data real. EXEMPLO: data marcada como fictícia. "Data a confirmar": sem data.
 * Não verificados, vencidos e encerrados ficam de fora.
 */
export function prazosDeSalvos(d: DadosLocais, itens: ItemConteudo[], agora: Date = new Date()): PrazoSalvo[] {
  const porId = new Map(itens.map((i) => [i.id, i]));
  const hoje = paraFortaleza(agora).data;
  const lista: PrazoSalvo[] = [];
  for (const s of d.salvos) {
    const item = porId.get(s.itemId);
    if (!item || item.tipo === 'guia') continue;
    const v = situacaoVerificacao(item, hoje);
    if (v === 'exemplo') {
      if (item.inscricao_fim) {
        const l = paraFortaleza(item.inscricao_fim);
        lista.push({ itemId: item.id, titulo: item.titulo, data: l.data, hora: l.hora, ficticia: true });
      }
      continue;
    }
    if (v !== 'verificado') continue;
    const p = situacaoPrazo(item, agora);
    if (p === 'data_a_confirmar')
      lista.push({ itemId: item.id, titulo: item.titulo, data: null, hora: null, ficticia: false });
    else if ((p === 'aberto' || p === 'em_breve') && item.inscricao_fim) {
      const l = paraFortaleza(item.inscricao_fim);
      lista.push({ itemId: item.id, titulo: item.titulo, data: l.data, hora: l.hora, ficticia: false });
    }
  }
  return lista.sort((a, b) => (a.data ?? '9999').localeCompare(b.data ?? '9999'));
}
