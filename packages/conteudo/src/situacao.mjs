// Situação de verificação e de prazo, e regras de publicação (PLANO 2.3).
// Mesmas regras do app (apps/mobile/src/conteudo/situacao.ts).

const DIA_MS = 24 * 60 * 60 * 1000;
const FUSO_FORTALEZA_MS = -3 * 60 * 60 * 1000;

/** Marca que o curador põe em texto ainda não conferido. Item com ela não publica. */
export const MARCA_PENDENTE = '[CONFIRMAR NA FONTE]';

export function hojeEmFortaleza(agora = new Date()) {
  return new Date(agora.getTime() + FUSO_FORTALEZA_MS).toISOString().slice(0, 10);
}

/** 'exemplo' | 'aguardando' | 'vencido' | 'verificado' */
export function situacaoVerificacao(item, hoje = hojeEmFortaleza()) {
  if (item.exemplo) return 'exemplo';
  if (!item.verificado_em) return 'aguardando';
  const dias = Math.floor((Date.parse(`${hoje}T00:00:00Z`) - Date.parse(`${item.verificado_em}T00:00:00Z`)) / DIA_MS);
  return dias > item.validade_dias ? 'vencido' : 'verificado';
}

/** Dias até a verificação vencer (negativo = já venceu). null se não verificado. */
export function diasParaVencer(item, hoje = hojeEmFortaleza()) {
  if (item.exemplo || !item.verificado_em) return null;
  const vence = Date.parse(`${item.verificado_em}T00:00:00Z`) + item.validade_dias * DIA_MS;
  return Math.floor((vence - Date.parse(`${hoje}T00:00:00Z`)) / DIA_MS);
}

/** 'sem_prazo' | 'data_a_confirmar' | 'aberto' | 'em_breve' | 'encerrado' | 'nao_confirmado'. Vencido nunca é 'aberto'. */
export function situacaoPrazo(item, agora = new Date()) {
  if (item.tipo === 'guia') return 'sem_prazo';
  if (situacaoVerificacao(item, hojeEmFortaleza(agora)) !== 'verificado') return 'nao_confirmado';
  if (item.data_a_confirmar || !item.inscricao_fim) return 'data_a_confirmar';
  const t = agora.getTime();
  if (item.inscricao_inicio && t < Date.parse(item.inscricao_inicio)) return 'em_breve';
  if (t > Date.parse(item.inscricao_fim)) return 'encerrado';
  return 'aberto';
}

/** Campos de texto que têm a marca [CONFIRMAR NA FONTE]. */
export function camposComMarcaPendente(item) {
  const campos = [];
  for (const [k, v] of Object.entries(item)) {
    const textos = Array.isArray(v) ? v : [v];
    if (textos.some((t) => typeof t === 'string' && t.toUpperCase().includes(MARCA_PENDENTE))) campos.push(k);
  }
  return campos;
}

/**
 * Motivos que impedem publicar (lista vazia = pode publicar). Supõe que validarCampos já passou.
 * @param {object} item no formato normalizado
 * @param {{ agora?: Date, permitirExemplo?: boolean }} opcoes
 */
export function motivosParaNaoPublicar(item, { agora = new Date(), permitirExemplo = true } = {}) {
  const motivos = [];
  const marcas = camposComMarcaPendente(item);
  if (marcas.length) motivos.push(`Há marca ${MARCA_PENDENTE} em: ${marcas.join(', ')}. Confira na fonte e tire a marca.`);
  if (item.exemplo) {
    if (!permitirExemplo) motivos.push('Item EXEMPLO não pode ser publicado neste servidor.');
    return motivos;
  }
  const temFonte = Boolean(item.fonte_url) || (item.categoria === 'estagio' && Boolean(item.origem_referencia));
  if (!temFonte) motivos.push('Publicar exige fonte: fonte_url (ou, em estágio, origem_referencia).');
  const v = situacaoVerificacao(item, hojeEmFortaleza(agora));
  if (v === 'aguardando') motivos.push('Publicar exige verificação: preencha verificado_em (use "Confirmei na fonte hoje").');
  if (v === 'vencido') motivos.push('A verificação venceu. Confira na fonte e renove a verificação antes de publicar.');
  return motivos;
}
