//  Imprime uma mensagem no console do navegador. (Saída de dados)
console.log("Olá Mundo!");

console.log("       *");
console.log("      ***");
console.log("     *****");
console.log("    *******");
console.log("   *********");
console.log("  ***********");
console.log(" *************");
console.log("      |||");
console.log("      |||");


let nome = prompt("Digite seu nome:"); // Solicita ao usuário que digite seu nome (Entrada de dados)
alert("Olá, " + nome + "! Bem-vindo ao estudo de JavaScript."); // Exibe uma mensagem de boas-vindas com o nome do usuário (Saída de dados)


let numero1 = parseFloat(prompt("Digite o primeiro número:")); // Solicita ao usuário que digite o primeiro número (Entrada de dados)
let numero2 = parseFloat(prompt("Digite o segundo número:")); // Solicita ao usuário que digite o segundo número (Entrada de dados)

let soma = numero1 + numero2; // Calcula a soma dos dois números (Processamento de dados)

alert(`A soma de ${numero1} e ${numero2} é: ${soma}`); // Exibe o resultado da soma (Saída de dados)

