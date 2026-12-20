/**
 *
 * @param {number[]} digits * @return {number[]} 
66. Mais um
É dado um número inteiro grande representado como um vetor de inteiros digits, onde cada dígito digits[i]representa um dígito do número. Os dígitos estão ordenados do mais significativo para o menos significativo, da esquerda para a direita. O número inteiro grande não contém nenhum 's' inicial .ith0

Incremente o número inteiro maior em um e retorne a matriz de dígitos resultante . 

*/

var plusOne = function (digits) {
    if (digits[digits.length - 1] !== 9) {
        digits[digits.length - 1]++;
        return digits;
    }
    for (let j = digits.length - 1; j >= 0; j--) {
        if (digits[j] < 9) {
            digits[j]++;
            return digits;
        } else {
            digits[j] = 0;
        }
    }
    digits.unshift(1);
    return digits;
};