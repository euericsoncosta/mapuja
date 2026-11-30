/** Formato do JSON gerado por `npm run content` (scripts/conteudo/importar.mjs). */
export type Publico = 'fundamental' | 'medio' | 'jovem_adulto';
export type TipoItem = 'guia' | 'oportunidade' | 'evento';

export type ItemConteudo = {
  id: string;
  arquivo: string;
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
  inscricao_inicio: string | null;
  inscricao_fim: string | null;
  local: { online: true } | { uf: string; municipio?: string } | null;
  corpo: string;
};

export type Categoria = { id: string; nome: string };

export type ConteudoGerado = { categorias: Categoria[]; itens: ItemConteudo[] };
