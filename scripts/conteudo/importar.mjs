// Importador de conteúdo do Mapuja.
// Lê content/**/*.md (cabeçalho YAML + corpo Markdown), valida as regras do
// docs/PLANO.md (seção 2) e gera apps/mobile/src/conteudo/gerado.json.
// Uso: npm run content (da raiz do repositório).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const PADRAO = {
  dirConteudo: path.join(RAIZ, 'content'),
  saida: path.join(RAIZ, 'apps', 'mobile', 'src', 'conteudo', 'gerado.json'),
};

const TIPOS = ['guia', 'oportunidade', 'evento'];
const PUBLICOS = ['fundamental', 'medio', 'jovem_adulto'];
const INTERESSES = ['olimpiadas', 'estagios', 'enem', 'faculdades', 'cursos', 'tecnologia', 'ciencias', 'arte_cultura'];
const CAMPOS = [
  'id', 'tipo', 'categoria', 'titulo', 'resumo', 'publico', 'interesses', 'exemplo',
  'fonte_url', 'fonte_nome', 'origem_referencia', 'verificado_em', 'responsavel_cadastro',
  'validade_dias', 'data_a_confirmar', 'inscricao_inicio', 'inscricao_fim', 'local',
  'etapas', 'requisitos', 'destaque',
];
const DOMINIOS_EXEMPLO = ['example.org', 'example.com', 'example.net'];
const RE_DATA = /^\d{4}-\d{2}-\d{2}$/;
const RE_DATA_HORA_FUSO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/;

/** Converte CRLF/CR em LF e remove BOM. */
export function normalizarFimDeLinha(texto) {
  return texto.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
}

/** Separa o cabeçalho YAML (entre linhas ---) do corpo Markdown. */
export function separarCabecalho(texto) {
  const t = normalizarFimDeLinha(texto);
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(t);
  if (!m) return null;
  return { cabecalho: m[1], corpo: m[2].trim() };
}

