// Testes do importador de conteúdo. Rodam com: npm run test (da raiz).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { importar, normalizarFimDeLinha, separarCabecalho, PADRAO } from './importar.mjs';

const CATEGORIAS = 'categorias:\n  - id: enem\n    nome: ENEM\n  - id: estagio\n    nome: Estágio\n';

const VALIDO = `---
id: guia-teste
tipo: guia
categoria: enem
titulo: "EXEMPLO: guia de teste"
resumo: Resumo de teste.
publico: [medio]
exemplo: true
fonte_url: https://example.org/teste
fonte_nome: Site de exemplo
validade_dias: 30
---
Corpo do item.
`;

function pastaTemporaria(arquivos) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mapuja-conteudo-'));
  const content = path.join(dir, 'content');
  fs.mkdirSync(content);
  fs.writeFileSync(path.join(content, 'categorias.yaml'), CATEGORIAS);
  for (const [nome, texto] of Object.entries(arquivos)) {
    const p = path.join(content, nome);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, texto);
  }
  return { dirConteudo: content, saida: path.join(dir, 'gerado.json') };
}

test('caso válido: gera o JSON com o item', () => {
  const opcoes = pastaTemporaria({ 'enem/guia-teste.md': VALIDO });
  const r = importar(opcoes);
  assert.equal(r.ok, true, r.erros.join('\n'));
  const json = JSON.parse(fs.readFileSync(opcoes.saida, 'utf8'));
  assert.equal(json.itens.length, 1);
  assert.equal(json.itens[0].id, 'guia-teste');
  assert.equal(json.itens[0].corpo, 'Corpo do item.');
});

test('arquivo com CRLF (Windows) e BOM é importado igual ao LF', () => {
  const crlf = '﻿' + VALIDO.replace(/\n/g, '\r\n');
  assert.ok(crlf.includes('\r\n'));
  const opcoes = pastaTemporaria({ 'enem/guia-teste.md': crlf });
  const r = importar(opcoes);
  assert.equal(r.ok, true, r.erros.join('\n'));
  assert.equal(r.itens[0].corpo, 'Corpo do item.');
  assert.ok(!JSON.stringify(r.itens).includes('\\r'), 'não pode sobrar \\r no conteúdo gerado');
  assert.equal(normalizarFimDeLinha('a\r\nb\rc\n'), 'a\nb\nc\n');
});

test('caso inválido: mensagens claras e nada é gerado', () => {
  const invalido = `---
id: Nome Errado
tipo: noticia
categoria: inexistente
titulo: ""
publico: [adulto]
exemplo: talvez
fonte_url: http://site-real.gov.br
validade_dias: 0
inscricao_fim: 2026-12-15
endereco: Rua X
---
`;
  const opcoes = pastaTemporaria({ 'enem/arquivo.md': invalido });
  const r = importar(opcoes);
  assert.equal(r.ok, false);
  assert.equal(fs.existsSync(opcoes.saida), false, 'com erro, nada pode ser gravado');
  const texto = r.erros.join('\n');
  for (const trecho of [
    'content/enem/arquivo.md: campo "endereco" não existe no modelo',
    'campo "id"',
    'campo "tipo" precisa ser um de: guia, oportunidade, evento',
    'campo "categoria" "inexistente" não está em content/categorias.yaml',
    'campo "titulo" é obrigatório',
    'campo "resumo" é obrigatório',
    'campo "publico" valor "adulto" inválido',
    'campo "exemplo" é obrigatório',
    'campo "fonte_url" "http://site-real.gov.br" precisa ser um endereço https://',
    'campo "validade_dias"',
    'campo "inscricao_fim" "2026-12-15" precisa ter data, hora e fuso explícito',
    'o corpo (texto depois do cabeçalho) está vazio',
  ]) {
    assert.ok(texto.includes(trecho), `faltou a mensagem: ${trecho}\n--- recebido ---\n${texto}`);
  }
});

