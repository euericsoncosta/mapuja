import { PARES_APROVADOS, PARES_PROIBIDOS, razaoContraste } from '../tema/contraste';
import { cores, textoSobre } from '../tema/tokens';

describe('contraste dos pares aprovados (PLANO 3.2)', () => {
  it.each(PARES_APROVADOS.map((p) => [p.frente, p.fundo, p.minimo, p.uso] as const))(
    '%s sobre %s atinge %s:1 (%s)',
    (frente, fundo, minimo) => {
      expect(razaoContraste(cores[frente], cores[fundo])).toBeGreaterThanOrEqual(minimo);
    },
  );

  it('confere valores conhecidos da tabela do PLANO', () => {
    expect(razaoContraste(cores.marinho, cores.laranja)).toBeCloseTo(6.77, 2);
    expect(razaoContraste(cores.borda, cores.creme)).toBeCloseTo(3.63, 2);
    expect(razaoContraste(cores.cinzaTexto, cores.creme)).toBeCloseTo(5.32, 2);
    expect(razaoContraste('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });
});

describe('texto branco sobre laranja é proibido (D1)', () => {
  it('o par reprova no contraste mínimo de texto', () => {
    for (const p of PARES_PROIBIDOS) expect(razaoContraste(p.frente, p.fundo)).toBeLessThan(4.5);
  });

  it('o texto sobre laranja é marinho', () => {
    expect(textoSobre.laranja).toBe(cores.marinho);
    expect(textoSobre.laranja).not.toBe(cores.branco);
  });
});
