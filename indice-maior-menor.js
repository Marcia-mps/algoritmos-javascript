function encontrarIndices(array) {
  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[indiceMaior]) {
      indiceMaior = i;
    }

    if (array[i] < array[indiceMenor]) {
      indiceMenor = i;
    }
  }

  return {
    indiceMaior: indiceMaior,
    indiceMenor: indiceMenor
  };
}

const numeros = [10, 5, 8, 20, 3];

console.log(encontrarIndices(numeros));