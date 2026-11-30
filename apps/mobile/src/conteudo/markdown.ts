/** Blocos de um Markdown simples (títulos ##, listas - e 1., parágrafos, **negrito**). Sem dependência externa. */
export type Trecho = { texto: string; negrito: boolean };
export type Bloco =
  | { tipo: 'titulo'; trechos: Trecho[] }
  | { tipo: 'paragrafo'; trechos: Trecho[] }
  | { tipo: 'lista'; ordenada: boolean; itens: Trecho[][] };

export function trechos(linha: string): Trecho[] {
  const limpa = linha.replace(/`([^`]*)`/g, '$1');
  return limpa
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) =>
      p.startsWith('**') && p.endsWith('**') ? { texto: p.slice(2, -2), negrito: true } : { texto: p, negrito: false },
    );
}

export function interpretarMarkdown(md: string): Bloco[] {
  const blocos: Bloco[] = [];
  let paragrafo: string[] = [];
  const fecharParagrafo = () => {
    if (paragrafo.length) blocos.push({ tipo: 'paragrafo', trechos: trechos(paragrafo.join(' ')) });
    paragrafo = [];
  };
  for (const bruta of md.replace(/\r\n?/g, '\n').split('\n')) {
    const linha = bruta.trim();
    const item = /^(-|\*|\d+\.)\s+(.*)$/.exec(linha);
    if (!linha) {
      fecharParagrafo();
      continue;
    }
    if (/^#{1,6}\s+/.test(linha)) {
      fecharParagrafo();
      blocos.push({ tipo: 'titulo', trechos: trechos(linha.replace(/^#{1,6}\s+/, '')) });
    } else if (item) {
      fecharParagrafo();
      const ordenada = /\d/.test(item[1]);
      const ultimo = blocos[blocos.length - 1];
      if (ultimo?.tipo === 'lista' && ultimo.ordenada === ordenada) ultimo.itens.push(trechos(item[2]));
      else blocos.push({ tipo: 'lista', ordenada, itens: [trechos(item[2])] });
    } else {
      paragrafo.push(linha);
    }
  }
  fecharParagrafo();
  return blocos;
}
