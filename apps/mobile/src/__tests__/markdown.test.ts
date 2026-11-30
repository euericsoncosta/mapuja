import { interpretarMarkdown } from '../conteudo/markdown';

it('interpreta títulos, parágrafos, listas e negrito (com CRLF)', () => {
  const blocos = interpretarMarkdown(
    'Texto **forte** aqui.\r\ncontinua\r\n\r\n## Título\r\n\r\n- um\r\n- dois\r\n\r\n1. a\r\n2. b',
  );
  expect(blocos.map((b) => b.tipo)).toEqual(['paragrafo', 'titulo', 'lista', 'lista']);
  expect(blocos[0]).toEqual({
    tipo: 'paragrafo',
    trechos: [
      { texto: 'Texto ', negrito: false },
      { texto: 'forte', negrito: true },
      { texto: ' aqui. continua', negrito: false },
    ],
  });
  expect(blocos[2]).toMatchObject({ ordenada: false, itens: [[{ texto: 'um' }], [{ texto: 'dois' }]] });
  expect(blocos[3]).toMatchObject({ ordenada: true });
});
