import { cores, type NomeCor } from './tokens';

/** Luminância relativa (WCAG 2.x) de uma cor #RRGGBB. */
export function luminancia(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`Cor inválida: ${hex}`);
  const canais = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  const [r, g, b] = canais.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste (WCAG 2.x) entre duas cores. */
export function razaoContraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

export type Par = { frente: NomeCor; fundo: NomeCor; minimo: 4.5 | 3; uso: string };

/**
 * Pares usados de fato no app. Cada um precisa passar no mínimo indicado
 * (4,5:1 texto; 3:1 limites de componente e ícones). Fonte: PLANO 3.2 e 3.3.1.
 */
export const PARES_APROVADOS: Par[] = [
  { frente: 'marinho', fundo: 'creme', minimo: 4.5, uso: 'texto principal' },
  { frente: 'marinho', fundo: 'branco', minimo: 4.5, uso: 'texto em cartão elevado' },
  { frente: 'marinho', fundo: 'azulClaro', minimo: 4.5, uso: 'texto em cartão de destaque' },
  { frente: 'marinho', fundo: 'laranja', minimo: 4.5, uso: 'rótulo do botão principal (D1)' },
  { frente: 'laranjaEscuro', fundo: 'creme', minimo: 4.5, uso: 'texto/ícone laranja, aba ativa (D4)' },
  { frente: 'laranjaEscuro', fundo: 'branco', minimo: 4.5, uso: 'texto/ícone laranja em cartão (D4)' },
  { frente: 'laranjaEscuro', fundo: 'laranjaClaro', minimo: 4.5, uso: 'botão secundário' },
  { frente: 'azulLink', fundo: 'creme', minimo: 4.5, uso: 'links' },
  { frente: 'azulLink', fundo: 'azulClaro', minimo: 4.5, uso: 'link em cartão de destaque' },
  { frente: 'cinzaTexto', fundo: 'creme', minimo: 4.5, uso: 'texto secundário e placeholder (D6)' },
  { frente: 'cinzaTexto', fundo: 'branco', minimo: 4.5, uso: 'texto secundário em cartão' },
  { frente: 'erro', fundo: 'creme', minimo: 4.5, uso: 'mensagem de erro' },
  { frente: 'erro', fundo: 'erroFundo', minimo: 4.5, uso: 'selo vencido' },
  { frente: 'sucesso', fundo: 'sucessoFundo', minimo: 4.5, uso: 'selo verificado' },
  { frente: 'exemploTexto', fundo: 'exemploFundo', minimo: 4.5, uso: 'selo EXEMPLO' },
  { frente: 'marinho', fundo: 'azulClaro', minimo: 4.5, uso: 'selo aguardando' },
  { frente: 'creme', fundo: 'marinho', minimo: 4.5, uso: 'chip e categoria selecionados' },
  { frente: 'laranjaEscuro', fundo: 'azulClaro', minimo: 4.5, uso: '"Ver detalhes" no cartão pressionado' },
  { frente: 'exemploTexto', fundo: 'creme', minimo: 4.5, uso: 'aviso de data fictícia' },
  { frente: 'marinho', fundo: 'azulClaro', minimo: 4.5, uso: 'bloco de descoberta e aviso sem conexão' },
  { frente: 'marinho', fundo: 'creme', minimo: 3, uso: 'ícone de categoria' },
  { frente: 'cinzaTexto', fundo: 'creme', minimo: 3, uso: 'aba inativa e selo encerrado' },
  { frente: 'laranjaEscuro', fundo: 'creme', minimo: 3, uso: 'borda tracejada de prazo de salvo e contorno de hoje no calendário' },
  { frente: 'laranjaEscuro', fundo: 'laranjaClaro', minimo: 3, uso: 'ícone do cartão de prazo de salvo' },
  { frente: 'erro', fundo: 'creme', minimo: 3, uso: 'ícone de remover passo' },
  { frente: 'marinho', fundo: 'creme', minimo: 3, uso: 'caixa de seleção, barra de progresso' },
  { frente: 'borda', fundo: 'creme', minimo: 3, uso: 'contorno de campo e cartão (D2)' },
  { frente: 'borda', fundo: 'branco', minimo: 3, uso: 'contorno em fundo branco (D2)' },
  { frente: 'marinho', fundo: 'creme', minimo: 3, uso: 'contorno do botão laranja (D3)' },
];

/** Pares das imagens que reprovam e por isso são proibidos no app. */
export const PARES_PROIBIDOS: { frente: string; fundo: string; motivo: string }[] = [
  { frente: cores.branco, fundo: cores.laranja, motivo: 'D1: texto branco sobre laranja' },
];
