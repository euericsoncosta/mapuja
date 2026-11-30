/**
 * Tema único do Mapuja. Fonte: docs/PLANO.md, seção 3.
 * Status de cada cor está no PLANO (EXTRAÍDO DA IMAGEM, AJUSTADO, PROPOSTO).
 * Não existe tema alternativo nem chave para trocar o visual.
 */
export const cores = {
  // EXTRAÍDO DA IMAGEM (tokens oficiais)
  marinho: '#051744',
  laranja: '#F58421',
  creme: '#FBF5F3',
  azulClaro: '#D6E7F6',
  azulDecor: '#82AAEE',
  azulLink: '#1156CB',
  cinzaTexto: '#5A6589',
  laranjaClaro: '#FDECDC',
  // AJUSTADO (desvios D2 e D4)
  laranjaEscuro: '#A84A0A',
  borda: '#7A8096',
  // PROPOSTO (não existe nas imagens)
  branco: '#FFFFFF',
  erro: '#B3261E',
  erroFundo: '#FCE8E6',
  sucesso: '#1E6B3A',
  sucessoFundo: '#E3F2E7',
  exemploFundo: '#FFF1C2',
  exemploTexto: '#6B4A00',
} as const;

export type NomeCor = keyof typeof cores;

/**
 * Cor de texto e ícone sobre cada fundo de ação.
 * Regra DECIDIDA (D1): sobre laranja, sempre marinho. Nunca branco.
 */
export const textoSobre = {
  laranja: cores.marinho,
  laranjaClaro: cores.laranjaEscuro,
  creme: cores.marinho,
  branco: cores.marinho,
  azulClaro: cores.marinho,
} as const;

/** Medidas: ESTIMADAS, exceto toque mínimo e contorno do botão (DECIDIDO). */
export const medidas = {
  toqueMinimo: 48,
  alturaBotao: 52,
  contornoBotao: 1,
  raioCartao: 16,
  raioCampo: 14,
  raioPilula: 999,
  margemLateral: 20,
} as const;

export const espaco = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 } as const;

/** Fonte do sistema (decisão P10). Tamanhos em pontos; o sistema aplica a escala de fonte do usuário. */
export const texto = {
  titulo: { fontSize: 28, fontWeight: '700' as const, color: cores.marinho },
  subtitulo: { fontSize: 20, fontWeight: '700' as const, color: cores.marinho },
  corpo: { fontSize: 16, color: cores.marinho },
  secundario: { fontSize: 16, color: cores.cinzaTexto },
  legenda: { fontSize: 14, color: cores.cinzaTexto },
} as const;
