// O repositório é PÚBLICO. Falha se o Git estiver rastreando segredo ou pasta gerada.
// Roda em: npm run test (da raiz) e na verificação automática do GitHub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Regras: cada uma com o motivo, mostrado na falha. */
export const PROIBIDOS = [
  { motivo: 'arquivo .env (segredos; só .env.example pode ir para o Git)', testa: (f) => /(^|\/)\.env(\..+)?$/.test(f) && !f.endsWith('.env.example') },
  { motivo: 'node_modules (dependências instaladas)', testa: (f) => /(^|\/)node_modules\//.test(f) },
  { motivo: 'cliente gerado do Prisma (gerado por "prisma generate")', testa: (f) => /(^|\/)src\/generated\//.test(f) },
  { motivo: 'conteúdo gerado do app (gerado por "npm run content")', testa: (f) => f === 'apps/mobile/src/conteudo/gerado.json' },
  { motivo: 'pasta .expo ou dist (gerada pelo Expo)', testa: (f) => /(^|\/)(\.expo|dist|web-build)\//.test(f) },
];

export function arquivosProibidos(arquivos) {
  return arquivos.flatMap((f) => PROIBIDOS.filter((r) => r.testa(f)).map((r) => `${f}  →  ${r.motivo}`));
}

function arquivosRastreados() {
  try {
    return execFileSync('git', ['ls-files', '-z'], { cwd: RAIZ, encoding: 'utf8' }).split('\0').filter(Boolean);
  } catch {
    return null; // sem Git (ex.: projeto baixado em .zip)
  }
}

test('as regras reconhecem o que é proibido e o que é permitido', () => {
  assert.equal(arquivosProibidos(['.env', 'apps/api/.env.local', 'node_modules/x/a.js', 'apps/api/src/generated/prisma/client.ts', 'apps/mobile/src/conteudo/gerado.json']).length, 5);
  assert.deepEqual(arquivosProibidos(['.env.example', 'apps/api/.env.example', 'docs/ESTADO.md', 'apps/mobile/src/conteudo/index.ts']), []);
});

test('o Git não rastreia segredo nem pasta gerada (repositório público)', (t) => {
  const arquivos = arquivosRastreados();
  if (!arquivos) return t.skip('Git indisponível: verificação NÃO executada');
  const achados = arquivosProibidos(arquivos);
  assert.deepEqual(
    achados,
    [],
    `Arquivos que não podem estar no Git:\n${achados.join('\n')}\n` +
      'Tire do Git sem apagar do computador: git rm --cached <arquivo> (ou -r para pasta). Se for segredo, troque-o: ele já ficou público.',
  );
});
