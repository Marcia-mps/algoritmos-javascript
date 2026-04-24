const somarMultiplosDe5Ou7 = require('./multiplos');

test('deve retornar a soma dos múltiplos de 5 ou 7 abaixo de 1000', () => {
  expect(somarMultiplosDe5Ou7()).toBe(156361);
});