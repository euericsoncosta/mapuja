// Importador de conteúdo do Mapuja.
// Lê content/**/*.md (cabeçalho YAML + corpo Markdown), valida as regras do
// docs/PLANO.md (seção 2) e gera apps/mobile/src/conteudo/gerado.json.
// Uso: npm run content (da raiz do repositório).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const PADRAO = {
  dirConteudo: path.join(RAIZ, 'content'),
  saida: path.join(RAIZ, 'apps', 'mobile', 'src', 'conteudo', 'gerado.json'),
};

import { lerPasta } from '@mapuja/conteudo';
export { normalizarFimDeLinha, separarCabecalho } from '@mapuja/conteudo';

/** Importa e valida tudo. Não grava nada se houver erro. */
export function importar({ dirConteudo = PADRAO.dirConteudo, saida = PADRAO.saida } = {}) {
  const { erros, categorias, itens } = lerPasta(dirConteudo);
  if (erros.length) return { ok: false, erros, itens: [] };
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  fs.writeFileSync(saida, JSON.stringify({ categorias, itens }, null, 2) + '\n');
  return { ok: true, erros: [], itens };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = importar();
  if (!r.ok) {
    console.error(`Conteúdo com ${r.erros.length} erro(s). Nada foi gerado.\n`);
    for (const e of r.erros) console.error(`  - ${e}`);
    process.exit(1);
  }
  const ex = r.itens.filter((i) => i.exemplo).length;
  console.log(`Conteúdo OK: ${r.itens.length} item(ns) (${ex} EXEMPLO). Gerado: ${path.relative(RAIZ, PADRAO.saida).split(path.sep).join('/')}`);
}
