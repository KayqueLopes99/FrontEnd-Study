/**
 * @param {number[]} nums
 * @return {number}

 1295. Encontre números com um número par de dígitos.
Dado um vetor numsde números inteiros, retorne quantos deles contêm um número par de dígitos.

 */
var findNumbers = function(nums) {
    let contador = 0;

    for (let i = 0; i < nums.length; i++){
        const numeroString = String(nums[i]);

        if (numeroString.length % 2 === 0){
            contador++;
        }
    }

    return contador;
};