export type ErroCampo = { campo: string | null; mensagem: string };
export type Publico = 'fundamental' | 'medio' | 'jovem_adulto';
export type TipoItem = 'guia' | 'oportunidade' | 'evento';
export type Local = { online: true } | { uf: string; municipio?: string } | null;

export type ItemNormalizado = {
  id: string;
  tipo: TipoItem;
  categoria: string;
  titulo: string;
  resumo: string;
  publico: Publico[];
  interesses: string[];
  exemplo: boolean;
  fonte_url: string | null;
  fonte_nome: string | null;
  origem_referencia: string | null;
  verificado_em: string | null;
  responsavel_cadastro: string | null;
  validade_dias: number;
  data_a_confirmar: boolean;
  etapas: string[];
  requisitos: string[];
  destaque: boolean;
  inscricao_inicio: string | null;
  inscricao_fim: string | null;
  local: Local;
  corpo: string;
};

export const TIPOS: TipoItem[];
export const PUBLICOS: Publico[];
export const INTERESSES: string[];
export const CAMPOS: string[];
export const DOMINIOS_EXEMPLO: string[];
export const MARCA_PENDENTE: string;

export function normalizarFimDeLinha(texto: string): string;
export function separarCabecalho(texto: string): { cabecalho: string; corpo: string } | null;
export function dataValida(s: string): boolean;
export function validarCampos(d: unknown, opcoes: { idEsperado?: string; categorias: string[] }): ErroCampo[];
export function formatarErros(erros: ErroCampo[], arquivo: string): string[];
export function validarItem(d: unknown, opcoes: { arquivo: string; idArquivo: string; categorias: string[] }): string[];
export function normalizarItem(d: Record<string, unknown>, corpo: string): ItemNormalizado;
export function lerPasta(dirConteudo: string): {
  erros: string[];
  categorias: { id: string; nome: string }[];
  itens: (ItemNormalizado & { arquivo: string })[];
};

export type SituacaoVerificacao = 'exemplo' | 'aguardando' | 'vencido' | 'verificado';
export type SituacaoPrazo = 'sem_prazo' | 'data_a_confirmar' | 'aberto' | 'em_breve' | 'encerrado' | 'nao_confirmado';
type BaseSituacao = Pick<
  ItemNormalizado,
  'exemplo' | 'verificado_em' | 'validade_dias' | 'tipo' | 'data_a_confirmar' | 'inscricao_inicio' | 'inscricao_fim'
>;
export function hojeEmFortaleza(agora?: Date): string;
export function situacaoVerificacao(item: Pick<ItemNormalizado, 'exemplo' | 'verificado_em' | 'validade_dias'>, hoje?: string): SituacaoVerificacao;
export function diasParaVencer(item: Pick<ItemNormalizado, 'exemplo' | 'verificado_em' | 'validade_dias'>, hoje?: string): number | null;
export function situacaoPrazo(item: BaseSituacao, agora?: Date): SituacaoPrazo;
export function camposComMarcaPendente(item: Record<string, unknown>): string[];
export function motivosParaNaoPublicar(
  item: ItemNormalizado,
  opcoes?: { agora?: Date; permitirExemplo?: boolean },
): string[];