function dataValida(s) {
  if (!RE_DATA.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Valida um item já lido. Devolve lista de mensagens de erro (vazia = válido). */
export function validarItem(d, { arquivo, idArquivo, categorias }) {
  const erros = [];
  const erro = (campo, msg) => erros.push(`${arquivo}: campo "${campo}" ${msg}`);
  const vazio = (v) => v === undefined || v === null || (typeof v === 'string' && v.trim() === '');

  if (typeof d !== 'object' || d === null || Array.isArray(d)) {
    return [`${arquivo}: o cabeçalho YAML precisa ser uma lista de campos (chave: valor).`];
  }
  for (const k of Object.keys(d)) {
    if (!CAMPOS.includes(k)) erros.push(`${arquivo}: campo "${k}" não existe no modelo. Campos aceitos: ${CAMPOS.join(', ')}.`);
  }

  if (vazio(d.id)) erro('id', 'é obrigatório.');
  else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(d.id))) erro('id', `"${d.id}" só pode ter letras minúsculas sem acento, números e hífen.`);
  else if (d.id !== idArquivo) erro('id', `"${d.id}" precisa ser igual ao nome do arquivo ("${idArquivo}").`);

  if (!TIPOS.includes(d.tipo)) erro('tipo', `precisa ser um de: ${TIPOS.join(', ')}.`);
  if (!categorias.includes(d.categoria)) erro('categoria', `"${d.categoria ?? ''}" não está em content/categorias.yaml (${categorias.join(', ')}).`);

  if (vazio(d.titulo)) erro('titulo', 'é obrigatório.');
  else if (String(d.titulo).length > 80) erro('titulo', `tem ${String(d.titulo).length} caracteres; o máximo é 80.`);
  if (vazio(d.resumo)) erro('resumo', 'é obrigatório.');
  else if (String(d.resumo).length > 200) erro('resumo', `tem ${String(d.resumo).length} caracteres; o máximo é 200.`);

  if (!Array.isArray(d.publico) || d.publico.length === 0) erro('publico', `é obrigatório: lista com ${PUBLICOS.join(', ')}.`);
  else for (const p of d.publico) if (!PUBLICOS.includes(p)) erro('publico', `valor "${p}" inválido. Use: ${PUBLICOS.join(', ')}.`);

  if (d.interesses !== undefined) {
    if (!Array.isArray(d.interesses)) erro('interesses', 'precisa ser uma lista.');
    else for (const i of d.interesses) if (!INTERESSES.includes(i)) erro('interesses', `valor "${i}" inválido. Use: ${INTERESSES.join(', ')}.`);
  }

  if (typeof d.exemplo !== 'boolean') erro('exemplo', 'é obrigatório: true (item fictício) ou false (item real cadastrado pelo curador).');
  const exemplo = d.exemplo === true;
  const estagio = d.categoria === 'estagio';

  if (vazio(d.fonte_url)) {
    if (!estagio) erro('fonte_url', 'é obrigatório (link https da página oficial). Só em estágio ele é opcional.');
  } else {
    let url = null;
    try { url = new URL(String(d.fonte_url)); } catch { /* inválida */ }
    if (!url || url.protocol !== 'https:') erro('fonte_url', `"${d.fonte_url}" precisa ser um endereço https:// válido.`);
    else if (exemplo && !DOMINIOS_EXEMPLO.includes(url.hostname)) {
      erro('fonte_url', `item EXEMPLO só pode apontar para domínio reservado de exemplo (${DOMINIOS_EXEMPLO.join(', ')}), nunca para site real.`);
    }
  }
  if (vazio(d.fonte_nome) && !estagio) erro('fonte_nome', 'é obrigatório (ex.: "Página oficial do órgão").');

  if (!exemplo) {
    if (vazio(d.origem_referencia)) erro('origem_referencia', 'é obrigatório em item real: de onde o curador tirou a informação.');
    if (vazio(d.responsavel_cadastro)) erro('responsavel_cadastro', 'é obrigatório em item real: quem cadastrou e verificou.');
  }
  if (!vazio(d.verificado_em) && !dataValida(String(d.verificado_em))) {
    erro('verificado_em', `"${d.verificado_em}" precisa ser uma data real no formato AAAA-MM-DD (ex.: 2026-11-30).`);
  }

  if (!Number.isInteger(d.validade_dias) || d.validade_dias <= 0) erro('validade_dias', 'é obrigatório: número inteiro de dias maior que zero.');

  for (const c of ['inscricao_inicio', 'inscricao_fim']) {
    if (vazio(d[c])) continue;
    if (d.tipo === 'guia') { erro(c, 'não existe em guia (guia não tem prazo).'); continue; }
    const v = String(d[c]);
    if (!RE_DATA_HORA_FUSO.test(v) || Number.isNaN(Date.parse(v))) {
      erro(c, `"${v}" precisa ter data, hora e fuso explícito, ex.: 2026-12-15T23:59:00-03:00.`);
    }
  }
  if (!vazio(d.inscricao_inicio) && !vazio(d.inscricao_fim) && Date.parse(d.inscricao_inicio) > Date.parse(d.inscricao_fim)) {
    erro('inscricao_fim', 'é anterior a inscricao_inicio.');
  }

  // P12: "Data a confirmar" = item já verificado cuja data oficial ainda não foi divulgada.
  if (d.data_a_confirmar !== undefined && typeof d.data_a_confirmar !== 'boolean') {
    erro('data_a_confirmar', 'precisa ser true ou false.');
  } else if (d.data_a_confirmar === true) {
    if (d.tipo === 'guia') erro('data_a_confirmar', 'não existe em guia (guia não tem prazo).');
    if (!vazio(d.inscricao_inicio) || !vazio(d.inscricao_fim)) {
      erro('data_a_confirmar', 'não pode vir junto com inscricao_inicio ou inscricao_fim: ou a data é conhecida, ou está a confirmar.');
    }
    if (!exemplo && vazio(d.verificado_em)) {
      erro('data_a_confirmar', 'só vale para item já verificado: preencha verificado_em.');
    }
  } else if (!exemplo && !vazio(d.verificado_em) && (d.tipo === 'oportunidade' || d.tipo === 'evento') && vazio(d.inscricao_fim)) {
    erro('inscricao_fim', 'é obrigatório em oportunidade ou evento verificado. Se a data oficial ainda não saiu, use "data_a_confirmar: true" (nunca invente data).');
  }

  for (const c of ['etapas', 'requisitos']) {
    if (d[c] === undefined || d[c] === null) continue;
    if (!Array.isArray(d[c]) || d[c].length === 0) { erro(c, 'precisa ser uma lista com pelo menos 1 linha (ex.: - Primeiro passo).'); continue; }
    d[c].forEach((linha, n) => {
      if (typeof linha !== 'string' || linha.trim() === '') erro(c, `linha ${n + 1} está vazia ou não é texto.`);
      else if (linha.length > 200) erro(c, `linha ${n + 1} tem ${linha.length} caracteres; o máximo é 200.`);
    });
  }
  if (d.destaque !== undefined && typeof d.destaque !== 'boolean') erro('destaque', 'precisa ser true ou false.');

  if (d.local !== undefined && d.local !== null) {
    const l = d.local;
    const chaves = typeof l === 'object' && !Array.isArray(l) ? Object.keys(l) : [];
    const ok =
      (chaves.length === 1 && l.online === true) ||
      (chaves.every((k) => k === 'uf' || k === 'municipio') && typeof l.uf === 'string' && /^[A-Z]{2}$/.test(l.uf));
    if (!ok) erro('local', 'aceita só "online: true" ou "uf" (sigla, ex.: CE) com "municipio" opcional. Endereço e coordenadas são proibidos.');
  }

  return erros;
}

