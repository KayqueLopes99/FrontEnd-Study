/**
 * @param {string[]} strs
 * @return {string}

 14. Prefixo comum mais longo
Escreva uma função para encontrar a string com o prefixo comum mais longo em um array de strings.

Se não houver um prefixo comum, retorne uma string vazia "".

 */
var longestCommonPrefix = function(strs) {
    let saida = "";
    let encontrouDiferenca = false;
    for (let i = 0; i < strs[0].length; i++) { 
        let caractereAtual = strs[0][i];
        for (let j = 0; j < strs.length; j++) {
            if (strs[j][i] !== caractereAtual){  
                encontrouDiferenca = true;
                break;
            } 
        }

        if (encontrouDiferenca === true) {
            break;
        }

        saida += caractereAtual;
              
    }
    return saida;
};