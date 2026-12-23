/**
 * @param {number} n
 * @return {number}

 1281. Subtrair o produto e a soma dos dígitos de um número inteiro
Dado um número inteiro n, retorne a diferença entre o produto de seus dígitos e a soma de seus dígitos.

 */
var subtractProductAndSum = function (n) {
    let numeroString = String(n);
    let produtoDigito = 1;
    let somaDigito = 0;

    for (let i = 0; i < numeroString.length; i++) {
        produtoDigito *= Number(numeroString[i]);
        somaDigito += Number(numeroString[i]);
    }

    return produtoDigito - somaDigito;

};