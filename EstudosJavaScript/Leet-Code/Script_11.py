"""
704. Busca Binária
Dado um array de inteiros numsordenado em ordem crescente e um inteiro target, escreva uma função para buscar targetem nums. Se targetexistir, retorne seu índice. Caso contrário, retorne -1.

Você deve escrever um algoritmo com O(log n)complexidade de tempo de execução.
"""

class Solution(object):
    def search(self, nums, target):
        """
        :type nums: List[int]
        :type target: int
        :rtype: int
        """
        
        esquerda = 0
        direita = len(nums) - 1

        while esquerda <= direita:
            meio = (esquerda + direita) // 2

            if nums[meio] == target:
                return meio
            elif nums[meio] < target:
                esquerda = meio + 1
            else:
                direita = meio - 1 

        return -1



        