import { somar, subtrair, multiplicar, ehPositivo } from '../src/calculadora.js';

test('Deve somar dois números corretamente', () => {
    expect(somar(2, 3)).toBe(5);
});

test('Deve subtrair dois números corretamente', () => {
    expect(subtrair(5, 3)).toBe(2);
});

test('Deve multiplicar dois números corretamente', () => {
    expect(multiplicar(2, 2)).toBe(4);
});

test('Deve identificar números positivos', () => {
    expect(ehPositivo(3)).toBe(true);
});

test('Deve retornar false para zero e números negativos', () => {
expect(ehPositivo(0)).toBe(false);
expect(ehPositivo(-3)).toBe(false);
});
