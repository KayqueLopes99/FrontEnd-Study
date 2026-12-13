
let input = require('fs').readFileSync('entrada.txt', 'utf8'); // Lê o conteúdo do arquivo "entrada.txt" (Entrada de dados)

let lines = input.split('\n'); // Divide o conteúdo do arquivo em linhas (Processamento de dados)

let numero1 = lines.shift(); // Obtém a primeira linha do arquivo (Processamento de dados)
let numero2 = lines.shift(); // Obtém a segunda linha do arquivo (Processamento de dados)

let soma = parseInt(numero1) + parseInt(numero2); // Calcula a soma dos dois números (Processamento de dados)


console.log(`A soma de ${numero1} e ${numero2} é: ${soma}`); // Exibe o resultado da soma no terminal (Saída de dados)