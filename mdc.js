function calcularMDC(a, b) {
  while (b !== 0) {
    let resto = a % b;
    a = b;
    b = resto;
  }

  return a;
}

const numero1 = 48;
const numero2 = 18;

console.log(`O MDC entre ${numero1} e ${numero2} é: ${calcularMDC(numero1, numero2)}`);