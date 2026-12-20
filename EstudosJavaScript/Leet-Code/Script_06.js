/**
 * @param {number} num
 * @return {number}

 1323. Número máximo 69
É dado um número inteiro positivo numcomposto apenas por dígitos 6e 9.

Retorne o número máximo que você pode obter alterando no máximo um dígito ( 6torna-se 9, e 9torna-se 6) .

 */
var maximum69Number  = function(num) {
    const arrayNumeros = String(num).split("").map(Number);
    const quantidadeDigito = arrayNumeros.length;
    for (let i = 0; i < quantidadeDigito; i++){
        if (arrayNumeros[i] == 6){
            arrayNumeros[i] = 9;
            break;
        }
    }
    return Number(arrayNumeros.join(""));
};