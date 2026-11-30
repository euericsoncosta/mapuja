import {
  dataPorExtenso, formatarData, lerDataBrasileira, lerHora, nomeDoMes, paraFortaleza, semanasDoMes, somarMeses,
} from '../dados/datas';

describe('America/Fortaleza (UTC-3)', () => {
  it('virada de dia: 02:59 UTC ainda é o dia anterior em Fortaleza', () => {
    expect(paraFortaleza('2026-12-01T02:59:00Z')).toEqual({ data: '2026-11-30', hora: '23:59' });
    expect(paraFortaleza('2026-12-01T03:00:00Z')).toEqual({ data: '2026-12-01', hora: '00:00' });
  });
  it('virada de mês e de ano', () => {
    expect(paraFortaleza('2026-11-01T01:30:00Z').data).toBe('2026-10-31');
    expect(paraFortaleza('2027-01-01T02:00:00Z')).toEqual({ data: '2026-12-31', hora: '23:00' });
  });
  it('fuso explícito no dado é respeitado', () => {
    expect(paraFortaleza('2026-12-15T23:59:00-03:00')).toEqual({ data: '2026-12-15', hora: '23:59' });
    expect(paraFortaleza('2026-12-16T00:30:00-02:00')).toEqual({ data: '2026-12-15', hora: '23:30' });
  });
});

describe('formatos brasileiros', () => {
  it('lê e valida DD/MM/AAAA', () => {
    expect(lerDataBrasileira('15/12/2026')).toBe('2026-12-15');
    expect(lerDataBrasileira('1/2/2027')).toBe('2027-02-01');
    expect(lerDataBrasileira('31/11/2026')).toBeNull();
    expect(lerDataBrasileira('29/02/2027')).toBeNull();
    expect(lerDataBrasileira('29/02/2028')).toBe('2028-02-29');
    expect(lerDataBrasileira('2026-12-15')).toBeNull();
  });
  it('lê hora', () => {
    expect(lerHora('9:05')).toBe('09:05');
    expect(lerHora('24:00')).toBeNull();
    expect(lerHora('12:60')).toBeNull();
  });
  it('formata', () => {
    expect(formatarData('2026-12-05')).toBe('05/12/2026');
    expect(dataPorExtenso('2026-12-01')).toBe('terça-feira, 1 de dezembro de 2026');
    expect(nomeDoMes('2026-03')).toBe('Março de 2026');
  });
});

describe('calendário', () => {
  it('troca de mês e de ano', () => {
    expect(somarMeses('2026-12', 1)).toBe('2027-01');
    expect(somarMeses('2027-01', -1)).toBe('2026-12');
    expect(somarMeses('2026-11', 14)).toBe('2028-01');
  });
  it('dezembro de 2026 começa na terça e tem 31 dias, em semanas de 7', () => {
    const semanas = semanasDoMes('2026-12');
    expect(semanas[0]).toEqual([null, null, '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05']);
    expect(semanas.every((s) => s.length === 7)).toBe(true);
    expect(semanas.flat().filter(Boolean)).toHaveLength(31);
  });
  it('fevereiro de 2028 (bissexto) tem 29 dias', () => {
    expect(semanasDoMes('2028-02').flat().filter(Boolean)).toHaveLength(29);
  });
});