test('item EXEMPLO não pode apontar para site real', () => {
  const opcoes = pastaTemporaria({ 'enem/guia-teste.md': VALIDO.replace('https://example.org/teste', 'https://www.gov.br/x') });
  const r = importar(opcoes);
  assert.equal(r.ok, false);
  assert.match(r.erros.join('\n'), /item EXEMPLO só pode apontar para domínio reservado/);
});

test('item real exige rastreabilidade (origem e responsável)', () => {
  const real = VALIDO.replace('exemplo: true', 'exemplo: false').replace('https://example.org/teste', 'https://www.exemplo-oficial.br/x');
  const r = importar(pastaTemporaria({ 'enem/guia-teste.md': real }));
  assert.equal(r.ok, false);
  const texto = r.erros.join('\n');
  assert.match(texto, /"origem_referencia" é obrigatório/);
  assert.match(texto, /"responsavel_cadastro" é obrigatório/);
});

test('estágio real sem fonte_url é aceito com rastreabilidade; local preciso é recusado', () => {
  const estagio = `---
id: estagio-teste
tipo: oportunidade
categoria: estagio
titulo: Estágio de teste
resumo: Resumo.
publico: [jovem_adulto]
exemplo: false
origem_referencia: Informado pelo curador em teste
responsavel_cadastro: Curador de teste
verificado_em: 2026-11-30
validade_dias: 15
inscricao_inicio: 2026-12-01T08:00:00-03:00
inscricao_fim: 2026-12-15T23:59:00-03:00
local:
  uf: CE
  municipio: Fortaleza
---
Corpo.
`;
  assert.equal(importar(pastaTemporaria({ 'estagio/estagio-teste.md': estagio })).ok, true);
  const comCoordenada = estagio.replace('  municipio: Fortaleza', '  municipio: Fortaleza\n  latitude: -3.7');
  const r = importar(pastaTemporaria({ 'estagio/estagio-teste.md': comCoordenada }));
  assert.equal(r.ok, false);
  assert.match(r.erros.join('\n'), /Endereço e coordenadas são proibidos/);
});

test('id repetido e pasta _modelos', () => {
  const outro = VALIDO.replace('id: guia-teste', 'id: guia-teste');
  const r = importar(pastaTemporaria({ 'enem/guia-teste.md': VALIDO, 'estagio/guia-teste.md': outro }));
  assert.equal(r.ok, false);
  assert.match(r.erros.join('\n'), /id "guia-teste" repetido/);
  const comModelo = importar(pastaTemporaria({ 'enem/guia-teste.md': VALIDO, '_modelos/qualquer.md': 'sem cabeçalho' }));
  assert.equal(comModelo.ok, true, 'a pasta _modelos não é importada');
});

test('separarCabecalho recusa arquivo sem cabeçalho', () => {
  assert.equal(separarCabecalho('sem cabeçalho'), null);
});

test('o conteúdo do repositório (content/) é válido, tem 2+ itens por categoria e só EXEMPLO', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mapuja-real-'));
  const r = importar({ dirConteudo: PADRAO.dirConteudo, saida: path.join(dir, 'gerado.json') });
  assert.equal(r.ok, true, r.erros.join('\n'));
  for (const c of ['enem', 'sisu-prouni', 'uece', 'olimpiadas', 'estagio', 'cursos', 'faculdades']) {
    assert.ok(r.itens.filter((i) => i.categoria === c).length >= 2, `categoria ${c} precisa de pelo menos 2 itens`);
  }
  assert.ok(r.itens.every((i) => i.exemplo === true), 'na Fase 1 todo item precisa ser EXEMPLO');
});

test('os modelos do curador passam na validação quando preenchidos', () => {
  const base = path.join(PADRAO.dirConteudo, '_modelos');
  for (const [nome, pasta] of [['modelo-oportunidade.md', 'estagio'], ['modelo-guia.md', 'enem']]) {
    const texto = normalizarFimDeLinha(fs.readFileSync(path.join(base, nome), 'utf8'))
      .replace('id: nome-do-arquivo-sem-md', 'id: preenchido')
      .replace('fonte_url: https://  ', 'fonte_url: https://www.exemplo-oficial.br/x  ')
      .replace('fonte_url: https://\n', 'fonte_url: https://www.exemplo-oficial.br/x\n');
    const r = importar(pastaTemporaria({ [`${pasta}/preenchido.md`]: texto }));
    assert.equal(r.ok, true, `${nome}:\n${r.erros.join('\n')}`);
  }
});

