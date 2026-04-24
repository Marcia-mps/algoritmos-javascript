const calcularMDC = require('./mdc');

test('deve calcular o MDC entre dois números', () => {
  expect(calcularMDC(48, 18)).toBe(6);
});

test('deve retornar o próprio número quando os dois valores forem iguais', () => {
  expect(calcularMDC(10, 10)).toBe(10);
});