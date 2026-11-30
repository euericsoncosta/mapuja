// ⚠️ ATENÇÃO, EQUIPE: este arquivo define o que fica guardado no celular do estudante.
// NÃO mude o formato de DadosLocais (renomear, remover ou mudar o tipo de um campo) sem:
//   1. criar a versão seguinte (VERSAO_ATUAL + 1) e uma função em MIGRACOES;
//   2. escrever teste de migração em src/__tests__/migracao.test.ts com dados da versão anterior;
//   3. pedir revisão do professor no PR.
// Mudar sem migração APAGA ou corrompe a agenda e os objetivos de quem atualizar o app.
// Ver docs/GUIA-DA-EQUIPE.md, seção "Cuidados para a equipe".

import type { Publico } from '../conteudo/tipos';
import { dataValida, horaValida } from './datas';

/**
 * Esquema dos dados guardados SÓ no aparelho (AsyncStorage), versionado.
 * Nenhum dado pessoal identificável. Texto livre (títulos e notas) nunca sai do aparelho.
 *
 * Histórico de versões:
 *  - v1 (Fase 2): chave "mapuja.preferencias.v1" só com etapa e interesses.
 *  - v2 (Fase 3): chave "mapuja.dados" com preferências, salvos, agenda e objetivos.
 * Para criar a v3: acrescente o tipo, uma função em MIGRACOES[2] e testes; nunca apague dados.
 */
export const VERSAO_ATUAL = 2;
export const CHAVE = 'mapuja.dados';
export const CHAVE_V1 = 'mapuja.preferencias.v1';
export const CHAVE_BACKUP = 'mapuja.dados.backup';

export const TIPOS_COMPROMISSO = ['inscricao', 'prova', 'evento', 'lembrete', 'pessoal'] as const;
export type TipoCompromisso = (typeof TIPOS_COMPROMISSO)[number];
export const NOMES_TIPO: Record<TipoCompromisso, string> = {
  inscricao: 'Inscrição',
  prova: 'Prova',
  evento: 'Evento',
  lembrete: 'Lembrete',
  pessoal: 'Pessoal',
};

export type Preferencias = { concluido: boolean; etapa: Publico | null; interesses: string[] };
export type Salvo = { itemId: string; salvoEm: string };
export type Compromisso = {
  id: string;
  titulo: string;
  tipo: TipoCompromisso;
  /** Data local de Fortaleza, "AAAA-MM-DD". */
  data: string;
  /** Hora local de Fortaleza, "HH:MM", ou null (dia inteiro). */
  hora: string | null;
  notas: string;
  concluido: boolean;
  /** Conteúdo de origem (sugestão), se houver. */
  itemId: string | null;
  criadoEm: string;
};
export type Passo = { id: string; texto: string; feito: boolean };
export type Objetivo = { id: string; titulo: string; passos: Passo[]; criadoEm: string };

export type DadosLocais = {
  versao: typeof VERSAO_ATUAL;
  preferencias: Preferencias;
  salvos: Salvo[];
  agenda: Compromisso[];
  objetivos: Objetivo[];
};

export const DADOS_VAZIOS: DadosLocais = {
  versao: VERSAO_ATUAL,
  preferencias: { concluido: false, etapa: null, interesses: [] },
  salvos: [],
  agenda: [],
  objetivos: [],
};

const ETAPAS: Publico[] = ['fundamental', 'medio', 'jovem_adulto'];
const INTERESSES = ['olimpiadas', 'estagios', 'enem', 'faculdades', 'cursos', 'tecnologia', 'ciencias', 'arte_cultura'];

const texto = (v: unknown, padrao = ''): string => (typeof v === 'string' ? v : padrao);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

function lerPreferencias(v: unknown): Preferencias {
  const p = obj(v);
  return {
    concluido: p.concluido === true,
    etapa: ETAPAS.includes(p.etapa as Publico) ? (p.etapa as Publico) : null,
    interesses: lista(p.interesses).filter((i): i is string => typeof i === 'string' && INTERESSES.includes(i)),
  };
}

