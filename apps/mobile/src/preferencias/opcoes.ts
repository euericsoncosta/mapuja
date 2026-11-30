import type { Publico } from '../conteudo/tipos';

export const ETAPAS: { id: Publico; nome: string }[] = [
  { id: 'fundamental', nome: 'Ensino fundamental' },
  { id: 'medio', nome: 'Ensino médio' },
  { id: 'jovem_adulto', nome: 'Já terminei o ensino médio' },
];

/** Mesmos valores aceitos pelo importador (campo "interesses"). */
export const INTERESSES: { id: string; nome: string }[] = [
  { id: 'olimpiadas', nome: 'Olimpíadas' },
  { id: 'estagios', nome: 'Estágios' },
  { id: 'enem', nome: 'ENEM' },
  { id: 'faculdades', nome: 'Faculdades' },
  { id: 'cursos', nome: 'Cursos' },
  { id: 'tecnologia', nome: 'Tecnologia' },
  { id: 'ciencias', nome: 'Ciências' },
  { id: 'arte_cultura', nome: 'Arte e Cultura' },
];

export function nomeEtapa(id: Publico | null): string {
  return ETAPAS.find((e) => e.id === id)?.nome ?? 'Prefiro não dizer';
}
