// Falha se houver mais de uma cópia do React ou do React Native (lockfile e node_modules instalado).
// Duas cópias quebram hooks e podem quebrar o app no aparelho. Roda em: npm run test (da raiz).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const UNICOS = ['react', 'react-native'];

test('package-lock.json tem uma única cópia de react e react-native', () => {
  const lock = JSON.parse(fs.readFileSync(path.join(RAIZ, 'package-lock.json'), 'utf8'));
  for (const nome of UNICOS) {
    const copias = Object.entries(lock.packages)
      .filter(([caminho]) => caminho === `node_modules/${nome}` || caminho.endsWith(`/node_modules/${nome}`))
      .map(([caminho, p]) => `${caminho}@${p.version}`);
    assert.equal(copias.length, 1, `${nome} aparece ${copias.length} vezes no lockfile: ${copias.join(', ')}`);
  }
});

/** Procura pastas node_modules/<nome> instaladas, em qualquer profundidade. */
function instaladas(nome) {
  const achados = [];
  const vistos = new Set(); // caminho real: evita contar duas vezes a mesma pasta (links de workspace no Windows)
  const visitar = (dirNodeModules, escopo = '') => {
    let entradas;
    try { entradas = fs.readdirSync(dirNodeModules, { withFileTypes: true }); } catch { return; }
    for (const e of entradas) {
      if (!e.isDirectory() && !e.isSymbolicLink()) continue;
      const p = path.join(dirNodeModules, e.name);
      if (e.isSymbolicLink()) continue; // workspaces (link para apps/...) são visitados pela raiz deles
      if (escopo + e.name === nome) {
        const real = fs.realpathSync(p);
        if (vistos.has(real)) continue;
        vistos.add(real);
        const pj = path.join(p, 'package.json');
        if (fs.existsSync(pj)) achados.push(`${path.relative(RAIZ, p)}@${JSON.parse(fs.readFileSync(pj, 'utf8')).version}`);
      }
      if (!escopo && e.name.startsWith('@')) { visitar(p, `${e.name}/`); continue; }
      visitar(path.join(p, 'node_modules'));
    }
  };
  visitar(path.join(RAIZ, 'node_modules'));
  visitar(path.join(RAIZ, 'apps', 'mobile', 'node_modules'));
  return achados;
}

test('node_modules instalado tem uma única cópia de react e react-native', () => {
  for (const nome of UNICOS) {
    const copias = instaladas(nome);
    assert.equal(
      copias.length,
      1,
      `${nome} instalado ${copias.length} vezes: ${copias.join(', ')}. ` +
        'Apague node_modules e rode npm run setup (veja README).',
    );
  }
});
