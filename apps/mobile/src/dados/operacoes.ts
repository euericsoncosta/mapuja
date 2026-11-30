import type { ItemConteudo } from '../conteudo/tipos';
import { lerDataBrasileira, lerHora } from './datas';
import {
  DADOS_VAZIOS,
  TIPOS_COMPROMISSO,
  type Compromisso,
  type DadosLocais,
  type Objetivo,
  type Passo,
  type Preferencias,
  type TipoCompromisso,
} from './esquema';

/** Identificador local (não identifica a pessoa; só distingue registros no aparelho). */
export function novoId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

const agoraIso = () => new Date().toISOString();

// ---------- preferências ----------
export function definirPreferencias(d: DadosLocais, p: Preferencias): DadosLocais {
  return { ...d, preferencias: p };
}

// ---------- salvos ----------
export function estaSalvo(d: DadosLocais, itemId: string): boolean {
  return d.salvos.some((s) => s.itemId === itemId);
}
export function salvarItem(d: DadosLocais, itemId: string): DadosLocais {
  if (estaSalvo(d, itemId)) return d;
  return { ...d, salvos: [{ itemId, salvoEm: agoraIso() }, ...d.salvos] };
}
export function removerSalvo(d: DadosLocais, itemId: string): DadosLocais {
  return { ...d, salvos: d.salvos.filter((s) => s.itemId !== itemId) };
}

/** Separa salvos que ainda existem no pacote de conteúdo dos que sumiram numa atualização. */
export function resolverSalvos(d: DadosLocais, itens: ItemConteudo[]) {
  const porId = new Map(itens.map((i) => [i.id, i]));
  return {
    disponiveis: d.salvos.flatMap((s) => (porId.has(s.itemId) ? [porId.get(s.itemId)!] : [])),
    ausentes: d.salvos.filter((s) => !porId.has(s.itemId)).map((s) => s.itemId),
  };
}

// ---------- compromissos ----------
export type EntradaCompromisso = {
  titulo: string;
  tipo: TipoCompromisso;
  dataTexto: string; // "DD/MM/AAAA"
  horaTexto: string; // "HH:MM" ou vazio
  notas: string;
  itemId?: string | null;
};

export type Validacao =
  | { ok: true; valor: Omit<Compromisso, 'id' | 'criadoEm' | 'concluido'> }
  | { ok: false; erros: Partial<Record<'titulo' | 'tipo' | 'data' | 'hora', string>> };

export function validarCompromisso(e: EntradaCompromisso): Validacao {
  const erros: Partial<Record<'titulo' | 'tipo' | 'data' | 'hora', string>> = {};
  const titulo = e.titulo.trim();
  if (!titulo) erros.titulo = 'Escreva um título.';
  else if (titulo.length > 80) erros.titulo = `Use até 80 caracteres (agora são ${titulo.length}).`;
  if (!TIPOS_COMPROMISSO.includes(e.tipo)) erros.tipo = 'Escolha um tipo.';
  const data = lerDataBrasileira(e.dataTexto);
  if (!data) erros.data = 'Use o formato DD/MM/AAAA com uma data que exista (ex.: 15/12/2026).';
  const hora = e.horaTexto.trim() ? lerHora(e.horaTexto) : null;
  if (e.horaTexto.trim() && !hora) erros.hora = 'Use o formato HH:MM (ex.: 14:30) ou deixe em branco.';
  if (Object.keys(erros).length) return { ok: false, erros };
  return {
    ok: true,
    valor: { titulo, tipo: e.tipo, data: data!, hora, notas: e.notas.trim(), itemId: e.itemId ?? null },
  };
}

