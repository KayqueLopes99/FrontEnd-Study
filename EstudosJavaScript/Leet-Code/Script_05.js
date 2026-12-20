/**
 * @param {number} n
 * @return {number}

509. Número de Fibonacci
Os números de Fibonacci , comumente denotados por , F(n)formam uma sequência, chamada sequência de Fibonacci , tal que cada número é a soma dos dois anteriores, começando em 0e 1. Ou seja,

 */
var fib = function(n) {
    if (n === 0){
        return 0;
    } else if (n === 1) {
        return 1;
    } else {
        return fib(n - 1) + fib(n - 2);
    }
};