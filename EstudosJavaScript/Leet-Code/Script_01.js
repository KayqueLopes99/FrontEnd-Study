/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

/**
1. Soma de Dois

Dado um array de inteiros nums e um inteiro target, retorne os índices dos dois números de forma que a soma deles seja igual atarget .

Você pode assumir que cada entrada terá exatamente uma solução e que não poderá usar o mesmo elemento duas vezes.

Você pode retornar a resposta em qualquer ordem.

*/

var twoSum = function(nums, target) {
    for (let i = 0; i < nums.length; i++){
        for (let j = i + 1; j < nums.length; j++){
             if (nums[i] + nums[j] === target){
                return [i, j];
            }
        } 
        
    }

};