/**
 * Lê a v2 com tolerância: campo opcional faltando ganha valor padrão.
 * Só descarta registro sem o mínimo para existir (id, título e data válida). Nunca descarta por campo extra.
 */
export function lerV2(d: Record<string, unknown>): DadosLocais {
  return {
    versao: VERSAO_ATUAL,
    preferencias: lerPreferencias(d.preferencias),
    salvos: lista(d.salvos)
      .map(obj)
      .filter((s) => typeof s.itemId === 'string' && s.itemId)
      .map((s) => ({ itemId: s.itemId as string, salvoEm: texto(s.salvoEm) })),
    agenda: lista(d.agenda)
      .map(obj)
      .filter((c) => typeof c.id === 'string' && typeof c.titulo === 'string' && dataValida(texto(c.data)))
      .map((c) => ({
        id: c.id as string,
        titulo: c.titulo as string,
        tipo: TIPOS_COMPROMISSO.includes(c.tipo as TipoCompromisso) ? (c.tipo as TipoCompromisso) : 'pessoal',
        data: c.data as string,
        hora: horaValida(texto(c.hora)) ? (c.hora as string) : null,
        notas: texto(c.notas),
        concluido: c.concluido === true,
        itemId: typeof c.itemId === 'string' ? c.itemId : null,
        criadoEm: texto(c.criadoEm),
      })),
    objetivos: lista(d.objetivos)
      .map(obj)
      .filter((o) => typeof o.id === 'string' && typeof o.titulo === 'string')
      .map((o) => ({
        id: o.id as string,
        titulo: o.titulo as string,
        criadoEm: texto(o.criadoEm),
        passos: lista(o.passos)
          .map(obj)
          .filter((p) => typeof p.id === 'string' && typeof p.texto === 'string')
          .map((p) => ({ id: p.id as string, texto: p.texto as string, feito: p.feito === true })),
      })),
  };
}

/** Migrações: MIGRACOES[n] recebe o documento da versão n e devolve o da versão n + 1. */
const MIGRACOES: Record<number, (d: Record<string, unknown>) => Record<string, unknown>> = {
  // v1 era só o objeto de preferências na chave antiga.
  1: (v1) => ({ versao: 2, preferencias: v1, salvos: [], agenda: [], objetivos: [] }),
};

export type ResultadoLeitura =
  | { tipo: 'ok'; dados: DadosLocais; migradoDe: number | null }
  | { tipo: 'vazio'; dados: DadosLocais }
  | { tipo: 'corrompido'; dados: DadosLocais; bruto: string }
  | { tipo: 'versao_futura'; versao: number };

/** Interpreta o que está guardado e migra até a versão atual. Função pura (testável). */
export function lerGuardado(atual: string | null, v1: string | null): ResultadoLeitura {
  let doc: Record<string, unknown>;
  let versao: number;
  if (atual) {
    try {
      doc = obj(JSON.parse(atual));
    } catch {
      return { tipo: 'corrompido', dados: DADOS_VAZIOS, bruto: atual };
    }
    versao = typeof doc.versao === 'number' ? doc.versao : NaN;
    if (!Number.isInteger(versao) || versao < 1) return { tipo: 'corrompido', dados: DADOS_VAZIOS, bruto: atual };
  } else if (v1) {
    try {
      doc = obj(JSON.parse(v1));
    } catch {
      return { tipo: 'vazio', dados: DADOS_VAZIOS }; // preferência antiga ilegível: só pergunta de novo
    }
    versao = 1;
  } else {
    return { tipo: 'vazio', dados: DADOS_VAZIOS };
  }

  if (versao > VERSAO_ATUAL) return { tipo: 'versao_futura', versao };
  const origem = versao;
  while (versao < VERSAO_ATUAL) {
    doc = MIGRACOES[versao](doc);
    versao += 1;
  }
  return { tipo: 'ok', dados: lerV2(doc), migradoDe: origem < VERSAO_ATUAL ? origem : null };
}
