

/**
13. Conversão de romano para inteiro

Os numerais romanos são representados por sete símbolos diferentes:  I, V, X, L, C, De M.

       Valor do símbolo
I 1
V 5
X 10
L 50
C 100
D 500
M 1000
Por exemplo,  2é escrito como II em numeral romano, apenas dois uns somados. 12é escrito como  XII, que é simplesmente X + II. O número 27é escrito como XXVII, que é XX + V + II.

Os numerais romanos são geralmente escritos do maior para o menor, da esquerda para a direita. No entanto, o numeral para quatro não é 1. IIIIEm vez disso, o número quatro é escrito como IV5. Como o 1 vem antes do 5, subtraímos 1 do 5, resultando em 4. O mesmo princípio se aplica ao número nove, que é escrito como IX9. Existem seis casos em que a subtração é usada:
*/

/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
let listaRomano = new Map([['I', 1], ['V', 5], ['X', 10], ['L', 50] , ['C', 100], ['D', 500], ['M', 1000]]);
let resultadoTotal = 0;


for (let i = 0; i < s.length; i++) {

    let atual = listaRomano.get(s[i]);
    let proximo = listaRomano.get(s[i + 1]);
    
    if (atual < proximo){
        resultadoTotal -= atual;
    } else {
        resultadoTotal += atual;
    }
    
}

    return resultadoTotal;


};