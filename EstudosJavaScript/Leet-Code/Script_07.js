/**
 * @param {number} x
 * @return {number}

 69. Raiz quadrada de x
Resolvido
Dado um número inteiro não negativo x, retorne a raiz quadrada de xarredondada para baixo para o inteiro mais próximo . O número inteiro retornado também deve ser não negativo .

Você não deve usar nenhuma função ou operador de exponenciação predefinido.

Por exemplo, não use pow(x, 0.5)em C++ ou x ** 0.5em Python.

 */
var mySqrt = function (x) {


    let i = 0;
    let numero = 0;
    while (i * i <= x) {
        numero = i * i;
        i++;
    }

    return i - 1;
};