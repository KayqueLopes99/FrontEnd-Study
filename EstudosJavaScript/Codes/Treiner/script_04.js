/*
Faça um programa para calcular o valor de uma viagem.

Você terá 3 variáveis. Sendo elas:
Preço do combustível;
2 Gasto médio de combustivel do carro por KM;
3- Distância em KM da viagem;
Imprima no console o valor que será gasto para realizar esta viagem
*/

const precoCombustivel = 5.79;
const kmPorLitros = 10;
const distanciaEmKm = 100; 

const valorGasto = (distanciaEmKm / kmPorLitros) * precoCombustivel;

console.log(valorGasto.toFixed(2));