export function criarCompromisso(
  d: DadosLocais,
  v: Omit<Compromisso, 'id' | 'criadoEm' | 'concluido'>,
  id = novoId(),
): DadosLocais {
  const c: Compromisso = { ...v, id, concluido: false, criadoEm: agoraIso() };
  return { ...d, agenda: [...d.agenda, c] };
}
export function editarCompromisso(
  d: DadosLocais,
  id: string,
  v: Omit<Compromisso, 'id' | 'criadoEm' | 'concluido'>,
): DadosLocais {
  return { ...d, agenda: d.agenda.map((c) => (c.id === id ? { ...c, ...v } : c)) };
}
export function excluirCompromisso(d: DadosLocais, id: string): DadosLocais {
  return { ...d, agenda: d.agenda.filter((c) => c.id !== id) };
}
export function alternarConcluido(d: DadosLocais, id: string): DadosLocais {
  return { ...d, agenda: d.agenda.map((c) => (c.id === id ? { ...c, concluido: !c.concluido } : c)) };
}

const ordemCompromisso = (a: Compromisso, b: Compromisso) =>
  a.data.localeCompare(b.data) || (a.hora ?? '').localeCompare(b.hora ?? '') || a.titulo.localeCompare(b.titulo);

export function compromissosDoDia(d: DadosLocais, data: string): Compromisso[] {
  return d.agenda.filter((c) => c.data === data).sort(ordemCompromisso);
}
/** Próximos compromissos não concluídos a partir de hoje (lembrete visual). */
export function proximosCompromissos(d: DadosLocais, hoje: string, limite = 3): Compromisso[] {
  return d.agenda
    .filter((c) => !c.concluido && c.data >= hoje)
    .sort(ordemCompromisso)
    .slice(0, limite);
}

// ---------- objetivos ----------
export function criarObjetivo(d: DadosLocais, titulo: string, passos: string[] = [], id = novoId()): DadosLocais {
  const o: Objetivo = {
    id,
    titulo: titulo.trim(),
    criadoEm: agoraIso(),
    passos: passos
      .map((t) => t.trim())
      .filter(Boolean)
      .map((texto) => ({ id: novoId(), texto, feito: false })),
  };
  return { ...d, objetivos: [...d.objetivos, o] };
}
export function editarObjetivo(d: DadosLocais, id: string, mudar: (o: Objetivo) => Objetivo): DadosLocais {
  return { ...d, objetivos: d.objetivos.map((o) => (o.id === id ? mudar(o) : o)) };
}
export function excluirObjetivo(d: DadosLocais, id: string): DadosLocais {
  return { ...d, objetivos: d.objetivos.filter((o) => o.id !== id) };
}
export const renomearObjetivo = (o: Objetivo, titulo: string): Objetivo => ({ ...o, titulo: titulo.trim() });
export const adicionarPasso = (o: Objetivo, texto: string, id = novoId()): Objetivo =>
  texto.trim() ? { ...o, passos: [...o.passos, { id, texto: texto.trim(), feito: false }] } : o;
export const editarPasso = (o: Objetivo, passoId: string, texto: string): Objetivo => ({
  ...o,
  passos: o.passos.map((p) => (p.id === passoId ? { ...p, texto: texto.trim() || p.texto } : p)),
});
export const alternarPasso = (o: Objetivo, passoId: string): Objetivo => ({
  ...o,
  passos: o.passos.map((p) => (p.id === passoId ? { ...p, feito: !p.feito } : p)),
});
export const removerPasso = (o: Objetivo, passoId: string): Objetivo => ({
  ...o,
  passos: o.passos.filter((p: Passo) => p.id !== passoId),
});

/** Progresso pelos passos concluídos (0 a 100, inteiro). Sem passos: 0. */
export function progresso(o: Objetivo): { feitos: number; total: number; porcento: number } {
  const total = o.passos.length;
  const feitos = o.passos.filter((p) => p.feito).length;
  return { feitos, total, porcento: total ? Math.round((feitos / total) * 100) : 0 };
}

// ---------- apagar ----------
export function dadosApagados(): DadosLocais {
  return DADOS_VAZIOS;
}
