import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Publico } from '../conteudo/tipos';
import { ETAPAS, INTERESSES } from './opcoes';

/**
 * Preferências guardadas SÓ no aparelho. Sem conta e sem dado pessoal:
 * apenas a etapa de ensino (ou nenhuma) e os interesses.
 */
export type PreferenciasSalvas = {
  versao: 1;
  concluido: boolean;
  etapa: Publico | null;
  interesses: string[];
};

export const CHAVE = 'mapuja.preferencias.v1';
export const PADRAO: PreferenciasSalvas = { versao: 1, concluido: false, etapa: null, interesses: [] };

/** Aceita só valores conhecidos; qualquer coisa estranha vira o padrão (o app pergunta de novo). */
export function interpretar(texto: string | null): PreferenciasSalvas {
  if (!texto) return PADRAO;
  try {
    const d = JSON.parse(texto);
    if (d?.versao !== 1 || typeof d.concluido !== 'boolean') return PADRAO;
    const etapa = ETAPAS.some((e) => e.id === d.etapa) ? (d.etapa as Publico) : null;
    const validos = new Set(INTERESSES.map((i) => i.id));
    const interesses = Array.isArray(d.interesses) ? d.interesses.filter((i: unknown) => typeof i === 'string' && validos.has(i)) : [];
    return { versao: 1, concluido: d.concluido, etapa, interesses };
  } catch {
    return PADRAO;
  }
}

export async function carregar(): Promise<PreferenciasSalvas> {
  return interpretar(await AsyncStorage.getItem(CHAVE));
}

export async function salvar(p: Omit<PreferenciasSalvas, 'versao'>): Promise<PreferenciasSalvas> {
  const completo: PreferenciasSalvas = { versao: 1, ...p };
  await AsyncStorage.setItem(CHAVE, JSON.stringify(completo));
  return completo;
}
