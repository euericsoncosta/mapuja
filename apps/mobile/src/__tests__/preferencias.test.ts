import AsyncStorage from '@react-native-async-storage/async-storage';
import { CHAVE, carregar, interpretar, PADRAO, salvar } from '../preferencias/armazenamento';

beforeEach(() => AsyncStorage.clear());

describe('preferências só no aparelho', () => {
  it('primeiro acesso: nada guardado, pede as escolhas', async () => {
    expect(await carregar()).toEqual(PADRAO);
    expect(PADRAO.concluido).toBe(false);
  });
  it('guarda e lê de volta só etapa e interesses', async () => {
    await salvar({ concluido: true, etapa: 'medio', interesses: ['enem', 'olimpiadas'] });
    const salvo = JSON.parse((await AsyncStorage.getItem(CHAVE))!);
    expect(Object.keys(salvo).sort()).toEqual(['concluido', 'etapa', 'interesses', 'versao']);
    expect(await carregar()).toEqual({ versao: 1, concluido: true, etapa: 'medio', interesses: ['enem', 'olimpiadas'] });
  });
  it('"Pular" guarda sem etapa e sem interesses', async () => {
    await salvar({ concluido: true, etapa: null, interesses: [] });
    expect(await carregar()).toMatchObject({ concluido: true, etapa: null, interesses: [] });
  });
  it('valor estranho guardado vira padrão ou é limpo', () => {
    expect(interpretar('{quebrado')).toEqual(PADRAO);
    expect(interpretar(JSON.stringify({ versao: 1, concluido: true, etapa: 'x', interesses: ['enem', 'invalido', 3] }))).toEqual({
      versao: 1, concluido: true, etapa: null, interesses: ['enem'],
    });
  });
});
