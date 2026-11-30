import AsyncStorage from '@react-native-async-storage/async-storage';
import { CHAVE, CHAVE_BACKUP, CHAVE_V1, DADOS_VAZIOS, lerGuardado, VERSAO_ATUAL } from '../dados/esquema';
import { apagarDados, carregarDados, ErroVersaoFutura, gravarDados } from '../dados/repositorio';

beforeEach(() => AsyncStorage.clear());

const v1 = JSON.stringify({ versao: 1, concluido: true, etapa: 'medio', interesses: ['enem', 'invalido'] });
const v2 = {
  versao: 2,
  preferencias: { concluido: true, etapa: 'medio', interesses: ['enem'] },
  salvos: [{ itemId: 'x', salvoEm: '2026-11-30T12:00:00Z' }],
  agenda: [
    { id: 'c1', titulo: 'Prova', tipo: 'prova', data: '2026-12-10', hora: '08:00', notas: 'n', concluido: false, itemId: null, criadoEm: '' },
  ],
  objetivos: [{ id: 'o1', titulo: 'ENEM', criadoEm: '', passos: [{ id: 'p1', texto: 'Ler', feito: true }] }],
};

describe('esquema local versionado (função pura)', () => {
  it('nada guardado: vazio', () => {
    expect(lerGuardado(null, null)).toEqual({ tipo: 'vazio', dados: DADOS_VAZIOS });
  });
  it('v1 (Fase 2) migra para a versão atual mantendo as escolhas', () => {
    const r = lerGuardado(null, v1);
    expect(r).toMatchObject({ tipo: 'ok', migradoDe: 1 });
    if (r.tipo === 'ok') {
      expect(r.dados.versao).toBe(VERSAO_ATUAL);
      expect(r.dados.preferencias).toEqual({ concluido: true, etapa: 'medio', interesses: ['enem'] });
      expect(r.dados.agenda).toEqual([]);
    }
  });
  it('v2 é lida sem perder nada', () => {
    const r = lerGuardado(JSON.stringify(v2), null);
    expect(r).toEqual({ tipo: 'ok', dados: v2, migradoDe: null });
  });
  it('campo opcional faltando ganha padrão; compromisso continua', () => {
    const parcial = { versao: 2, agenda: [{ id: 'c1', titulo: 'Prova', data: '2026-12-10' }] };
    const r = lerGuardado(JSON.stringify(parcial), null);
    expect(r.tipo).toBe('ok');
    if (r.tipo === 'ok') expect(r.dados.agenda[0]).toMatchObject({ id: 'c1', tipo: 'pessoal', hora: null, concluido: false });
  });
  it('versão mais nova que o app: não interpreta', () => {
    expect(lerGuardado(JSON.stringify({ ...v2, versao: 3 }), null)).toEqual({ tipo: 'versao_futura', versao: 3 });
  });
  it('ilegível: devolve o bruto para cópia de segurança', () => {
    expect(lerGuardado('{quebrado', null)).toMatchObject({ tipo: 'corrompido', bruto: '{quebrado' });
  });
});

describe('repositório no aparelho', () => {
  it('migração v1 -> v2 grava a nova e só depois remove a antiga', async () => {
    await AsyncStorage.setItem(CHAVE_V1, v1);
    const d = await carregarDados();
    expect(d.preferencias.etapa).toBe('medio');
    expect(JSON.parse((await AsyncStorage.getItem(CHAVE))!).versao).toBe(VERSAO_ATUAL);
    expect(await AsyncStorage.getItem(CHAVE_V1)).toBeNull();
  });
  it('atualização do app não apaga a agenda: ler e gravar de novo mantém tudo', async () => {
    await AsyncStorage.setItem(CHAVE, JSON.stringify(v2));
    const d = await carregarDados();
    await gravarDados(d);
    expect(JSON.parse((await AsyncStorage.getItem(CHAVE))!)).toEqual(v2);
  });
  it('versão futura: erro e nada é sobrescrito', async () => {
    const futuro = JSON.stringify({ ...v2, versao: 3 });
    await AsyncStorage.setItem(CHAVE, futuro);
    await expect(carregarDados()).rejects.toBeInstanceOf(ErroVersaoFutura);
    expect(await AsyncStorage.getItem(CHAVE)).toBe(futuro);
  });
  it('dado ilegível vai para cópia de segurança antes de recomeçar', async () => {
    await AsyncStorage.setItem(CHAVE, '{quebrado');
    await carregarDados();
    expect(await AsyncStorage.getItem(CHAVE_BACKUP)).toBe('{quebrado');
  });
  it('apagar meus dados limpa escolhas, salvos, agenda, objetivos e cópias', async () => {
    await AsyncStorage.multiSet([[CHAVE, JSON.stringify(v2)], [CHAVE_V1, v1], [CHAVE_BACKUP, 'x']]);
    await apagarDados();
    expect(await AsyncStorage.multiGet([CHAVE, CHAVE_V1, CHAVE_BACKUP])).toEqual([[CHAVE, null], [CHAVE_V1, null], [CHAVE_BACKUP, null]]);
    expect(await carregarDados()).toEqual(DADOS_VAZIOS);
  });
});
