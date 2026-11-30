import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(__dirname, '..', '..', '..', '..');
const ESTE_ARQUIVO = path.resolve(__filename);

function arquivos(dir: string, exts: string[]): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'node_modules' ? [] : arquivos(p, exts);
    return exts.some((x) => e.name.endsWith(x)) && path.resolve(p) !== ESTE_ARQUIVO ? [p] : [];
  });
}

const fontesApp = arquivos(path.join(RAIZ, 'apps', 'mobile', 'src'), ['.ts', '.tsx']);
const textos = [
  ...fontesApp,
  ...arquivos(path.join(RAIZ, 'content'), ['.md', '.yaml']),
  path.join(RAIZ, 'README.md'),
].filter((p) => fs.existsSync(p));

describe('textos sem os erros de digitação das imagens (D5)', () => {
  // montados por partes para este arquivo não conter as formas erradas
  const proibidos = [['conect', 'do'].join(''), ['Quais ', 'sao ', 'seus'].join('')];
  it.each(proibidos)('nenhum texto contém "%s"', (errado) => {
    const achados = textos.filter((p) => fs.readFileSync(p, 'utf8').includes(errado));
    expect(achados).toEqual([]);
  });
});

describe('texto branco nunca é usado no app (D1)', () => {
  it('nenhum estilo usa branco como cor de texto', () => {
    const regra = /color:\s*(cores\.branco|['"]#fff(fff)?['"]|['"]white['"])/i;
    const achados = fontesApp.filter(
      (p) => !p.includes(`${path.sep}tema${path.sep}`) && regra.test(fs.readFileSync(p, 'utf8')),
    );
    expect(achados).toEqual([]);
  });
});

describe('sem rolagem horizontal', () => {
  it('nenhuma lista ou ScrollView usa horizontal', () => {
    const achados = fontesApp.filter((p) =>
      /\bhorizontal\b(\s*=\s*\{?\s*true)?/.test(fs.readFileSync(p, 'utf8').replace(/\/\/.*$/gm, '')),
    );
    expect(achados).toEqual([]);
  });
});

describe('privacidade: texto do estudante não entra em log', () => {
  it('nenhum console.* no código do app', () => {
    const achados = fontesApp.filter((p) => !p.includes('__tests__') && /\bconsole\.(log|info|warn|error|debug)\b/.test(fs.readFileSync(p, 'utf8')));
    expect(achados).toEqual([]);
  });
  it('o app não faz chamada de rede (fetch/XMLHttpRequest)', () => {
    const achados = fontesApp.filter((p) => !p.includes('__tests__') && /\b(fetch|XMLHttpRequest)\s*\(/.test(fs.readFileSync(p, 'utf8')));
    expect(achados).toEqual([]);
  });
});
