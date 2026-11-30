import { useCallback } from 'react';
import { useDados } from '../dados/DadosContext';
import type { Preferencias } from '../dados/esquema';
import { definirPreferencias } from '../dados/operacoes';

/** Etapa e interesses (parte dos dados locais; ver src/dados/esquema.ts). */
export function usePreferencias() {
  const { estado, dados, recarregar, aplicar } = useDados();
  const guardar = useCallback((p: Preferencias) => aplicar((d) => definirPreferencias(d, p)), [aplicar]);
  return { estado, preferencias: dados.preferencias, recarregar, guardar };
}
