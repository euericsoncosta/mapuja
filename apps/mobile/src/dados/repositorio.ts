import AsyncStorage from '@react-native-async-storage/async-storage';
import { CHAVE, CHAVE_BACKUP, CHAVE_V1, lerGuardado, type DadosLocais } from './esquema';

export class ErroVersaoFutura extends Error {
  constructor(public versao: number) {
    super('Os dados deste aparelho foram gravados por uma versão mais nova do app.');
  }
}

/**
 * Lê e, se preciso, migra. Regras para não perder a agenda do estudante:
 * - migração: grava a versão nova ANTES de remover a chave antiga;
 * - dado ilegível: guarda uma cópia em CHAVE_BACKUP antes de recomeçar;
 * - versão mais nova que o app: não grava nada (erro).
 */
export async function carregarDados(): Promise<DadosLocais> {
  const pares = await AsyncStorage.multiGet([CHAVE, CHAVE_V1]);
  const valor = new Map(pares);
  const r = lerGuardado(valor.get(CHAVE) ?? null, valor.get(CHAVE_V1) ?? null);
  if (r.tipo === 'versao_futura') throw new ErroVersaoFutura(r.versao);
  if (r.tipo === 'corrompido') {
    await AsyncStorage.setItem(CHAVE_BACKUP, r.bruto);
    await AsyncStorage.setItem(CHAVE, JSON.stringify(r.dados));
  }
  if (r.tipo === 'ok' && r.migradoDe !== null) {
    await AsyncStorage.setItem(CHAVE, JSON.stringify(r.dados));
    await AsyncStorage.removeItem(CHAVE_V1);
  }
  return r.dados;
}

export async function gravarDados(dados: DadosLocais): Promise<void> {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(dados));
}

/** "Apagar meus dados deste aparelho": escolhas, salvos, agenda, objetivos e cópias. */
export async function apagarDados(): Promise<void> {
  await AsyncStorage.multiRemove([CHAVE, CHAVE_V1, CHAVE_BACKUP]);
}
