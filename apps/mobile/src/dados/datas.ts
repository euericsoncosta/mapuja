/**
 * Datas do app, sempre no fuso America/Fortaleza (UTC-3, sem horário de verão).
 * Compromissos guardam data ("AAAA-MM-DD") e hora ("HH:MM") locais de Fortaleza, sem conversão.
 */
const FUSO_MS = -3 * 60 * 60 * 1000;

export type DataHoraLocal = { data: string; hora: string };

/** Instante (ISO com fuso) -> data e hora locais de Fortaleza. */
export function paraFortaleza(instante: string | Date): DataHoraLocal {
  const t = typeof instante === 'string' ? Date.parse(instante) : instante.getTime();
  const iso = new Date(t + FUSO_MS).toISOString();
  return { data: iso.slice(0, 10), hora: iso.slice(11, 16) };
}

export function hoje(agora: Date = new Date()): string {
  return paraFortaleza(agora).data;
}

/** "AAAA-MM-DD" válido (dia existe no calendário)? */
export function dataValida(data: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return false;
  const d = new Date(`${data}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === data;
}

export function horaValida(hora: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(hora);
}

/** "15/12/2026" -> "2026-12-15" (ou null se não existir). */
export function lerDataBrasileira(texto: string): string | null {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(texto.trim());
  if (!m) return null;
  const data = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return dataValida(data) ? data : null;
}

/** "9:05" ou "09:05" -> "09:05" (ou null). */
export function lerHora(texto: string): string | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(texto.trim());
  if (!m) return null;
  const hora = `${m[1].padStart(2, '0')}:${m[2]}`;
  return horaValida(hora) ? hora : null;
}

export function formatarData(data: string): string {
  const [a, m, d] = data.split('-');
  return `${d}/${m}/${a}`;
}

export function formatarHora(hora: string): string {
  return hora.replace(':', 'h');
}

export const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];
export const DIAS_SEMANA_CURTOS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
export const DIAS_SEMANA = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
];

/** Mês como "AAAA-MM". */
export function mesDe(data: string): string {
  return data.slice(0, 7);
}

export function somarMeses(mes: string, n: number): string {
  const [a, m] = mes.split('-').map(Number);
  const total = a * 12 + (m - 1) + n;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`;
}

export function nomeDoMes(mes: string): string {
  const [a, m] = mes.split('-').map(Number);
  return `${MESES[m - 1][0].toUpperCase()}${MESES[m - 1].slice(1)} de ${a}`;
}

export function diaDaSemana(data: string): number {
  return new Date(`${data}T00:00:00Z`).getUTCDay();
}

/** "terça-feira, 15 de dezembro de 2026" (para leitor de tela). */
export function dataPorExtenso(data: string): string {
  const [a, m, d] = data.split('-').map(Number);
  return `${DIAS_SEMANA[diaDaSemana(data)]}, ${d} de ${MESES[m - 1]} de ${a}`;
}

/** Semanas do mês (domingo a sábado). Células fora do mês são null. */
export function semanasDoMes(mes: string): (string | null)[][] {
  const [a, m] = mes.split('-').map(Number);
  const dias = new Date(Date.UTC(a, m, 0)).getUTCDate();
  const primeiro = `${mes}-01`;
  const celulas: (string | null)[] = Array(diaDaSemana(primeiro)).fill(null);
  for (let d = 1; d <= dias; d++) celulas.push(`${mes}-${String(d).padStart(2, '0')}`);
  while (celulas.length % 7) celulas.push(null);
  const semanas: (string | null)[][] = [];
  for (let i = 0; i < celulas.length; i += 7) semanas.push(celulas.slice(i, i + 7));
  return semanas;
}
