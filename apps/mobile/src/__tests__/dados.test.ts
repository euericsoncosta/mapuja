import { DADOS_VAZIOS, type DadosLocais } from '../dados/esquema';
import {
  adicionarPasso, alternarConcluido, alternarPasso, compromissosDoDia, criarCompromisso, criarObjetivo, editarCompromisso,
  editarObjetivo, editarPasso, estaSalvo, excluirCompromisso, excluirObjetivo, progresso, proximosCompromissos,
  removerPasso, removerSalvo, resolverSalvos, salvarItem, validarCompromisso,
} from '../dados/operacoes';
import type { ItemConteudo } from '../conteudo/tipos';

const vazio: DadosLocais = DADOS_VAZIOS;

describe('salvar e remover', () => {
  it('salva uma vez só e remove', () => {
    let d = salvarItem(vazio, 'a');
    d = salvarItem(d, 'a');
    expect(d.salvos.map((s) => s.itemId)).toEqual(['a']);
    expect(estaSalvo(d, 'a')).toBe(true);
    d = removerSalvo(d, 'a');
    expect(estaSalvo(d, 'a')).toBe(false);
  });
  it('item que sumiu do pacote é avisado, e o compromisso ligado a ele continua', () => {
    let d = salvarItem(salvarItem(vazio, 'existe'), 'sumiu');
    d = criarCompromisso(d, { titulo: 'Meu', tipo: 'inscricao', data: '2026-12-10', hora: null, notas: '', itemId: 'sumiu' }, 'c1');
    const itens = [{ id: 'existe' } as ItemConteudo];
    const r = resolverSalvos(d, itens);
    expect(r.disponiveis.map((i) => i.id)).toEqual(['existe']);
    expect(r.ausentes).toEqual(['sumiu']);
    expect(d.agenda).toHaveLength(1);
  });
});

describe('compromissos', () => {
  const entrada = { titulo: '  Prova de matemática ', tipo: 'prova' as const, dataTexto: '10/12/2026', horaTexto: '8:00', notas: ' revisar ' };
  it('valida e normaliza', () => {
    const v = validarCompromisso(entrada);
    expect(v).toEqual({ ok: true, valor: { titulo: 'Prova de matemática', tipo: 'prova', data: '2026-12-10', hora: '08:00', notas: 'revisar', itemId: null } });
  });
  it('recusa título vazio, data inexistente e hora inválida, com mensagem', () => {
    const v = validarCompromisso({ ...entrada, titulo: ' ', dataTexto: '31/11/2026', horaTexto: '25:00' });
    expect(v.ok).toBe(false);
    if (!v.ok) expect(Object.keys(v.erros).sort()).toEqual(['data', 'hora', 'titulo']);
  });
  it('cria, edita, conclui e exclui', () => {
    const v = validarCompromisso(entrada);
    if (!v.ok) throw new Error('inválido');
    let d = criarCompromisso(vazio, v.valor, 'c1');
    expect(d.agenda[0]).toMatchObject({ id: 'c1', concluido: false, titulo: 'Prova de matemática' });
    d = editarCompromisso(d, 'c1', { ...v.valor, titulo: 'Prova de física', hora: null });
    expect(d.agenda[0]).toMatchObject({ titulo: 'Prova de física', hora: null });
    d = alternarConcluido(d, 'c1');
    expect(d.agenda[0].concluido).toBe(true);
    d = alternarConcluido(d, 'c1');
    expect(d.agenda[0].concluido).toBe(false);
    d = excluirCompromisso(d, 'c1');
    expect(d.agenda).toEqual([]);
  });
  it('lista do dia em ordem de hora e próximos sem os concluídos', () => {
    const base = { tipo: 'evento' as const, notas: '', itemId: null };
    let d = criarCompromisso(vazio, { ...base, titulo: 'B', data: '2026-12-10', hora: '14:00' }, 'b');
    d = criarCompromisso(d, { ...base, titulo: 'A', data: '2026-12-10', hora: '08:00' }, 'a');
    d = criarCompromisso(d, { ...base, titulo: 'Passado', data: '2026-11-01', hora: null }, 'p');
    d = criarCompromisso(d, { ...base, titulo: 'Feito', data: '2026-12-20', hora: null }, 'f');
    d = alternarConcluido(d, 'f');
    expect(compromissosDoDia(d, '2026-12-10').map((c) => c.id)).toEqual(['a', 'b']);
    expect(proximosCompromissos(d, '2026-12-01').map((c) => c.id)).toEqual(['a', 'b']);
  });
});

describe('objetivos e progresso por passos', () => {
  it('cria, edita passos, calcula progresso e exclui', () => {
    let d = criarObjetivo(vazio, ' Fazer o ENEM ', ['Ler o guia', '', 'Separar documentos'], 'o1');
    let o = d.objetivos[0];
    expect(o.titulo).toBe('Fazer o ENEM');
    expect(progresso(o)).toEqual({ feitos: 0, total: 2, porcento: 0 });
    d = editarObjetivo(d, 'o1', (x) => adicionarPasso(x, 'Estudar', 'p3'));
    o = d.objetivos[0];
    d = editarObjetivo(d, 'o1', (x) => alternarPasso(x, o.passos[0].id));
    expect(progresso(d.objetivos[0])).toEqual({ feitos: 1, total: 3, porcento: 33 });
    d = editarObjetivo(d, 'o1', (x) => editarPasso(x, 'p3', 'Estudar 1 hora por dia'));
    expect(d.objetivos[0].passos[2].texto).toBe('Estudar 1 hora por dia');
    d = editarObjetivo(d, 'o1', (x) => removerPasso(x, 'p3'));
    expect(progresso(d.objetivos[0])).toEqual({ feitos: 1, total: 2, porcento: 50 });
    d = excluirObjetivo(d, 'o1');
    expect(d.objetivos).toEqual([]);
  });
  it('sem passos, progresso 0', () => {
    expect(progresso({ id: 'x', titulo: 'x', criadoEm: '', passos: [] }).porcento).toBe(0);
  });
});