const BASE_REAL = `---
id: evento-teste
tipo: evento
categoria: enem
titulo: Evento de teste
resumo: Resumo.
publico: [medio]
exemplo: false
fonte_url: https://www.exemplo-oficial.br/x
fonte_nome: Página oficial de teste
origem_referencia: Página consultada no teste
responsavel_cadastro: Curador de teste
verificado_em: 2026-11-30
validade_dias: 30
EXTRA
---
Corpo.
`;
const real = (extra) => importar(pastaTemporaria({ 'enem/evento-teste.md': BASE_REAL.replace('EXTRA\n', extra) }));

test('P12: "data a confirmar" é aceito em item verificado sem datas', () => {
  const r = real('data_a_confirmar: true\n');
  assert.equal(r.ok, true, r.erros.join('\n'));
  assert.equal(r.itens[0].data_a_confirmar, true);
});

test('P12: "data a confirmar" recusa datas junto, guia e item sem verificação', () => {
  const comData = real('data_a_confirmar: true\ninscricao_fim: 2026-12-15T23:59:00-03:00\n');
  assert.match(comData.erros.join('\n'), /não pode vir junto com inscricao_inicio ou inscricao_fim/);
  const guia = importar(pastaTemporaria({ 'enem/evento-teste.md': BASE_REAL.replace('tipo: evento', 'tipo: guia').replace('EXTRA\n', 'data_a_confirmar: true\n') }));
  assert.match(guia.erros.join('\n'), /"data_a_confirmar" não existe em guia/);
  const semVerificacao = importar(pastaTemporaria({ 'enem/evento-teste.md': BASE_REAL.replace('verificado_em: 2026-11-30\n', '').replace('EXTRA\n', 'data_a_confirmar: true\n') }));
  assert.match(semVerificacao.erros.join('\n'), /só vale para item já verificado/);
});

test('P12: evento verificado sem data e sem "data a confirmar" é recusado (nunca inventar data)', () => {
  const r = real('');
  assert.equal(r.ok, false);
  assert.match(r.erros.join('\n'), /use "data_a_confirmar: true" \(nunca invente data\)/);
  assert.equal(real('inscricao_fim: 2026-12-15T23:59:00-03:00\n').ok, true);
});

test('P12: item real sem verificado_em ("aguardando") é aceito pelo importador', () => {
  const r = importar(pastaTemporaria({ 'enem/evento-teste.md': BASE_REAL.replace('verificado_em: 2026-11-30\n', '').replace('EXTRA\n', '') }));
  assert.equal(r.ok, true, r.erros.join('\n'));
  assert.equal(r.itens[0].verificado_em, null);
});

test('Fase 2: etapas, requisitos e destaque', () => {
  const ok = VALIDO.replace('validade_dias: 30\n', 'validade_dias: 30\netapas:\n  - Passo um\n  - Passo dois\nrequisitos: [Ter 16 anos]\ndestaque: true\n');
  const r = importar(pastaTemporaria({ 'enem/guia-teste.md': ok }));
  assert.equal(r.ok, true, r.erros.join('\n'));
  assert.deepEqual(r.itens[0].etapas, ['Passo um', 'Passo dois']);
  assert.deepEqual(r.itens[0].requisitos, ['Ter 16 anos']);
  assert.equal(r.itens[0].destaque, true);
  const ruim = VALIDO.replace('validade_dias: 30\n', 'validade_dias: 30\netapas: texto solto\nrequisitos: []\ndestaque: sim\n');
  const e = importar(pastaTemporaria({ 'enem/guia-teste.md': ruim })).erros.join('\n');
  assert.match(e, /campo "etapas" precisa ser uma lista/);
  assert.match(e, /campo "requisitos" precisa ser uma lista/);
  assert.match(e, /campo "destaque" precisa ser true ou false/);
});
