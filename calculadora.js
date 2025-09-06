let num1 = parseFloat(prompt("Digite o primeiro número:"));
let num2 = parseFloat(prompt("Digite o segundo número:"));
let operacao = prompt("Escolha a operação: +, -, * ou /");

let resultado;

switch (operacao) {
  case "+":
    resultado = num1 + num2;
    break;
  case "-":
    resultado = num1 - num2;
    break;
  case "*":
    resultado = num1 * num2;
    break;
  case "/":
    if (num2 !== 0) {
      resultado = num1 / num2;
    } else {
      resultado = "Erro: divisão por zero!";
    }
    break;
  default:
    resultado = "Operação inválida!";
}

alert("Resultado: " + resultado);