function listarMarkdown(dir) {
  const saida = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('_') || e.name.startsWith('.')) continue; // _modelos e ocultos ficam fora
    const p = path.join(dir, e.name);
    if (e.isDirectory()) saida.push(...listarMarkdown(p));
    else if (e.name.endsWith('.md')) saida.push(p);
  }
  return saida.sort();
}

function lerCategorias(dirConteudo, erros) {
  const arq = path.join(dirConteudo, 'categorias.yaml');
  if (!fs.existsSync(arq)) { erros.push('content/categorias.yaml não encontrado.'); return []; }
  let dados;
  try { dados = yaml.load(normalizarFimDeLinha(fs.readFileSync(arq, 'utf8')), { schema: yaml.CORE_SCHEMA }); }
  catch (e) { erros.push(`content/categorias.yaml: YAML inválido (${e.reason ?? e.message}).`); return []; }
  if (!Array.isArray(dados?.categorias)) { erros.push('content/categorias.yaml: precisa ter a lista "categorias".'); return []; }
  return dados.categorias.map((c) => ({ id: String(c.id), nome: String(c.nome) }));
}

/** Importa e valida tudo. Não grava nada se houver erro. */
export function importar({ dirConteudo = PADRAO.dirConteudo, saida = PADRAO.saida } = {}) {
  const erros = [];
  const categorias = lerCategorias(dirConteudo, erros);
  const ids = categorias.map((c) => c.id);
  const itens = [];
  const vistos = new Map();

  for (const caminho of listarMarkdown(dirConteudo)) {
    const arquivo = path.relative(path.dirname(dirConteudo), caminho).split(path.sep).join('/');
    const partes = separarCabecalho(fs.readFileSync(caminho, 'utf8'));
    if (!partes) { erros.push(`${arquivo}: o arquivo precisa começar com o cabeçalho entre duas linhas "---".`); continue; }
    let d;
    try { d = yaml.load(partes.cabecalho, { schema: yaml.CORE_SCHEMA }); }
    catch (e) { erros.push(`${arquivo}: cabeçalho YAML inválido na linha ${(e.mark?.line ?? 0) + 2} (${e.reason ?? e.message}).`); continue; }
    const idArquivo = path.basename(caminho, '.md');
    const errosItem = validarItem(d, { arquivo, idArquivo, categorias: ids });
    if (!partes.corpo) errosItem.push(`${arquivo}: o corpo (texto depois do cabeçalho) está vazio.`);
    if (d && typeof d === 'object' && vistos.has(d.id)) errosItem.push(`${arquivo}: id "${d.id}" repetido (já usado em ${vistos.get(d.id)}).`);
    if (errosItem.length) { erros.push(...errosItem); continue; }
    vistos.set(d.id, arquivo);
    itens.push({
      id: d.id, arquivo, tipo: d.tipo, categoria: d.categoria, titulo: d.titulo, resumo: d.resumo,
      publico: d.publico, interesses: d.interesses ?? [], exemplo: d.exemplo,
      fonte_url: d.fonte_url ?? null, fonte_nome: d.fonte_nome ?? null,
      origem_referencia: d.origem_referencia ?? null, verificado_em: d.verificado_em ?? null,
      responsavel_cadastro: d.responsavel_cadastro ?? null, validade_dias: d.validade_dias,
      data_a_confirmar: d.data_a_confirmar === true,
      etapas: d.etapas ?? [], requisitos: d.requisitos ?? [], destaque: d.destaque === true,
      inscricao_inicio: d.inscricao_inicio ?? null, inscricao_fim: d.inscricao_fim ?? null,
      local: d.local ?? null, corpo: partes.corpo,
    });
  }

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
