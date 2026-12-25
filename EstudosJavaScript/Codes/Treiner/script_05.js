/*
Faça um programa para calcular o valor de uma viagem.
Você terá 5 variáveis. Sendo elas:
1 - Preço do etanol;
2 - Preço do gasolina;
3 - O tipo de combustível que está no seu carro;
4 - Gasto médio de combustível do carro por KM;
5 - Distância em KM da viagem;
Imprima no console o valor que será gasto para realizar esta viagem.
*/

const precoEtanol = 4.19;
const precoGasolina = 5.89;
const tipoCombustivel = 'Etanol'; // Pode ser 'Etanol' ou 'Gasolina'
const kmPorLitros = 10;
const distanciaEmKm = 100;
let valorGasto = 0;

if (tipoCombustivel === 'Etanol') {
    valorGasto = (distanciaEmKm / kmPorLitros) * precoEtanol;
} else {
    valorGasto = (distanciaEmKm / kmPorLitros) * precoGasolina;
}


console.log(valorGasto.toFixed(2));