const encontrarIndices = require('./indice-maior-menor');

test('deve retornar o índice do maior e do menor valor do array', () => {
  const resultado = encontrarIndices([10, 5, 8, 20, 3]);

  expect(resultado).toEqual({
    indiceMaior: 3,
    indiceMenor: 4
  });
});

test('deve funcionar com valores negativos', () => {
  const resultado = encontrarIndices([-10, -2, -30, -5]);

  expect(resultado).toEqual({
    indiceMaior: 1,
    indiceMenor: 2
  });
});